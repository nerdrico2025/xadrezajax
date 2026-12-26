"""
Trilha guiada, Lendas e Fases: lições de 5 problemas.

Na trilha, os temas táticos se abrem em sequência. Nas Lendas, cada jogador
famoso é um tema à parte, com problemas no estilo dele. Nas Fases, há temas de
abertura, meio-jogo e finais; os que não vêm do banco estão em `phases.py`.

As lições saem do banco de problemas, sem tabela própria: cada tema usa uma
amostra fixa, do problema mais fácil ao mais difícil. O que se grava é só a
conclusão (TrailLesson). A trilha básica e a primeira lição de cada lenda e
de cada treino de tática das Fases são grátis; o resto é Premium.
"""

from collections import Counter
from dataclasses import dataclass
from functools import lru_cache

import chess

from . import phases
from .models import Puzzle, TrailLesson

LESSONS = 5
PUZZLES_PER_LESSON = 5
LESSON_XP = 20


@dataclass(frozen=True)
class Unit:
    slug: str
    name: str
    tip: str
    categories: tuple = ()
    difficulties: tuple = ("easy", "medium", "hard")
    free_lessons: int = 0
    lessons: int = LESSONS
    # Nas Lendas, o tema sai do estilo do problema (ver `styles_of`).
    style: str = ""
    # Nas Fases, só entram problemas daquela fase da partida.
    phase: str = ""
    # "puzzles" (do banco), "opening" ou "endgame" (de `phases.py`).
    kind: str = "puzzles"

    def lesson_is_free(self, lesson):
        return lesson <= self.free_lessons


UNITS = (
    Unit(
        "mate-1",
        "Mate em 1",
        "Procure o xeque que não deixa casa de fuga para o rei.",
        ("mate_in_1",),
        ("easy",),
        free_lessons=LESSONS,
    ),
    Unit(
        "garfo",
        "Garfo",
        "Uma peça sua ataca duas ao mesmo tempo. Só dá para salvar uma.",
        ("fork",),
        ("easy",),
        free_lessons=LESSONS,
    ),
    Unit(
        "cravada",
        "Cravada",
        "A peça cravada não pode sair sem expor outra mais valiosa atrás dela.",
        ("pin",),
        ("easy",),
        free_lessons=LESSONS,
    ),
    Unit(
        "espeto",
        "Espeto",
        "Ataque a peça mais valiosa: quando ela sair, você captura a de trás.",
        ("skewer",),
    ),
    Unit(
        "mate-2",
        "Mate em 2",
        "Comece pelos lances que obrigam uma única resposta.",
        ("mate_in_2",),
        ("easy",),
    ),
    Unit(
        "garfo-avancado",
        "Garfo avançado",
        "Às vezes é preciso preparar o garfo com uma troca ou um xeque.",
        ("fork",),
        ("medium",),
    ),
    Unit(
        "cravada-avancada",
        "Cravada avançada",
        "Peça cravada defende mal. Ataque o que ela parece proteger.",
        ("pin",),
        ("medium",),
    ),
    Unit(
        "combinacoes",
        "Combinações",
        "Agora sem saber o tema. Olhe xeques, capturas e ameaças, nessa ordem.",
        ("tactic",),
        ("medium",),
    ),
)


def _legend(slug, name, tip, style):
    return Unit(
        slug,
        name,
        tip,
        difficulties=("easy", "medium"),
        free_lessons=1,
        style=style,
    )


LEGENDS = (
    _legend(
        "tal",
        "Tal",
        "Procure o sacrifício: entregar material agora para ganhar mais depois.",
        "sacrifice",
    ),
    _legend(
        "capablanca",
        "Capablanca",
        "Sem as damas, cada detalhe conta. Procure o caminho mais simples.",
        "endgame",
    ),
    _legend(
        "petrosian",
        "Petrosian",
        "Nem sempre é xeque ou captura. Procure o lance quieto que decide.",
        "quiet",
    ),
    _legend(
        "morphy",
        "Morphy",
        "O rei ainda está mal protegido. Termine a partida antes que ele fuja.",
        "fast_mate",
    ),
)


