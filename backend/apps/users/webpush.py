"""
Notificações do web app (Web Push), chamadas por `push.send_push`.

O navegador entrega um endereço de envio por aparelho (`WebPushSubscription`). As
chaves VAPID, que identificam este servidor, saem da SECRET_KEY: não há variável
nova a configurar. Se ela mudar, cada aparelho se inscreve de novo ao abrir o app.
"""

import base64
import json
import logging
from concurrent.futures import ThreadPoolExecutor
from functools import lru_cache
from urllib.parse import urlsplit

from cryptography.hazmat.primitives import hashes, serialization
from cryptography.hazmat.primitives.asymmetric import ec
from cryptography.hazmat.primitives.kdf.hkdf import HKDF
from django.conf import settings
from django.db import connection
from py_vapid import Vapid02
from pywebpush import WebPushException, webpush

from .models import WebPushSubscription

logger = logging.getLogger(__name__)

# Os serviços dos navegadores. O endereço vem do cliente: sem esta lista, daria
# para fazer o servidor chamar qualquer URL.
PUSH_HOSTS = (
    "fcm.googleapis.com",
    "push.services.mozilla.com",
    "push.apple.com",
    "notify.windows.com",
)
TIMEOUT_S = 10
# Um aviso que não chega em um dia já não interessa.
TTL_S = 24 * 60 * 60
P256_ORDER = 0xFFFFFFFF00000000FFFFFFFFFFFFFFFFBCE6FAADA7179E84F3B9CAC2FC632551

# Fora do pedido: quem joga não espera o serviço do navegador responder.
_executor = ThreadPoolExecutor(max_workers=4, thread_name_prefix="webpush")


@lru_cache
def _vapid():
    seed = HKDF(hashes.SHA256(), 48, salt=None, info=b"ajax-vapid").derive(
        settings.SECRET_KEY.encode()
    )
    number = int.from_bytes(seed, "big") % (P256_ORDER - 1) + 1
    return Vapid02(ec.derive_private_key(number, ec.SECP256R1()))


def public_key():
    """A chave que o navegador pede para se inscrever, em base64url."""
    raw = _vapid().public_key.public_bytes(
        serialization.Encoding.X962, serialization.PublicFormat.UncompressedPoint
    )
    return base64.urlsafe_b64encode(raw).rstrip(b"=").decode()


def is_push_service(endpoint):
    try:
        url = urlsplit(endpoint)
        host, port = url.hostname or "", url.port
    except ValueError:
        return False
    return (
        url.scheme == "https"
        and port in (None, 443)
        and any(host == h or host.endswith(f".{h}") for h in PUSH_HOSTS)
    )


def send(user, title, body, data):
    """Agenda o envio para todos os aparelhos do jogador."""
    payload = json.dumps({"title": title, "body": body, "url": _path(data)})
    for subscription in user.web_push_subscriptions.all():
        _executor.submit(_deliver, subscription, payload)


def _path(data):
    """A tela que o aviso abre."""
    kind = data.get("type", "")
    if kind.startswith("correspondence"):
        return f"/jogar/correspondencia/{data['game_id']}"
    if kind == "arena":
        return f"/clube/arenas/{data['arena_id']}"
    if kind == "friends":
        return "/clube/amigos"
    return "/"


def _deliver(subscription, payload):
    try:
        webpush(
            {
                "endpoint": subscription.endpoint,
                "keys": {"p256dh": subscription.p256dh, "auth": subscription.auth},
            },
            payload,
            vapid_private_key=_vapid(),
            vapid_claims={"sub": settings.WEB_APP_URL},
            timeout=TIMEOUT_S,
            ttl=TTL_S,
        )
    except WebPushException as exc:
        code = getattr(exc.response, "status_code", None)
        if code in (404, 410):
            # O aparelho cancelou os avisos ou desinstalou o app.
            WebPushSubscription.objects.filter(pk=subscription.pk).delete()
        else:
            logger.warning("[webpush] recusado (%s)", code)
    except Exception:
        logger.warning("[webpush] falha no envio", exc_info=True)
    finally:
        # A conexão desta thread não é fechada pelo ciclo de um pedido.
        if not connection.in_atomic_block:
            connection.close()
