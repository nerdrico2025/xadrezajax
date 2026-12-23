from datetime import datetime, timedelta

from django.contrib.auth import get_user_model
from django.urls import reverse
from django.utils import timezone
from rest_framework.test import APITestCase

from apps.payments.models import Subscription
from apps.users import league
from apps.users.models import GameHistory, ModalityRating

URL = reverse("users:league")


class LeagueTests(APITestCase):
    def _player(self, name, rating, changes=(), paid=True):
        user = get_user_model().objects.create_user(
            email=f"{name}@t.com", full_name=name, password="Xadrez@2024"
        )
        ModalityRating.objects.update_or_create(
            profile=user.profile, modality="blitz", defaults={"rating": rating}
        )
        if paid:
            Subscription.objects.create(
                profile=user.profile, plan="monthly", status="active"
            )
        for change in changes:
            self._game(user, change)
        return get_user_model().objects.get(pk=user.pk)

    def _game(self, user, change, **extra):
        fields = {"modality": "blitz", "rated": True, **extra}
        return GameHistory.objects.create(
            user=user,
            result="win",
            mode="online",
            rating_before=1500,
            rating_after=1500 + change,
            **fields,
        )

    def _get(self, user):
        self.client.force_authenticate(user)
        return self.client.get(URL).data

    def test_divisions_start_at_their_floor(self):
        names = [league.DIVISIONS[league.division_of(r)][0] for r in (0, 1399, 1400)]
        self.assertEqual(names, ["bronze", "bronze", "prata"])
        self.assertEqual(league.DIVISIONS[league.division_of(2600)][0], "mestre")

    def test_season_is_the_month_in_brasilia(self):
        # 1º de janeiro em UTC, ainda dezembro em Brasília.
        now = datetime(2027, 1, 1, 1, tzinfo=timezone.get_fixed_timezone(0))
        start, end = league.season(now)
        self.assertEqual(
            (f"{start:%d/%m/%Y}", f"{end:%d/%m/%Y}"), ("01/12/2026", "01/01/2027")
        )

    def test_table_has_the_active_members_of_my_division(self):
        ana = self._player("Ana", 1450, [20, -5])
        self._player("Beto", 1580.4, [8])
        self._player("Outra divisão", 1700, [8])
        self._player("Sem partida", 1500)
        self._player("Grátis", 1500, [8], paid=False)
        old = self._player("Mês passado", 1500, [8])
        GameHistory.objects.filter(user=old).update(
            played_at=timezone.now() - timedelta(days=40)
        )
        rapid = self._player("Rápido", 1500)
        self._game(rapid, 8, modality="rapid")
        self._game(rapid, 0, rated=False)

        data = self._get(ana)
        self.assertEqual(data["division"], "prata")
        self.assertEqual(data["points_to_next"], 150)
        self.assertEqual((data["position"], data["change"]), (2, 15))
        self.assertEqual(
            [(p["name"], p["rank"], p["rating"], p["change"]) for p in data["players"]],
            [("Beto", 1, 1580, 8), ("Ana", 2, 1450, 15)],
        )

    def test_free_player_sees_the_division_but_is_not_ranked(self):
        data = self._get(self._player("Ana", 2100, [10], paid=False))
        self.assertTrue(data["requires_premium"])
        self.assertEqual((data["division"], data["position"]), ("mestre", None))
        self.assertIsNone(data["points_to_next"])
        self.assertEqual(data["players"], [])
