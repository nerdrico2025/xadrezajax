from datetime import date, timedelta
from unittest.mock import patch

from django.contrib.auth import get_user_model
from django.urls import reverse
from rest_framework.test import APITestCase

from apps.payments.models import Subscription
from apps.users import xp
from apps.users.models import XpDay

XP_URL = reverse("users:xp")
AI_URL = reverse("users:game-ai-result")
MOVES = ["e4", "e5", "Nf3", "Nc6", "Bb5", "a6", "Ba4", "Nf6", "O-O", "Be7"]

# Quarta-feira.
TODAY = date(2026, 12, 23)


class XpTests(APITestCase):
    def setUp(self):
        self.user = get_user_model().objects.create_user(
            email="xp@t.com", full_name="Xp", password="Xadrez@2024"
        )
        self.client.force_authenticate(self.user)

    def _ai(self, **extra):
        body = {
            "result": "win",
            "difficulty": "beginner",
            "time_control": None,
            "player_color": "w",
            "moves": MOVES,
            "termination": "resign",
            **extra,
        }
        return self.client.post(AI_URL, body, format="json").data["xp"]

    def test_game_xp_depends_on_result_help_and_length(self):
        self.assertEqual(self._ai(), 20)
        self.assertEqual(self._ai(result="loss"), 10)
        self.assertEqual(self._ai(assisted=True), 10)
        self.assertEqual(self._ai(moves=MOVES[:4]), 0)
        self.assertEqual(self._ai(moves=MOVES[:4], termination="checkmate"), 20)
        self.assertEqual(self.client.get(XP_URL).data["today"], 60)

    def test_same_key_is_credited_once(self):
        self.assertEqual(xp.award(self.user, "daily:x", 20), 20)
        self.assertEqual(xp.award(self.user, "daily:x", 20), 0)
        self.assertEqual(self.client.get(XP_URL).data["today"], 20)

    def test_goal_change_counts_from_today(self):
        xp.award(self.user, "a", 30)
        self.assertEqual(self.client.get(XP_URL).data["constancy"], 0)
        data = self.client.patch(XP_URL, {"goal": 20}, format="json").data
        self.assertEqual((data["goal"], data["constancy"]), (20, 1))
        self.assertTrue(data["week"][-1]["goal_met"])
        data = self.client.patch(XP_URL, {"goal": 50}, format="json").data
        self.assertEqual(data["constancy"], 0)
        self.assertEqual(
            self.client.patch(XP_URL, {"goal": 1}, format="json").status_code, 400
        )

    def _constancy(self, *days_ago):
        XpDay.objects.all().delete()
        for n in days_ago:
            XpDay.objects.create(
                user=self.user, date=TODAY - timedelta(days=n), xp=50, goal_met=True
            )
        with patch("django.utils.timezone.localdate", return_value=TODAY):
            return self.client.get(XP_URL).data["constancy"]

    def test_constancy_allows_one_day_off_per_week(self):
        self.assertEqual(self._constancy(), 0)
        # Hoje em aberto não quebra nem conta.
        self.assertEqual(self._constancy(1, 2), 2)
        # Falta na terça, e no domingo da semana anterior.
        self.assertEqual(self._constancy(0, 2, 4), 3)
        # Falta na segunda e na terça: duas na mesma semana.
        self.assertEqual(self._constancy(0, 3, 4), 1)
        Subscription.objects.create(
            profile=self.user.profile, plan="monthly", status="active"
        )
        self.user = get_user_model().objects.get(pk=self.user.pk)
        self.client.force_authenticate(self.user)
        self.assertEqual(self._constancy(0, 3, 4), 3)
