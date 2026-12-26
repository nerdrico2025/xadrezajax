from datetime import timedelta
from unittest.mock import patch

from django.contrib.auth import get_user_model
from django.urls import reverse
from django.utils import timezone
from rest_framework.test import APITestCase

from apps.payments.models import Subscription
from apps.users import mistakes
from apps.users.models import Game, GameAnalysis, Mistake

QUEUE = reverse("users:mistakes")
# As pretas deixam o mate do pastor: 3...g6 defendia.
MOVES = ["e4", "e5", "Qh5", "Nc6", "Bc4", "Nf6", "Qxf7#"]
BEFORE_MISTAKE = "r1bqkbnr/pppp1ppp/2n5/4p2Q/2B1P3/8/PPPP1PPP/RNB1K1NR b KQkq - 3 3"


def entry(ply, san, **extra):
    return {
        "ply": ply,
        "san": san,
        "eval_cp": 0,
        "cp_loss": 0,
        "classification": "best",
        "best_move_san": san,
        "is_only_move": False,
        "is_book": False,
        **extra,
    }


MISTAKE = {
    "cp_loss": 1000,
    "classification": "blunder",
    "best_move_san": "g6",
    "is_only_move": True,
}


class MistakeTests(APITestCase):
    def setUp(self):
        self.user = get_user_model().objects.create_user(
            email="erros@t.com", full_name="Erros", password="Xadrez@2024"
        )
        self.client.force_authenticate(self.user)

    def _collect(self, **changes):
        game = Game.objects.create(
            mode="ai",
            modality="rapid",
            black_player=self.user,
            white_name="IA Fácil",
            result="white",
            moves=MOVES,
        )
        moves = [entry(i + 1, san) for i, san in enumerate(MOVES)]
        moves[5].update({**MISTAKE, **changes})
        analysis = GameAnalysis.objects.create(game=game, status="pronta", moves=moves)
        mistakes.collect(analysis)
        mistakes.collect(analysis)
        return Mistake.objects.filter(game=game).first()

    def _post(self, name, mistake, data):
        url = reverse(f"users:mistake-{name}", args=[mistake.id])
        return self.client.post(url, data, format="json")

    def _in_days(self, days):
        day = timezone.localdate() + timedelta(days=days)
        return patch.object(timezone, "localdate", return_value=day)

    def test_the_mistake_becomes_an_exercise_once(self):
        mistake = self._collect()
        self.assertEqual(Mistake.objects.count(), 1)
        self.assertEqual((mistake.fen, mistake.best_move), (BEFORE_MISTAKE, "g7g6"))
        data = self.client.get(QUEUE).data
        self.assertEqual((data["due"], data["remaining_today"]), (1, 3))
        self.assertEqual(data["next"]["played_san"], "Nf6")
        self.assertEqual(data["next"]["opponent"], "IA Fácil")
        self.assertNotIn("best_move", data["next"])

    def test_what_does_not_teach_is_left_out(self):
        self.assertIsNone(self._collect(is_only_move=False))
        self.assertIsNone(self._collect(eval_cp=-400))
        self.assertIsNone(self._collect(eval_cp=900, cp_loss=350))
        self.assertIsNone(self._collect(classification="inaccuracy"))

    def test_a_broken_analysis_does_not_raise(self):
        self.assertIsNone(self._collect(best_move_san="Qa1"))

    def test_clean_reviews_space_out_until_mastered(self):
        mistake = self._collect()
        self.assertFalse(self._post("check", mistake, {"move": "g8f6"}).data["correct"])
        self.assertFalse(self._post("check", mistake, {"move": "lixo"}).data["correct"])
        self.assertTrue(self._post("check", mistake, {"move": "g7g6"}).data["correct"])

        elapsed = 0
        for wait in (1, 3, 7):
            with self._in_days(elapsed):
                data = self._post("finish", mistake, {"clean": True}).data
                self.assertEqual(data["xp"], 10)
                # Uma revisão por dia.
                again = self._post("finish", mistake, {"clean": True})
                self.assertEqual(again.status_code, 404)
            elapsed += wait
            with self._in_days(elapsed - 1):
                self.assertEqual(self.client.get(QUEUE).data["due"], 0)
        with self._in_days(elapsed):
            self._post("finish", mistake, {"clean": True})
            data = self.client.get(QUEUE).data
        self.assertEqual((data["due"], data["scheduled"], data["mastered"]), (0, 0, 1))

    def test_a_miss_starts_over_tomorrow(self):
        mistake = self._collect()
        Mistake.objects.update(stage=2)
        self._post("finish", mistake, {"clean": False})
        mistake.refresh_from_db()
        self.assertEqual(mistake.stage, 0)
        self.assertEqual(mistake.due_on, timezone.localdate() + timedelta(days=1))

    def test_free_plan_reviews_three_a_day(self):
        items = [self._collect() for _ in range(4)]
        for item in items[:3]:
            self._post("finish", item, {"clean": True})
        data = self.client.get(QUEUE).data
        self.assertEqual((data["due"], data["remaining_today"]), (1, 0))
        self.assertIsNone(data["next"])
        self.assertEqual(self._post("check", items[3], {}).status_code, 404)

        Subscription.objects.create(
            profile=self.user.profile, plan="monthly", status="active"
        )
        self.user = get_user_model().objects.get(pk=self.user.pk)
        self.client.force_authenticate(self.user)
        data = self.client.get(QUEUE).data
        self.assertIsNone(data["remaining_today"])
        self.assertEqual(data["next"]["id"], items[3].id)

    def test_only_the_owner_sees_it(self):
        mistake = self._collect()
        other = get_user_model().objects.create_user(
            email="outro@t.com", full_name="Outro", password="Xadrez@2024"
        )
        self.client.force_authenticate(other)
        url = reverse("users:mistake-hint", args=[mistake.id])
        self.assertEqual(self.client.get(url).status_code, 404)
