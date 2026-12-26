from datetime import timedelta
from unittest.mock import patch

from django.contrib.auth import get_user_model
from django.test import SimpleTestCase, override_settings
from django.urls import reverse
from django.utils import timezone
from rest_framework.test import APITestCase

from apps.payments.models import Subscription
from apps.users import swiss
from apps.users.models import Arena, ArenaEntry, SwissPairing

ACCESS = reverse("users:internal-arena-access")
SECRET = {"HTTP_X_INTERNAL_SECRET": "s3cr3t"}


class MatchTests(SimpleTestCase):
    def test_top_half_plays_bottom_half_and_scores_stay_together(self):
        self.assertEqual(
            swiss.match([1, 2, 3, 4], dict.fromkeys([1, 2, 3, 4], 0), set()),
            [(1, 3), (2, 4)],
        )
        points = {1: 1, 2: 1, 3: 0, 4: 0}
        self.assertEqual(swiss.match([1, 2, 3, 4], points, set()), [(1, 2), (3, 4)])

    def test_goes_back_when_the_last_pair_would_repeat(self):
        points = {1: 1, 2: 1, 3: 0, 4: 0}
        met = {frozenset((3, 4))}
        self.assertEqual(swiss.match([1, 2, 3, 4], points, met), [(1, 3), (2, 4)])
        self.assertIsNone(swiss.match([1, 2], {1: 0, 2: 0}, {frozenset((1, 2))}))


