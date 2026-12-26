"""
Torneio Suíço: rodadas em que cada um joga com quem tem pontuação parecida, sem
repetir adversário.

É uma `Arena` com `format="swiss"`. Não há processo de fundo: `settle` avança o
torneio sempre que alguém o consulta. A rodada seguinte começa quando todas as
partidas da atual terminam. Quem não entra na partida a tempo perde por ausência
e fica fora das próximas rodadas até voltar.
"""

from datetime import timedelta
from functools import partial

from django.db import transaction
from django.db.models import Q
from django.utils import timezone

from .models import Arena, ArenaEntry, SwissPairing
from .push import send_push

ENTRY_WINDOW = timedelta(minutes=3)
# Folga, além dos dois relógios, para o resultado chegar do node-api.
RESULT_GRACE = timedelta(minutes=2)

WHITE, BLACK = SwissPairing.WHITE, SwissPairing.BLACK
DRAW, NOBODY = SwissPairing.DRAW, SwissPairing.NOBODY


def entry_deadline(pairing):
    return pairing.created_at + ENTRY_WINDOW


def settle(arena):
    """Encerra as ausências vencidas e, com a rodada completa, abre a próxima."""
    now = timezone.now()
    if (
        arena.format != Arena.SWISS
        or arena.finished_at
        or not arena.starts_at <= now < arena.ends_at
    ):
        return arena
    with transaction.atomic():
        arena = Arena.objects.select_for_update().get(pk=arena.pk)
        if arena.finished_at:
            return arena
        pairings = list(arena.pairings.all())
        current = max((p.round for p in pairings), default=0)
        for pairing in pairings:
            if pairing.result is None:
                _expire(pairing, arena, now)
        if any(p.result is None for p in pairings):
            return arena
        if current == 0:
            # Sem repetir adversário, há no máximo uma rodada por adversário.
            arena.rounds = min(arena.rounds, max(arena.entries.count() - 1, 0))
        players = list(
            arena.entries.filter(active=True).select_related("user__profile")
        )
        if current >= arena.rounds or len(players) < 2:
            arena.finished_at = now
        else:
            _open_round(arena, current + 1, players, pairings)
        arena.save(update_fields=["rounds", "finished_at"])
    return arena


def _expire(pairing, arena, now):
    """Decide a partida que passou do prazo."""
    if pairing.started:
        clocks = timedelta(seconds=2 * arena.time_control)
        if now < entry_deadline(pairing) + clocks + RESULT_GRACE:
            return
        # Os relógios já zeraram e o resultado se perdeu.
        pairing.result = DRAW
    else:
        if now < entry_deadline(pairing):
            return
        pairing.forfeit = True
        # Se os dois passaram por lá e não se encontraram, ficou o último.
        arrivals = [
            (at, side)
            for at, side in ((pairing.white_at, WHITE), (pairing.black_at, BLACK))
            if at
        ]
        pairing.result = max(arrivals)[1] if arrivals else NOBODY
        absent = {
            WHITE: [pairing.black_id],
            BLACK: [pairing.white_id],
            NOBODY: [pairing.white_id, pairing.black_id],
        }[pairing.result]
        arena.entries.filter(user__in=absent).update(active=False)
    pairing.save(update_fields=["result", "forfeit"])


def _open_round(arena, number, entries, pairings):
    now = timezone.now()
    points = {row["user"].id: row["points"] for row in standings(arena)}
    ratings = {e.user_id: e.user.profile.rating for e in entries}

    def seed(player):
        return (-points[player], -ratings[player], player)

    players = sorted((e.user_id for e in entries), key=seed)
    if len(players) % 2:
        rested = {p.white_id for p in pairings if p.black_id is None}
        resting = next((p for p in reversed(players) if p not in rested), players[-1])
        players.remove(resting)
        SwissPairing.objects.create(
            arena=arena, round=number, created_at=now, white_id=resting, result=WHITE
        )
    met = {frozenset((p.white_id, p.black_id)) for p in pairings}
    # Só repete adversário se não houver outro jeito de fechar a rodada.
    matches = match(players, points, met) or match(players, points, set())
    for board, (first, second) in enumerate(matches):
        if not _plays_white(first, second, pairings, board):
            first, second = second, first
        SwissPairing.objects.create(
            arena=arena, round=number, created_at=now, white_id=first, black_id=second
        )
    users = [e.user for e in entries if e.user_id in players]
    transaction.on_commit(partial(_call, arena, number, users))


