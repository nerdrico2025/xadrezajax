from unittest.mock import patch

from django.contrib.auth import get_user_model
from django.urls import reverse
from rest_framework.test import APITestCase

from apps.users import tournament as training
from apps.users.models import CampaignProgress, TrainingTournament

URL = reverse("users:training-tournament")
RESULT_URL = reverse("users:game-ai-result")


class TrainingTournamentTests(APITestCase):
    def setUp(self):
        self.user = get_user_model().objects.create_user(
            email="torneio@t.com", full_name="Torneio", password="Xadrez@2024"
        )
        self.client.force_authenticate(self.user)

    def _start(self, **data):
        payload = {"difficulty": "beginner", "time_control": None, **data}
        return self.client.post(URL, payload, format="json")

    def _state(self):
        return self.client.get(URL).data["tournament"]

    def _play(self, result, **changes):
        state = self._state()
        game = state["rounds"][(state["current_round"] or 3) - 1]
        payload = {
            "result": result,
            "difficulty": state["difficulty"],
            "time_control": state["time_control"],
            "legend": game["opponent"],
            "player_color": game["color"],
            "tournament": state["id"],
            "moves": ["e4"],
            **changes,
        }
        return self.client.post(RESULT_URL, payload, format="json")

    def test_everyone_meets_everyone(self):
        self._start()
        pairs = set()
        for game in self._state()["rounds"]:
            pairs.add(frozenset(("me", game["opponent"])))
            pairs.add(frozenset(game["others"]["players"]))
        self.assertEqual(len(pairs), 6)

    def test_three_wins_make_a_champion_once(self):
        self.assertEqual(self._start().status_code, 201)
        self.assertEqual(self._start().status_code, 409)
        self.assertEqual([self._play("win").data["xp"] for _ in range(3)], [0, 0, 30])
        data = self.client.get(URL).data
        self.assertEqual(data["titles"], 1)
        self.assertIsNone(data["tournament"]["current_round"])
        self.assertEqual(
            data["tournament"]["standings"][0],
            {"player": "me", "points": 3, "rank": 1},
        )
        self.assertEqual(sum(p["points"] for p in data["tournament"]["standings"]), 6)
        # Nem rodada a mais, nem Campanha.
        self.assertEqual(self._play("win").status_code, 409)
        self.assertEqual(self.user.game_history.count(), 3)
        progress = CampaignProgress.objects.get(
            profile=self.user.profile, level="beginner"
        )
        self.assertEqual(progress.wins, 0)
        self.assertEqual(self._start().status_code, 201)

    def test_game_must_match_the_round(self):
        self._start(difficulty="hard")
        self.assertEqual(self._play("win", difficulty="beginner").status_code, 409)
        self.assertEqual(self._play("win", time_control=300).status_code, 409)
        self.assertEqual(self.user.game_history.count(), 0)

    def test_tie_goes_to_sonneborn_berger_and_then_shares_the_place(self):
        def table(*rounds):
            return training.standings(TrainingTournament(rounds=list(rounds)))

        def game(opponent, result, white, black, other):
            return {
                "opponent": opponent,
                "color": "w",
                "result": result,
                "others": [white, black, other],
            }

        everyone_drew = table(
            game("tal", "draw", "morphy", "petrosian", "draw"),
            game("morphy", "draw", "petrosian", "tal", "draw"),
            game("petrosian", "draw", "tal", "morphy", "draw"),
        )
        self.assertEqual([row["rank"] for row in everyone_drew], [1, 1, 1, 1])
        self.assertEqual(everyone_drew[0]["player"], "me")

        # Eu e Tal com 2 pontos; Tal me venceu e perdeu do último.
        tied = table(
            game("tal", "loss", "morphy", "petrosian", "win"),
            game("morphy", "win", "petrosian", "tal", "win"),
            game("petrosian", "win", "tal", "morphy", "win"),
        )
        self.assertEqual(
            [(r["player"], r["rank"]) for r in tied[:2]], [("tal", 1), ("me", 2)]
        )

    def test_abandon_and_invalid_start(self):
        self.assertEqual(self._start(time_control=7).status_code, 400)
        self._start()
        self.assertEqual(self.client.delete(URL).status_code, 204)
        self.assertIsNone(self._state())

    def test_bot_game_is_decided_with_the_round(self):
        self._start()
        with patch.object(training.random, "choices", return_value=["draw"]):
            self._play("loss")
        first, second, _third = self._state()["rounds"]
        self.assertEqual(first["others"]["result"], "draw")
        self.assertIsNone(second["others"]["result"])
