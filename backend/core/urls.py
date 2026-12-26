"""
URL configuration for core project.

The `urlpatterns` list routes URLs to views. For more information please see:
    https://docs.djangoproject.com/en/6.0/topics/http/urls/
Examples:
Function views
    1. Add an import:  from my_app import views
    2. Add a URL to urlpatterns:  path('', views.home, name='home')
Class-based views
    1. Add an import:  from other_app.views import Home
    2. Add a URL to urlpatterns:  path('', Home.as_view(), name='home')
Including another URLconf
    1. Import the include() function: from django.urls import include, path
    2. Add a URL to urlpatterns:  path('blog/', include('blog.urls'))
"""

from django.conf import settings
from django.contrib import admin
from django.http import JsonResponse
from django.urls import include, path
from django.views.static import serve


def health(_request):
    return JsonResponse({"status": "ok", "service": "backend"})


def avatar(request, path):
    return serve(request, path, document_root=settings.MEDIA_ROOT / "avatars")


urlpatterns = [
    path("health/", health, name="health"),
    path("admin/", admin.site.urls),
    path("api/v1/auth/", include(("apps.users.urls", "users"), namespace="users")),
    path(
        "api/v1/puzzles/",
        include(("apps.puzzles.urls", "puzzles"), namespace="puzzles"),
    ),
    path(
        "api/v1/payments/",
        include(("apps.payments.urls", "payments"), namespace="payments"),
    ),
    # Também em produção: no Easypanel não há nginx na frente do Django para
    # servir as fotos. São poucas e pequenas (ver ProfileSerializer).
    path("media/avatars/<path:path>", avatar, name="avatar"),
]
