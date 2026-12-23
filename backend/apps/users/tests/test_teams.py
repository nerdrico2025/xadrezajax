from datetime import timedelta

from django.contrib.auth import get_user_model
from django.urls import reverse
from django.utils import timezone
from rest_framework.test import APITestCase

from apps.users import league, xp
from apps.users.models import Team, TeamMembership, XpEvent

URL = reverse("users:teams")


class TeamTests(APITestCase):
    def setUp(self):
        self.ana, self.beto = (
            get_user_model().objects.create_user(
                email=f"{name}@t.com", full_name=name, password="Xadrez@2024"
            )
            for name in ("Ana", "Beto")
        )
        self.horses = Team.objects.get(name="Cavalos")
        self.rooks = Team.objects.get(name="Torres")
        self.client.force_authenticate(self.ana)

    def _url(self, team):
        return reverse("users:team", args=[team.id])

    def _points(self):
        return {t["name"]: t["points"] for t in self.client.get(URL).data["teams"]}

    def test_only_xp_earned_in_the_team_counts(self):
        xp.award(self.ana, "antes", 50)
        self.client.post(self._url(self.horses))
        xp.award(self.ana, "depois", 20)
        self.client.post(self._url(self.horses))
        self.assertEqual(self._points()["Cavalos"], 20)

        response = self.client.post(self._url(self.rooks))
        self.assertTrue(response.data["joined"])
        self.assertEqual(TeamMembership.objects.count(), 1)
        self.assertEqual(self._points(), dict.fromkeys(self._points(), 0))

    def test_last_months_xp_does_not_count(self):
        start, _ = league.season()
        TeamMembership.objects.create(
            user=self.ana, team=self.horses, joined_at=start - timedelta(days=9)
        )
        xp.award(self.ana, "velho", 50)
        XpEvent.objects.update(created_at=start - timedelta(days=1))
        xp.award(self.ana, "novo", 10)
        self.assertEqual(self._points()["Cavalos"], 10)

    def test_board_and_members_are_ordered_by_points(self):
        hour_ago = timezone.now() - timedelta(hours=1)
        for user in (self.ana, self.beto):
            TeamMembership.objects.create(
                user=user, team=self.rooks, joined_at=hour_ago
            )
        xp.award(self.ana, "a", 10)
        xp.award(self.beto, "b", 20)

        data = self.client.get(URL).data
        self.assertEqual(data["mine"], self.rooks.id)
        self.assertEqual([t["rank"] for t in data["teams"]], [1, 2, 2, 2])
        first = data["teams"][0]
        self.assertEqual(
            (first["name"], first["members"], first["points"]), ("Torres", 2, 30)
        )
        self.assertIsNone(data["teams"][1]["rating"])

        team = self.client.get(self._url(self.rooks)).data
        self.assertEqual([m["name"] for m in team["members"]], ["Beto", "Ana"])
        self.assertTrue(self.client.get(self._url(self.horses)).data["has_other_team"])

    def test_leave(self):
        self.client.post(self._url(self.rooks))
        # Sair de outra equipe não muda nada.
        self.client.delete(self._url(self.horses))
        self.assertEqual(TeamMembership.objects.count(), 1)
        self.assertFalse(self.client.delete(self._url(self.rooks)).data["joined"])
        self.assertIsNone(self.client.get(URL).data["mine"])
