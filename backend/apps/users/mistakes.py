"""
Meus erros: os erros das partidas do jogador viram exercícios.

Saem da análise pós-jogo. Cada acerto afasta a próxima revisão (1, 3 e 7 dias)
e um erro faz a posição voltar no dia seguinte, desde o começo.
"""

import logging
from datetime import timedelta

import chess
from django.db import transaction
from django.utils import timezone

from . import xp
from .models import Mistake

logger = logging.getLogger(__name__)

INTERVAL_DAYS = (1, 3, 7)
FREE_DAILY_REVIEWS = 3
REVIEW_XP = 10
PER_GAME = 3
# Já perdido antes do lance, ou ainda ganho depois dele: o erro não ensina.
LOST_CP = -300
STILL_WON_CP = 300


def _worth_training(entry):
    before, loss = entry["eval_cp"], entry["cp_loss"]
    return (
        entry["classification"] in ("mistake", "blunder")
        # Com mais de um lance bom, cobrar só o primeiro seria injusto.
        and entry["is_only_move"]
        and entry["best_move_san"]
        and before is not None
        and loss is not None
        and before > LOST_CP
        and before - loss < STILL_WON_CP
    )


def collect(analysis):
    """Cria os exercícios de uma análise pronta. Nunca levanta: a análise vale
    mesmo sem eles."""
    try:
        with transaction.atomic():
            _collect(analysis)
    except Exception:
        logger.exception("[Mistakes] falha na análise %s", analysis.id)


def _collect(analysis):
    game = analysis.game
    players = {
        chess.WHITE: (game.white_player, game.black_name),
        chess.BLACK: (game.black_player, game.white_name),
    }
    board = chess.Board(game.initial_fen or chess.STARTING_FEN)
    found = {chess.WHITE: [], chess.BLACK: []}
    for entry in analysis.moves:
        user, opponent = players[board.turn]
        if user and _worth_training(entry):
            found[board.turn].append(
                Mistake(
                    user=user,
                    game=game,
                    ply=entry["ply"],
                    fen=board.fen(),
                    best_move=board.parse_san(entry["best_move_san"]).uci(),
                    played_san=entry["san"],
                    opponent=opponent,
                    cp_loss=entry["cp_loss"],
                    due_on=timezone.localdate(),
                )
            )
        board.push_san(entry["san"])
    for mistakes in found.values():
        worst = sorted(mistakes, key=lambda m: -m.cp_loss)[:PER_GAME]
        Mistake.objects.bulk_create(worst, ignore_conflicts=True)


def _due(user):
    return Mistake.objects.filter(user=user, due_on__lte=timezone.localdate())


def remaining_today(user, paid):
    """Revisões que o plano grátis ainda permite hoje; None = sem limite."""
    if paid:
        return None
    done = Mistake.objects.filter(user=user, reviewed_on=timezone.localdate()).count()
    return max(0, FREE_DAILY_REVIEWS - done)


def find_open(user, paid, pk):
    """O exercício, se é hora dele e o plano ainda permite."""
    if remaining_today(user, paid) == 0:
        return None
    return _due(user).filter(pk=pk).first()


def queue(user, paid):
    remaining = remaining_today(user, paid)
    due = _due(user).order_by("due_on", "-cp_loss", "id")
    current = due.first() if remaining != 0 else None
    return {
        "due": due.count(),
        "remaining_today": remaining,
        "scheduled": Mistake.objects.filter(
            user=user, due_on__gt=timezone.localdate()
        ).count(),
        "mastered": Mistake.objects.filter(user=user, due_on=None).count(),
        "next": current
        and {
            "id": current.id,
            "fen": current.fen,
            "played_san": current.played_san,
            "opponent": current.opponent,
            "played_on": timezone.localtime(current.game.ended_at).date().isoformat(),
        },
    }


def is_correct(mistake, uci):
    """O melhor lance da análise, ou qualquer mate."""
    if uci == mistake.best_move:
        return True
    board = chess.Board(mistake.fen)
    try:
        board.push_uci(uci)
    except ValueError:
        return False
    return board.is_checkmate()


def finish(mistake, clean):
    """Agenda a próxima revisão e devolve o XP. `clean`: de primeira, sem dica."""
    today = timezone.localdate()
    if clean and mistake.stage == len(INTERVAL_DAYS):
        mistake.due_on = None
    else:
        days = INTERVAL_DAYS[mistake.stage if clean else 0]
        mistake.due_on = today + timedelta(days=days)
        mistake.stage = mistake.stage + 1 if clean else 0
    mistake.reviewed_on = today
    mistake.save(update_fields=["stage", "due_on", "reviewed_on"])
    return xp.award(mistake.user, f"mistake:{mistake.id}:{today:%Y%m%d}", REVIEW_XP)
