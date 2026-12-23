"""
Equipes do clube: o jogador escolhe uma e o XP dele no mês soma para ela.

As equipes são fixas, criadas pelo clube no admin do Django. Só conta o XP ganho
depois de entrar: quem troca de equipe começa do zero na nova.
"""

from django.db.models import F, OuterRef, Subquery, Sum
from django.db.models.functions import Coalesce

from .league import MODALITY, season
from .models import ModalityRating, Team, TeamMembership, XpEvent


def members(**filters):
    """Os membros com `points` (XP do mês na equipe) e `rating` (blitz)."""
    start, _ = season()
    points = (
        XpEvent.objects.filter(
            user=OuterRef("user"),
            created_at__gte=start,
            created_at__gt=OuterRef("joined_at"),
        )
        .values("user")
        .annotate(total=Sum("amount"))
        .values("total")
    )
    rating = ModalityRating.objects.filter(
        profile__user=OuterRef("user"), modality=MODALITY
    ).values("rating")[:1]
    return (
        TeamMembership.objects.filter(**filters)
        .annotate(
            points=Coalesce(Subquery(points), 0),
            rating=Coalesce(Subquery(rating), ModalityRating.DEFAULT_RATING),
        )
        .select_related("user__profile")
        .order_by(F("points").desc(), "joined_at")
    )


def board():
    """O placar do mês. Equipes com os mesmos pontos dividem a posição."""
    by_team = {team.id: [] for team in Team.objects.all()}
    for member in members():
        by_team[member.team_id].append(member)
    rows = [
        {
            "team": team,
            "members": len(by_team[team.id]),
            "points": sum(m.points for m in by_team[team.id]),
            "rating": (
                round(sum(m.rating for m in by_team[team.id]) / len(by_team[team.id]))
                if by_team[team.id]
                else None
            ),
        }
        for team in Team.objects.order_by("id")
    ]
    for row in rows:
        row["rank"] = 1 + sum(other["points"] > row["points"] for other in rows)
    return sorted(rows, key=lambda row: row["rank"])
