import base64
import json
from types import SimpleNamespace
from unittest.mock import patch

from cryptography.hazmat.primitives import serialization
from cryptography.hazmat.primitives.asymmetric import ec
from django.contrib.auth import get_user_model
from django.urls import reverse
from pywebpush import WebPushException
from rest_framework.test import APITestCase

from apps.users import webpush
from apps.users.models import Profile, WebPushSubscription
from apps.users.push import send_push

URL = reverse("users:web-push")
ENDPOINT = "https://fcm.googleapis.com/fcm/send/abc"


def b64(raw):
    return base64.urlsafe_b64encode(raw).rstrip(b"=").decode()


def subscription(endpoint=ENDPOINT):
    point = (
        ec.generate_private_key(ec.SECP256R1())
        .public_key()
        .public_bytes(
            serialization.Encoding.X962, serialization.PublicFormat.UncompressedPoint
        )
    )
    return {
        "endpoint": endpoint,
        "keys": {"p256dh": b64(point), "auth": b64(b"a" * 16)},
    }


class WebPushTests(APITestCase):
    def setUp(self):
        self.ana, self.beto = (
            get_user_model().objects.create_user(
                email=f"{name}@t.com", full_name=name, password="Xadrez@2024"
            )
            for name in ("Ana", "Beto")
        )
        self.client.force_authenticate(self.ana)
        inline = patch.object(webpush._executor, "submit", lambda f, *args: f(*args))
        inline.start()
        self.addCleanup(inline.stop)

    def _subscribe(self, body=None):
        return self.client.post(URL, body or subscription(), format="json")

    def test_key_is_a_stable_p256_point(self):
        key = self.client.get(URL).data["public_key"]
        self.assertEqual(len(base64.urlsafe_b64decode(key + "=")), 65)
        webpush._vapid.cache_clear()
        self.assertEqual(webpush.public_key(), key)

    def test_device_belongs_to_the_last_player(self):
        body = subscription()
        for user in (self.ana, self.beto):
            self.client.force_authenticate(user)
            self.assertEqual(self._subscribe(body).status_code, 204)
        self.assertEqual(WebPushSubscription.objects.get().user, self.beto)

        self.client.force_authenticate(self.ana)
        self.client.delete(URL, {"endpoint": ENDPOINT}, format="json")
        self.assertEqual(WebPushSubscription.objects.count(), 1)
        self.client.force_authenticate(self.beto)
        self.client.delete(URL, {"endpoint": ENDPOINT}, format="json")
        self.assertEqual(WebPushSubscription.objects.count(), 0)

    def test_only_browser_push_services_are_accepted(self):
        for endpoint in (
            "http://fcm.googleapis.com/x",
            "https://fcm.googleapis.com:8443/x",
            "https://fcm.googleapis.com.evil.com/x",
            "https://evilpush.apple.com.br/x",
            "https://redis:6379/",
            "https://[x",
        ):
            body = subscription(endpoint)
            self.assertEqual(self._subscribe(body).status_code, 400, endpoint)
        self.assertEqual(self._subscribe({"endpoint": ENDPOINT}).status_code, 400)
        self.assertTrue(webpush.is_push_service("https://web.push.apple.com/x"))

    @patch(
        "pywebpush.requests.post",
        return_value=SimpleNamespace(status_code=201, text=""),
    )
    def test_sends_encrypted_and_signed(self, post):
        self._subscribe()
        send_push(self.ana, "Sua vez", "Beto jogou e4.", {})
        (endpoint,), sent = post.call_args
        self.assertEqual(endpoint, ENDPOINT)
        self.assertNotIn(b"Beto", sent["data"])
        self.assertTrue(sent["headers"]["authorization"].startswith("vapid t="))

    def test_payload_opens_the_right_screen(self):
        self._subscribe()
        cases = {
            "/jogar/correspondencia/7": {"type": "correspondence_move", "game_id": 7},
            "/clube/arenas/3": {"type": "arena", "arena_id": 3},
            "/clube/amigos": {"type": "friends"},
            "/": None,
        }
        for path, data in cases.items():
            with patch.object(webpush, "webpush") as send:
                send_push(self.ana, "t", "b", data)
            self.assertEqual(json.loads(send.call_args.args[1])["url"], path)

    def test_gone_device_is_forgotten_and_errors_do_not_escape(self):
        self._subscribe()
        for error, left in (
            (RuntimeError("rede"), 1),
            (WebPushException("x", SimpleNamespace(status_code=500, text="")), 1),
            (WebPushException("x", SimpleNamespace(status_code=410, text="")), 0),
        ):
            with patch.object(webpush, "webpush", side_effect=error):
                send_push(self.ana, "t", "b")
            self.assertEqual(WebPushSubscription.objects.count(), left)

    def test_friend_request_notifies(self):
        self.client.force_authenticate(self.beto)
        self._subscribe()
        self.client.force_authenticate(self.ana)
        Profile.objects.filter(user=self.beto).update(username="beto")
        with patch.object(webpush, "webpush") as send:
            response = self.client.post(
                reverse("users:friends-request"), {"username": "beto"}, format="json"
            )
        self.assertEqual(response.status_code, 201, response.data)
        self.assertIn("Ana quer ser seu amigo.", send.call_args.args[1])
