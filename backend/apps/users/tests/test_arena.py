from datetime import datetime, timedelta
from unittest.mock import patch

from django.contrib.auth import get_user_model
from django.test import override_settings
from django.urls import reverse
from django.utils import timezone
from rest_framework.test import APITestCase

from apps.payments.models import Subscription
from apps.users import arena
from apps.users.models import Arena, ArenaEntry, Game

ARENAS = reverse("users:arenas")
SECRET = {"HTTP_X_INTERNAL_SECRET": "s3cr3t"}


@override_settings(INTERNAL_API_SECRET="s3cr3t")
class ArenaTests(APITestCase):
    def setUp(self):
        self.ana, self.beto, self.caio = (
            get_user_model().objects.create_user(
                email=f"{name}@t.com", full_name=name, password="Xadrez@2024"
            )
            for name in ("Ana", "Beto", "Caio")
        )
        self.arena = Arena.objects.create(
            name="Teste",
            starts_at=timezone.now() - timedelta(minutes=5),
            time_control=300,
        )
        self.url = reverse("users:arena", args=[self.arena.id])
        self.client.force_authenticate(self.ana)

    def _enter(self, *users):
        for user in users:
            ArenaEntry.objects.create(arena=self.arena, user=user)

    def _report(self, white, black, result, **extra):
        return self.client.post(
            reverse("users:game-result"),
            {
                "white_id": white.id,
                "black_id": black.id,
                "result": result,
                "time_control": 300,
                "arena_id": self.arena.id,
                **extra,
            },
            format="json",
            **SECRET,
        )

    def _access(self, user, arena_id=None):
        return self.client.get(
            reverse("users:internal-arena-access"),
            {"arena_id": arena_id or self.arena.id, "user_id": user.id},
            **SECRET,
        ).data

    def test_weekly_dates_are_created_once(self):
        # A arena do setUp começa no relógio real e entraria na lista quando o
        # dia de hoje cai dentro da semana simulada abaixo.
        self.arena.delete()
        # Quarta, 23/12/2026, 20h30: a arena de quarta está em andamento.
        now = timezone.make_aware(datetime(2026, 12, 23, 20, 30))
        with patch.object(timezone, "now", return_value=now):
            for _ in range(2):
                upcoming = self.client.get(ARENAS).data["upcoming"]
            starts = [timezone.localtime(a["starts_at"]) for a in upcoming]
            self.assertEqual(
                [f"{s:%d/%m %H}" for s in starts if s.minute == 0],
                ["23/12 20", "26/12 16", "27/12 16"],
            )
        with patch.object(timezone, "now", return_value=now + timedelta(hours=1)):
            upcoming = self.client.get(ARENAS).data["upcoming"]
            starts = [timezone.localtime(a["starts_at"]) for a in upcoming]
            self.assertEqual(
                [f"{s:%d/%m}" for s in starts], ["26/12", "27/12", "30/12"]
            )

    def test_only_members_join_and_only_until_the_end(self):
        response = self.client.post(self.url)
        self.assertEqual(response.data["code"], "arena_requires_premium")
        self.assertTrue(self.client.get(self.url).data["requires_premium"])

        Subscription.objects.create(
            profile=self.ana.profile, plan="monthly", status="active"
        )
        self.ana = get_user_model().objects.get(pk=self.ana.pk)
        self.client.force_authenticate(self.ana)
        self.assertFalse(self.client.get(self.url).data["joined"])
        for _ in range(2):
            response = self.client.post(self.url)
            self.assertTrue(response.data["joined"])
        self.assertEqual(len(response.data["standings"]), 1)

        Arena.objects.update(starts_at=timezone.now() - timedelta(hours=2))
        self.assertEqual(self.client.post(self.url).status_code, 400)

    def test_standings_come_from_the_arena_games(self):
        self._enter(self.ana, self.beto, self.caio)
        self._report(self.ana, self.beto, "white")
        self._report(self.caio, self.ana, "draw")
        # Fora da arena.
        self._report(self.beto, self.ana, "white", arena_id=None)

        table = self.client.get(self.url).data["standings"]
        self.assertEqual(
            [(r["name"], r["rank"], r["points"], r["games"]) for r in table],
            [("Ana", 1, 3, 2), ("Caio", 2, 1, 1), ("Beto", 3, 0, 1)],
        )

        Arena.objects.update(starts_at=timezone.now() - timedelta(hours=2))
        (past,) = self.client.get(ARENAS).data["past"]
        self.assertEqual([c["name"] for c in past["champions"]], ["Ana"])

    def test_equal_scores_share_the_position(self):
        self._enter(self.ana, self.beto, self.caio)
        self._report(self.ana, self.beto, "draw")
        self.assertEqual([r["rank"] for r in arena.standings(self.arena)], [1, 1, 3])

    def test_game_only_counts_when_both_are_in(self):
        self._enter(self.ana)
        self._report(self.ana, self.beto, "white")
        self._report(self.ana, self.beto, "white", arena_id="x")
        self.assertEqual(Game.objects.filter(arena=None).count(), 2)

    def test_access_follows_entry_and_schedule(self):
        self.assertFalse(self._access(self.ana)["can_play"])
        self.assertFalse(self._access(self.ana, "x")["can_play"])
        self._enter(self.ana)
        access = self._access(self.ana)
        self.assertEqual((access["can_play"], access["time_control"]), (True, 300))
        for delta in (timedelta(minutes=5), -timedelta(hours=2)):
            Arena.objects.update(starts_at=timezone.now() + delta)
            self.assertFalse(self._access(self.ana)["can_play"])
        response = self.client.get(reverse("users:internal-arena-access"))
        self.assertEqual(response.status_code, 403)