def _call(arena, number, users):
    minutes = ENTRY_WINDOW.seconds // 60
    for user in users:
        send_push(
            user,
            f"{arena.name}: rodada {number}",
            f"Sua partida está pronta. Entre em até {minutes} minutos.",
            {"type": "arena", "arena_id": arena.id},
        )


def match(players, points, met):
    """Pares, do primeiro ao último da tabela, ou None se não houver como.

    Dentro da mesma pontuação, a metade de cima joga com a de baixo.
    """
    if not players:
        return []
    first, *others = players
    same = [p for p in others if points[p] == points[first]]
    lower = others[len(same) :]
    half = len(same) // 2
    for other in same[half:] + same[:half][::-1] + lower:
        if frozenset((first, other)) in met:
            continue
        rest = match([p for p in others if p != other], points, met)
        if rest is not None:
            return [(first, other), *rest]
    return None


def _plays_white(first, second, pairings, board):
    """Se `first` joga de brancas: quem jogou menos com elas, ou o último de pretas."""

    def history(player):
        colors = [
            1 if p.white_id == player else -1
            for p in sorted(pairings, key=lambda p: p.round)
            if p.black_id and player in (p.white_id, p.black_id)
        ]
        return (sum(colors), colors[-1] if colors else 0)

    if history(first) != history(second):
        return history(first) < history(second)
    return board % 2 == 0


def standings(arena):
    """Pontos, depois a soma dos pontos dos adversários (Buchholz), depois vitórias."""
    scores = {
        entry.user_id: {
            "user": entry.user,
            "points": 0,
            "wins": 0,
            "games": 0,
            "opponents": [],
        }
        for entry in arena.entries.select_related("user__profile").order_by("joined_at")
    }
    for pairing in arena.pairings.exclude(result=None):
        sides = ((pairing.white_id, WHITE), (pairing.black_id, BLACK))
        for player, winning in sides:
            score = scores.get(player)
            if score is None:
                continue
            won = pairing.result == winning
            score["points"] += 1 if won else 0.5 * (pairing.result == DRAW)
            if pairing.black_id is None:
                continue
            score["wins"] += won
            score["games"] += not pairing.forfeit
            score["opponents"] += [p for p, _ in sides if p != player and p in scores]

    def key(score):
        buchholz = sum(scores[p]["points"] for p in score["opponents"])
        return (-score["points"], -buchholz, -score["wins"])

    table = []
    for position, score in enumerate(sorted(scores.values(), key=key), start=1):
        tied = table and key(table[-1]) == key(score)
        table.append({**score, "rank": table[-1]["rank"] if tied else position})
    return table


def current_pairing(arena, user):
    """O emparceiramento do jogador na rodada em andamento."""
    last = arena.pairings.order_by("-round").first()
    if last is None:
        return None
    return (
        arena.pairings.filter(Q(white=user) | Q(black=user), round=last.round)
        .select_related("white__profile", "black__profile")
        .first()
    )


def enter(arena, user):
    """O jogador chegou para a partida da rodada. Devolve-a, ou None se não há."""
    pairing = current_pairing(arena, user)
    if pairing is None or pairing.result is not None:
        return None
    field = "white_at" if pairing.white_id == user.id else "black_at"
    SwissPairing.objects.filter(pk=pairing.pk).update(**{field: timezone.now()})
    return pairing


def start(arena_id, white_id, black_id):
    """O node-api abriu a partida: a ausência deixa de contar."""
    SwissPairing.objects.filter(
        arena_id=arena_id, white_id=white_id, black_id=black_id, result=None
    ).update(started=True)


def record(game):
    """Anota o resultado de uma partida. Vale mais que uma ausência."""
    pairing = (
        SwissPairing.objects.filter(
            Q(result=None) | Q(forfeit=True),
            arena=game.arena,
            white=game.white_player,
            black=game.black_player,
        )
        .order_by("-round")
        .first()
    )
    if pairing is None:
        return
    pairing.result = game.result
    pairing.forfeit = False
    pairing.save(update_fields=["result", "forfeit"])
    ArenaEntry.objects.filter(
        arena=game.arena, user__in=[game.white_player, game.black_player]
    ).update(active=True)