def _tactics(phase, slug, name, tip, categories=(), style=""):
    return Unit(
        slug,
        name,
        tip,
        categories,
        difficulties=("easy", "medium"),
        free_lessons=1,
        style=style,
        phase=phase,
    )


def _opening(slug, name, tip, free=False):
    return Unit(slug, name, tip, lessons=1, free_lessons=int(free), kind="opening")


def _endgame(slug, name, tip, free=False):
    return Unit(slug, name, tip, lessons=1, free_lessons=int(free), kind="endgame")


MATES = ("mate_in_1", "mate_in_2")
PHASES = {
    phases.OPENING: (
        _opening("italiana", "Italiana", "Você de brancas: jogo rápido.", free=True),
        _opening("espanhola", "Espanhola", "Você de brancas: pressão no centro."),
        _opening("gambito-dama", "Gambito da Dama", "Você de brancas, com d4."),
        _opening("siciliana", "Siciliana", "Você de pretas contra e4, no ataque."),
        _opening("caro-kann", "Caro-Kann", "Você de pretas contra e4, com solidez."),
        _tactics(
            phases.OPENING,
            "golpes-abertura",
            "Golpes na abertura",
            "Puna o erro logo nos primeiros lances.",
        ),
    ),
    phases.MIDDLEGAME: (
        _tactics(
            phases.MIDDLEGAME,
            "ataque-ao-rei",
            "Ataque ao rei",
            "Comece pelos xeques e veja quais casas o rei ainda tem.",
            MATES,
        ),
        _tactics(
            phases.MIDDLEGAME,
            "ganhar-material",
            "Ganhar material",
            "Procure peças sem defesa ou na mesma linha.",
            ("fork", "pin", "skewer"),
        ),
        _tactics(
            phases.MIDDLEGAME,
            "lance-quieto",
            "Lance quieto",
            "Nem xeque nem captura: um lance calmo com uma ameaça forte.",
            style="quiet",
        ),
        _tactics(
            phases.MIDDLEGAME,
            "calculo",
            "Cálculo",
            "Sem saber o tema. Veja a resposta do adversário antes de jogar.",
            ("tactic",),
        ),
    ),
    phases.ENDGAME: (
        _endgame(
            "duas-torres",
            "Mate com duas torres",
            "Uma torre fecha a linha, a outra dá xeque. Repita até a borda.",
            free=True,
        ),
        _endgame(
            "dama",
            "Mate com a dama",
            "Encurrale o rei com a dama e traga o seu. Cuidado com o rei afogado.",
        ),
        _endgame(
            "torre",
            "Mate com a torre",
            "Corte o rei com a torre e avance o seu até ficar de frente.",
        ),
        _endgame(
            "rei-e-peao",
            "Rei e peão",
            "O rei vai na frente do peão e abre o caminho para ele virar dama.",
        ),
        _endgame(
            "lucena",
            "Posição de Lucena",
            "Tire o rei da frente do peão e use a torre para barrar os xeques.",
        ),
        _tactics(
            phases.ENDGAME,
            "mate-no-final",
            "Mate no final",
            "Com poucas peças, o seu rei também ajuda a fechar as saídas.",
            MATES,
        ),
        _tactics(
            phases.ENDGAME,
            "tatica-no-final",
            "Tática no final",
            "Uma peça a mais quase sempre decide. Ache o golpe.",
            ("fork", "pin", "skewer", "promotion", "tactic"),
        ),
    ),
}
PHASE_UNITS = tuple(unit for units in PHASES.values() for unit in units)
ALL_UNITS = UNITS + LEGENDS + PHASE_UNITS

PIECE_VALUES = {
    chess.PAWN: 1,
    chess.KNIGHT: 3,
    chess.BISHOP: 3,
    chess.ROOK: 5,
    chess.QUEEN: 9,
    chess.KING: 0,
}


def _material(board, color):
    return sum(
        PIECE_VALUES[p.piece_type] * (1 if p.color == color else -1)
        for p in board.piece_map().values()
    )


