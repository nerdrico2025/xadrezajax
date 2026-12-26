import io
import shutil
import tempfile

from django.contrib.auth import get_user_model
from django.core.files.uploadedfile import SimpleUploadedFile
from django.test import override_settings
from django.urls import reverse
from PIL import Image
from rest_framework.test import APITestCase

URL = reverse("users:profile")
MEDIA = tempfile.mkdtemp()


def photo(name="foto.png"):
    data = io.BytesIO()
    Image.new("RGB", (8, 8)).save(data, "PNG")
    return SimpleUploadedFile(name, data.getvalue(), content_type="image/png")


@override_settings(MEDIA_ROOT=MEDIA)
class AvatarTests(APITestCase):
    @classmethod
    def tearDownClass(cls):
        shutil.rmtree(MEDIA)
        super().tearDownClass()

    def setUp(self):
        self.user = get_user_model().objects.create_user(
            email="foto@t.com", full_name="Foto", password="Xadrez@2024"
        )
        self.client.force_authenticate(self.user)

    def _send(self, file):
        with self.captureOnCommitCallbacks(execute=True):
            return self.client.patch(URL, {"avatar": file}, format="multipart")

    def _stored(self):
        self.user.profile.refresh_from_db()
        return self.user.profile.avatar

    def test_changing_the_photo_deletes_the_old_one(self):
        self._send(photo())
        first = self._stored()
        self._send(photo())
        second = self._stored()
        self.assertNotEqual(first.name, second.name)
        self.assertFalse(first.storage.exists(first.name))
        self.assertTrue(second.storage.exists(second.name))

        with self.captureOnCommitCallbacks(execute=True):
            response = self.client.patch(URL, {"avatar": None}, format="json")
        self.assertIsNone(response.data["avatar"])
        self.assertFalse(second.storage.exists(second.name))

    def test_rejects_what_is_not_a_photo_and_large_files(self):
        fake = SimpleUploadedFile("x.png", b"<html>", content_type="image/png")
        self.assertEqual(self._send(fake).status_code, 400)
        large = photo()
        large.write(b"0" * 2 * 1024 * 1024)
        large.seek(0)
        self.assertEqual(self._send(large).status_code, 400)
