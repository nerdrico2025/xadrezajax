"""
Torneio de treino: o jogador e três lendas (bots), todos contra todos.

São três rodadas, sem valer rating nem Campanha. O resultado do jogador entra
pelo `ai-result`; o jogo entre os dois outros bots é simulado na mesma hora.
"""

import random

from django.db import transaction
from django.utils import timezone

from . import xp
from .models import TrainingTournament

ME = "me"
CHAMPION_XP = 30
TIME_CONTROLS = (180, 300, 600, None)

POINTS = {"win": 1, "draw": 0.5, "loss": 0}
OPPOSITE = {"win": "loss", "draw": "draw", "loss": "win"}


def start(user, difficulty, time_control, legends):
    """Cria o torneio, ou devolve None se já houver um em andamento."""
    a, b, c = random.sample(sorted(legends), 3)
    first = random.choice(("w", "b"))
    second = "b" if first == "w" else "w"
    rounds = [
        {"opponent": a, "color": first, "result": None, "others": [b, c, None]},
        {"opponent": b, "color": second, "result": None, "others": [c, a, None]},
        {"opponent": c, "color": first, "result": None, "others": [a, b, None]},
    ]
    with transaction.atomic():
        # Trava o perfil: dois toques em "Começar" não criam dois torneios.
        type(user.profile).objects.select_for_update().get(pk=user.profile.pk)
        if TrainingTournament.objects.filter(user=user, finished_at=None).exists():
            return None
        return TrainingTournament.objects.create(
            user=user, difficulty=difficulty, time_control=time_control, rounds=rounds
        )


def current_round(tournament):
    """Índice da rodada a jogar, ou None se o torneio acabou."""
    return next(
        (i for i, r in enumerate(tournament.rounds) if r["result"] is None), None
    )


def expects(tournament, *, opponent, difficulty, time_control, color):
    """A partida é a da rodada atual?"""
    index = current_round(tournament)
    if index is None:
        return False
    game = tournament.rounds[index]
    return (
        game["opponent"] == opponent
        and game["color"] == color
        and tournament.difficulty == difficulty
        and tournament.time_control == time_control
    )


def record(tournament, result):
    """Grava a rodada e devolve o XP de campeão, se for o caso."""
    game = tournament.rounds[current_round(tournament)]
    game["result"] = result
    # Os bots têm a mesma força, então nenhum é favorito.
    game["others"][2] = random.choices(("win", "draw", "loss"), (2, 1, 2))[0]
    if current_round(tournament) is None:
        tournament.finished_at = timezone.now()
        tournament.won = standings(tournament)[0]["player"] == ME
    tournament.save(update_fields=["rounds", "finished_at", "won"])
    if tournament.won:
        return xp.award(tournament.user, f"tournament:{tournament.id}", CHAMPION_XP)
    return 0


def standings(tournament):
    """Pontos e, no empate, Sonneborn-Berger. Ainda iguais, dividem a posição,
    com o jogador na frente."""
    results = {ME: []}
    for r in tournament.rounds:
        white, black, other = r["others"]
        for player, rival, result in (
            (ME, r["opponent"], r["result"]),
            (white, black, other),
        ):
            results.setdefault(player, [])
            results.setdefault(rival, [])
            if result:
                results[player].append((rival, result))
                results[rival].append((player, OPPOSITE[result]))

    points = {p: sum(POINTS[r] for _, r in games) for p, games in results.items()}
    tiebreak = {
        p: sum(POINTS[r] * points[rival] for rival, r in games)
        for p, games in results.items()
    }
    order = sorted(results, key=lambda p: (-points[p], -tiebreak[p], p != ME))
    table = []
    for i, player in enumerate(order):
        score = (points[player], tiebreak[player])
        previous = table[-1] if table else None
        tied = previous and score == (points[order[i - 1]], tiebreak[order[i - 1]])
        table.append(
            {
                "player": player,
                "points": points[player],
                "rank": previous["rank"] if tied else i + 1,
            }
        )
    return table


def serialize(tournament):
    index = current_round(tournament)
    return {
        "id": tournament.id,
        "difficulty": tournament.difficulty,
        "time_control": tournament.time_control,
        "current_round": None if index is None else index + 1,
        "rounds": [
            {
                "opponent": r["opponent"],
                "color": r["color"],
                "result": r["result"],
                "others": {
                    "players": r["others"][:2],
                    # Do ponto de vista do primeiro.
                    "result": r["others"][2],
                },
            }
            for r in tournament.rounds
        ],
        "standings": standings(tournament),
        "won": tournament.won,
    }