@override_settings(INTERNAL_API_SECRET="s3cr3t")
class SwissTests(APITestCase):
    def setUp(self):
        self.now = timezone.now()
        patcher = patch.object(timezone, "now", side_effect=lambda: self.now)
        patcher.start()
        self.addCleanup(patcher.stop)
        self.arena = Arena.objects.create(
            name="Suíço",
            starts_at=self.now,
            time_control=600,
            format=Arena.SWISS,
            minutes=150,
        )
        self.url = reverse("users:arena", args=[self.arena.id])

    def _players(self, count):
        users = [
            get_user_model().objects.create_user(
                email=f"p{n}@t.com", full_name=f"P{n}", password="Xadrez@2024"
            )
            for n in range(count)
        ]
        for user in users:
            ArenaEntry.objects.create(arena=self.arena, user=user)
        self.client.force_authenticate(users[0])
        return users

    def _open(self):
        """As partidas da rodada em andamento, depois de alguém abrir a tela."""
        self.data = self.client.get(self.url).data
        return list(SwissPairing.objects.filter(result=None))

    def _play(self, pairing, result="white"):
        return self.client.post(
            reverse("users:game-result"),
            {
                "white_id": pairing.white_id,
                "black_id": pairing.black_id,
                "result": result,
                "time_control": 600,
                "arena_id": self.arena.id,
            },
            format="json",
            **SECRET,
        )

    def _access(self, user_id):
        return self.client.get(
            ACCESS, {"arena_id": self.arena.id, "user_id": user_id}, **SECRET
        ).data

    def test_full_tournament_without_rematches(self):
        self._players(5)
        for number in range(1, 5):
            pairings = self._open()
            self.assertEqual(self.data["round"], number)
            self.assertEqual(len(pairings), 2)
            for pairing in pairings:
                self._play(pairing, "draw" if number == 2 else "white")
        self.assertEqual(self._open(), [])
        self.assertIsNotNone(Arena.objects.get().finished_at)

        games = SwissPairing.objects.exclude(black=None)
        pairs = {frozenset((p.white_id, p.black_id)) for p in games}
        self.assertEqual(len(pairs), 8)
        resting = SwissPairing.objects.filter(black=None).values_list("white")
        self.assertEqual(len(set(resting)), 4)
        self.assertEqual(sum(row["points"] for row in self.data["standings"]), 12)
        points = [row["points"] for row in self.data["standings"]]
        self.assertEqual(points, sorted(points, reverse=True))

        self.now += timedelta(seconds=1)
        (past,) = self.client.get(reverse("users:arenas")).data["past"]
        self.assertTrue(past["champions"])

    def test_next_round_waits_for_every_game(self):
        self._players(4)
        first, second = self._open()
        self._play(first)
        self.assertEqual(self._open(), [second])
        self._play(second)
        self._open()
        self.assertEqual(self.data["round"], 2)

    def test_two_players_play_one_round(self):
        self._players(2)
        (pairing,) = self._open()
        self._play(pairing)
        self._open()
        self.assertEqual(self.data["rounds"], 1)
        self.assertIsNotNone(Arena.objects.get().finished_at)

    def test_alone_it_ends_at_once(self):
        self._players(1)
        self.assertEqual(self._open(), [])
        self.assertIsNotNone(Arena.objects.get().finished_at)

    def test_access_gives_opponent_color_and_deadline(self):
        self._players(2)
        (pairing,) = self._open()
        white = self._access(pairing.white_id)
        self.assertEqual(
            (white["white"], white["opponent_id"]), (True, pairing.black_id)
        )
        deadline = (self.now + swiss.ENTRY_WINDOW).timestamp()
        self.assertEqual(white["ends_at_ms"], int(deadline * 1000))
        black = self._access(pairing.black_id)
        self.assertEqual(
            (black["white"], black["opponent_id"]), (False, pairing.white_id)
        )
        self._play(pairing)
        self.assertFalse(self._access(pairing.white_id)["can_play"])

    def test_absent_player_loses_and_can_come_back(self):
        self._players(4)
        first, second = self._open()
        self._access(first.black_id)
        self._play(second)
        self.now += swiss.ENTRY_WINDOW
        (pairing,) = self._open()
        self.assertEqual(self.data["round"], 2)
        first.refresh_from_db()
        self.assertEqual((first.result, first.forfeit), ("black", True))
        self.assertNotIn(first.white_id, (pairing.white_id, pairing.black_id))
        entry = ArenaEntry.objects.get(user=first.white)
        self.assertFalse(entry.active)

        Subscription.objects.create(
            profile=first.white.profile, plan="monthly", status="active"
        )
        self.client.force_authenticate(get_user_model().objects.get(pk=entry.user_id))
        self.assertTrue(self.client.post(self.url).data["active"])

    def test_nobody_shows_up(self):
        self._players(2)
        (pairing,) = self._open()
        self.now += swiss.ENTRY_WINDOW
        self.assertEqual(self._open(), [])
        pairing.refresh_from_db()
        self.assertEqual(pairing.result, "nobody")
        self.assertEqual([r["points"] for r in self.data["standings"]], [0, 0])

    def test_started_game_is_not_an_absence(self):
        self._players(2)
        (pairing,) = self._open()
        self._access(pairing.white_id)
        body = {
            "arena_id": self.arena.id,
            "white_id": pairing.white_id,
            "black_id": pairing.black_id,
        }
        self.assertEqual(self.client.post(ACCESS, body, format="json").status_code, 403)
        self.client.post(ACCESS, body, format="json", **SECRET)
        self.now += swiss.ENTRY_WINDOW + timedelta(minutes=20)
        self.assertEqual(len(self._open()), 1)
        # O resultado nunca chegou.
        self.now += swiss.RESULT_GRACE
        self.assertEqual(self._open(), [])
        pairing.refresh_from_db()
        self.assertEqual((pairing.result, pairing.forfeit), ("draw", False))

    def test_entries_close_at_the_start_and_leaving(self):
        ana, _ = self._players(2)
        Subscription.objects.create(
            profile=ana.profile, plan="monthly", status="active"
        )
        self.client.force_authenticate(get_user_model().objects.get(pk=ana.pk))
        ArenaEntry.objects.filter(user=ana).delete()
        self.assertEqual(self.client.post(self.url).status_code, 400)

        Arena.objects.update(starts_at=self.now + timedelta(hours=1))
        self.assertTrue(self.client.post(self.url).data["joined"])
        self.assertFalse(self.client.delete(self.url).data["joined"])
        self.client.post(self.url)
        Arena.objects.update(starts_at=self.now)
        data = self.client.delete(self.url).data
        self.assertEqual((data["joined"], data["active"]), (True, False))
