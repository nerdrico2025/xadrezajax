"""
Liga: divisões por faixa de rating blitz, com temporada de um mês.

Sobe ou desce de divisão quem cruza a faixa. Na tabela entram os membros
Premium com partida valendo rating na temporada. Nada é gravado: tudo sai do
rating atual e do histórico.
"""

from datetime import datetime, time

from django.db.models import Count, F, Sum
from django.utils import timezone

from apps.payments.access import has_paid_access

from .models import GameHistory, ModalityRating

MODALITY = ModalityRating.MODALITY_BLITZ
TABLE_SIZE = 50

# (id, nome, rating mínimo), da mais baixa à mais alta.
DIVISIONS = (
    ("bronze", "Bronze", 0),
    ("prata", "Prata", 1400),
    ("ouro", "Ouro", 1600),
    ("diamante", "Diamante", 1800),
    ("mestre", "Mestre", 2000),
)


def division_of(rating):
    """Índice da divisão. Recebe o rating já arredondado, como na tela."""
    return max(i for i, (_, _, floor) in enumerate(DIVISIONS) if rating >= floor)


def season(now=None):
    """(início, fim) do mês corrente, em horário de Brasília."""
    today = timezone.localtime(now).date()
    first = today.replace(day=1)
    if first.month == 12:
        following = first.replace(year=first.year + 1, month=1)
    else:
        following = first.replace(month=first.month + 1)
    return tuple(
        timezone.make_aware(datetime.combine(day, time())) for day in (first, following)
    )


def state(profile):
    """A divisão do jogador e a tabela dela na temporada."""
    start, end = season()
    seasons = {
        row["user_id"]: row
        for row in GameHistory.objects.filter(
            rated=True, modality=MODALITY, played_at__gte=start
        )
        .values("user_id")
        .annotate(games=Count("id"), change=Sum(F("rating_after") - F("rating_before")))
    }
    mine = profile.modality_ratings.filter(modality=MODALITY).first()
    my_rating = round(mine.rating if mine else ModalityRating.DEFAULT_RATING)
    index = division_of(my_rating)

    ratings = (
        ModalityRating.objects.filter(
            modality=MODALITY, profile__user_id__in=list(seasons)
        )
        .select_related("profile__user", "profile__subscription")
        .order_by("-rating", "profile_id")
    )
    table = [
        {
            "profile": rating.profile,
            "rating": round(rating.rating),
            "change": seasons[rating.profile.user_id]["change"],
            "games": seasons[rating.profile.user_id]["games"],
        }
        for rating in ratings
        if division_of(round(rating.rating)) == index
        and has_paid_access(rating.profile)
    ]
    my_season = seasons.get(profile.user_id, {"games": 0, "change": 0})
    return {
        "index": index,
        "rating": my_rating,
        "games": my_season["games"],
        "change": my_season["change"],
        "position": next(
            (i for i, row in enumerate(table, 1) if row["profile"] == profile), None
        ),
        "table": table[:TABLE_SIZE],
        "ends_at": end,
    }
