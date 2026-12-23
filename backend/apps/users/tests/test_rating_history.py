from unittest.mock import patch

from django.contrib.auth import get_user_model
from django.urls import reverse
from rest_framework.test import APITestCase

from apps.users.models import GameHistory
from apps.users.views import RatingHistoryView


class RatingHistoryTests(APITestCase):
    def test_last_rated_games_by_modality_oldest_first(self):
        ana, beto = (
            get_user_model().objects.create_user(
                email=f"{name}@t.com", full_name=name, password="Xadrez@2024"
            )
            for name in ("ana", "beto")
        )

        def play(user, rating, modality="blitz", rated=True):
            GameHistory.objects.create(
                user=user,
                result="win",
                mode="online",
                modality=modality,
                rated=rated,
                rating_before=1200,
                rating_after=rating,
            )

        for rating in (1210, 1220, 1230):
            play(ana, rating)
        play(ana, 1300, modality="rapid")
        play(ana, 1999, rated=False)
        play(beto, 1888)

        self.client.force_authenticate(ana)
        with patch.object(RatingHistoryView, "GAMES", 2):
            data = self.client.get(reverse("users:rating-history")).data
        self.assertEqual([g["rating"] for g in data["blitz"]], [1220, 1230])
        self.assertEqual([g["rating"] for g in data["rapid"]], [1300])
        self.assertEqual(data["bullet"], [])
