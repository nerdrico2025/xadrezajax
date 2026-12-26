"""
Torneios ao vivo do clube: o calendário e as regras da arena. As do Suíço ficam em
`swiss.py`.

A arena é uma hora de partidas no mesmo ritmo. Quem se inscreveu entra na fila dela
quantas vezes quiser e o node-api pareia. As partidas valem rating como qualquer
outra entre pessoas; os pontos saem delas, sem tabela de placar. As datas são
semanais e criadas quando alguém abre a lista; o clube pode marcar outras no admin
do Django.
"""

from datetime import datetime, time, timedelta

from django.db.models import Count, Q
from django.utils import timezone

from . import swiss
from .models import Arena, ArenaEntry, Game

WIN_POINTS = 2
DRAW_POINTS = 1

# (dia da semana, com segunda = 0; hora de Brasília; nome; o resto da `Arena`)
WEEKLY = (
    (2, time(20), "Arena de Quarta", {"time_control": 300}),
    (5, time(16), "Arena de Sábado", {"time_control": 600}),
    (
        6,
        time(16),
        "Suíço de Domingo",
        {"time_control": 600, "format": Arena.SWISS, "minutes": 150},
    ),
)


def ensure_upcoming():
    """Cria a próxima data de cada torneio semanal que ainda não existir."""
    now = timezone.localtime()
    for weekday, hour, name, options in WEEKLY:
        day = now.date() + timedelta(days=(weekday - now.weekday()) % 7)
        starts_at = timezone.make_aware(datetime.combine(day, hour))
        if (
            starts_at + timedelta(minutes=options.get("minutes", Arena.DEFAULT_MINUTES))
            <= now
        ):
            starts_at += timedelta(days=7)
        Arena.objects.get_or_create(name=name, starts_at=starts_at, defaults=options)


def standings(arena):
    """Pontos, depois vitórias, depois menos partidas. Iguais nos três dividem a
    posição."""
    if arena.format == Arena.SWISS:
        return swiss.standings(arena)
    scores = {
        entry.user_id: {"user": entry.user, "wins": 0, "draws": 0, "games": 0}
        for entry in arena.entries.select_related("user__profile").order_by("joined_at")
    }
    games = arena.games.values_list("white_player_id", "black_player_id", "result")
    for white, black, result in games:
        for player, winning in ((white, Game.RESULT_WHITE), (black, Game.RESULT_BLACK)):
            score = scores.get(player)
            if score is None:
                continue
            score["games"] += 1
            score["wins"] += result == winning
            score["draws"] += result == Game.RESULT_DRAW

    def key(score):
        points = WIN_POINTS * score["wins"] + DRAW_POINTS * score["draws"]
        return (-points, -score["wins"], score["games"])

    table = []
    for position, score in enumerate(sorted(scores.values(), key=key), start=1):
        tied = table and key(table[-1]) == key(score)
        table.append(
            {
                **score,
                "points": -key(score)[0],
                "rank": table[-1]["rank"] if tied else position,
            }
        )
    return table


def visible():
    """As que estão por vir ou em andamento e as últimas com partidas."""
    now = timezone.now()
    arenas = Arena.objects.annotate(
        players=Count("entries", distinct=True), played=Count("games", distinct=True)
    )
    # A duração varia, então o fim é conferido aqui; nenhuma passa de um dia.
    recent = arenas.filter(starts_at__gt=now - timedelta(days=1)).order_by("starts_at")
    for arena in recent:
        arena.finished_at = swiss.settle(arena).finished_at
    open_ones = [arena for arena in recent if arena.ends_at > now]
    past = arenas.filter(starts_at__lt=now, played__gt=0).order_by("-starts_at")[:10]
    return open_ones, [arena for arena in past if arena.ends_at <= now][:5]


def of_game(arena_id, white, black):
    """A arena de uma partida relatada pelo node-api, se os dois participam."""
    try:
        arena = Arena.objects.filter(pk=arena_id).first()
    except (TypeError, ValueError):
        return None
    if arena is None:
        return None
    entrants = ArenaEntry.objects.filter(Q(user=white) | Q(user=black), arena=arena)
    return arena if entrants.count() == 2 else None