phase_of = lru_cache(maxsize=4096)(phases.phase_of)


@lru_cache(maxsize=4096)
def styles_of(fen, solution):
    """Estilos de um problema, tirados da posição e da solução."""
    board = chess.Board(fen)
    player = board.turn
    styles = set()

    pieces = sum(
        PIECE_VALUES[p.piece_type]
        for p in board.piece_map().values()
        if p.piece_type != chess.PAWN
    )
    if not board.queens and pieces <= 20:
        styles.add("endgame")
    early = board.fullmove_number <= 20

    start = _material(board, player)
    for i, uci in enumerate(solution):
        move = chess.Move.from_uci(uci)
        if board.turn == player and not (
            board.is_capture(move) or board.gives_check(move) or move.promotion
        ):
            styles.add("quiet")
        board.push(move)
        # Depois da resposta do adversário, para não contar uma troca comum.
        if i % 2 == 1 and _material(board, player) <= start - 2:
            styles.add("sacrifice")
    if early and board.is_checkmate():
        styles.add("fast_mate")
    return frozenset(styles)


def find_unit(slug):
    return next((unit for unit in ALL_UNITS if unit.slug == slug), None)


def _unit_puzzles(unit):
    """Amostra espalhada por todo o tema, já na ordem das lições."""
    puzzles = Puzzle.objects.filter(
        is_active=True, difficulty__in=unit.difficulties
    ).order_by("rating", "id")
    if unit.categories:
        puzzles = puzzles.filter(category__in=unit.categories)
    ids = [
        pk
        for pk, fen, solution in puzzles.values_list("id", "fen", "solution")
        if (not unit.style or unit.style in styles_of(fen, tuple(solution)))
        and (not unit.phase or phase_of(fen) == unit.phase)
    ]
    wanted = LESSONS * PUZZLES_PER_LESSON
    if len(ids) <= wanted:
        return ids
    return [ids[i * len(ids) // wanted] for i in range(wanted)]


def lesson_puzzles(unit, lesson):
    if unit.kind != "puzzles":
        return []
    start = (lesson - 1) * PUZZLES_PER_LESSON
    ids = _unit_puzzles(unit)[start : start + PUZZLES_PER_LESSON]
    by_id = Puzzle.objects.in_bulk(ids)
    return [by_id[i] for i in ids]


def includes(puzzle, paid):
    """O problema faz parte de uma lição que este plano alcança?"""
    for unit in ALL_UNITS:
        if unit.kind != "puzzles":
            continue
        if unit.categories and puzzle.category not in unit.categories:
            continue
        lessons = LESSONS if paid else unit.free_lessons
        if lessons and puzzle.id in _unit_puzzles(unit)[: lessons * PUZZLES_PER_LESSON]:
            return True
    return False


def overview(user, paid, units=UNITS):
    done = Counter(TrailLesson.objects.filter(user=user).values_list("unit", flat=True))

    states = []
    open_so_far = True
    for unit in units:
        lessons_done = done[unit.slug]
        # A próxima lição, ou a última quando o tema acabou.
        available = paid or unit.lesson_is_free(min(lessons_done + 1, unit.lessons))
        states.append(
            {
                "id": unit.slug,
                "name": unit.name,
                "tip": unit.tip,
                "kind": unit.kind,
                "lessons": unit.lessons,
                "done": lessons_done,
                # Premium vem antes da sequência: é o que falta para abrir.
                "requires_premium": not available,
                "unlocked": open_so_far and available,
            }
        )
        # Só a trilha tem ordem: lendas e fases são independentes.
        if units is UNITS:
            open_so_far = open_so_far and lessons_done >= unit.lessons
    return states


def lesson_open(user, paid, unit, lesson):
    """Lições em ordem: as já feitas podem ser repetidas."""
    units = UNITS if unit in UNITS else (unit,)
    state = next(u for u in overview(user, paid, units) if u["id"] == unit.slug)
    if 1 <= lesson <= state["done"]:
        return paid or unit.lesson_is_free(lesson)
    return state["unlocked"] and lesson == state["done"] + 1 <= unit.lessons
