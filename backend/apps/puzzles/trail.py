"""
Trilha guiada e Lendas: lições de 5 problemas.

Na trilha, os temas táticos se abrem em sequência. Nas Lendas, cada jogador
famoso é um tema à parte, com problemas no estilo dele.

As lições saem do banco de problemas, sem tabela própria: cada tema usa uma
amostra fixa, do problema mais fácil ao mais difícil. O que se grava é só a
conclusão (TrailLesson). A trilha básica e a primeira lição de cada lenda são
grátis; o resto é Premium.
"""

from collections import Counter
from dataclasses import dataclass
from functools import lru_cache

import chess

from .models import Puzzle, TrailLesson

LESSONS = 5
PUZZLES_PER_LESSON = 5
LESSON_XP = 20


@dataclass(frozen=True)
class Unit:
    slug: str
    name: str
    tip: str
    category: str = ""
    difficulties: tuple = ("easy", "medium", "hard")
    free_lessons: int = 0
    # Nas Lendas, o tema sai do estilo do problema (ver `styles_of`).
    style: str = ""

    def lesson_is_free(self, lesson):
        return lesson <= self.free_lessons


UNITS = (
    Unit(
        "mate-1",
        "Mate em 1",
        "Procure o xeque que não deixa casa de fuga para o rei.",
        "mate_in_1",
        ("easy",),
        free_lessons=LESSONS,
    ),
    Unit(
        "garfo",
        "Garfo",
        "Uma peça sua ataca duas ao mesmo tempo. Só dá para salvar uma.",
        "fork",
        ("easy",),
        free_lessons=LESSONS,
    ),
    Unit(
        "cravada",
        "Cravada",
        "A peça cravada não pode sair sem expor outra mais valiosa atrás dela.",
        "pin",
        ("easy",),
        free_lessons=LESSONS,
    ),
    Unit(
        "espeto",
        "Espeto",
        "Ataque a peça mais valiosa: quando ela sair, você captura a de trás.",
        "skewer",
    ),
    Unit(
        "mate-2",
        "Mate em 2",
        "Comece pelos lances que obrigam uma única resposta.",
        "mate_in_2",
        ("easy",),
    ),
    Unit(
        "garfo-avancado",
        "Garfo avançado",
        "Às vezes é preciso preparar o garfo com uma troca ou um xeque.",
        "fork",
        ("medium",),
    ),
    Unit(
        "cravada-avancada",
        "Cravada avançada",
        "Peça cravada defende mal. Ataque o que ela parece proteger.",
        "pin",
        ("medium",),
    ),
    Unit(
        "combinacoes",
        "Combinações",
        "Agora sem saber o tema. Olhe xeques, capturas e ameaças, nessa ordem.",
        "tactic",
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
    return next((unit for unit in UNITS + LEGENDS if unit.slug == slug), None)


def _unit_puzzles(unit):
    """Amostra espalhada por todo o tema, já na ordem das lições."""
    puzzles = Puzzle.objects.filter(
        is_active=True, difficulty__in=unit.difficulties
    ).order_by("rating", "id")
    if unit.style:
        ids = [
            pk
            for pk, fen, solution in puzzles.values_list("id", "fen", "solution")
            if unit.style in styles_of(fen, tuple(solution))
        ]
    else:
        ids = list(puzzles.filter(category=unit.category).values_list("id", flat=True))
    wanted = LESSONS * PUZZLES_PER_LESSON
    if len(ids) <= wanted:
        return ids
    return [ids[i * len(ids) // wanted] for i in range(wanted)]


def lesson_puzzles(unit, lesson):
    start = (lesson - 1) * PUZZLES_PER_LESSON
    ids = _unit_puzzles(unit)[start : start + PUZZLES_PER_LESSON]
    by_id = Puzzle.objects.in_bulk(ids)
    return [by_id[i] for i in ids]


def includes(puzzle, paid):
    """O problema faz parte de uma lição que este plano alcança?"""
    for unit in UNITS + LEGENDS:
        if not unit.style and unit.category != puzzle.category:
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
        available = paid or unit.lesson_is_free(min(lessons_done + 1, LESSONS))
        states.append(
            {
                "id": unit.slug,
                "name": unit.name,
                "tip": unit.tip,
                "lessons": LESSONS,
                "done": lessons_done,
                # Premium vem antes da sequência: é o que falta para abrir.
                "requires_premium": not available,
                "unlocked": open_so_far and available,
            }
        )
        # As lendas não dependem umas das outras.
        if units is not LEGENDS:
            open_so_far = open_so_far and lessons_done >= LESSONS
    return states


def lesson_open(user, paid, unit, lesson):
    """Lições em ordem: as já feitas podem ser repetidas."""
    units = LEGENDS if unit in LEGENDS else UNITS
    state = next(u for u in overview(user, paid, units) if u["id"] == unit.slug)
    if 1 <= lesson <= state["done"]:
        return paid or unit.lesson_is_free(lesson)
    return state["unlocked"] and lesson == state["done"] + 1 <= LESSONS
