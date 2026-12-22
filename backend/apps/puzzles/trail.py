"""
Trilha guiada: temas táticos em sequência, cada um com lições de 5 problemas.

As lições saem do banco de problemas, sem tabela própria: cada tema usa uma
amostra fixa, do problema mais fácil ao mais difícil. O que se grava é só a
conclusão (TrailLesson). A trilha básica é grátis; os demais temas são Premium.
"""

from dataclasses import dataclass

from .models import Puzzle, TrailLesson

LESSONS = 5
PUZZLES_PER_LESSON = 5
LESSON_XP = 20


@dataclass(frozen=True)
class Unit:
    slug: str
    name: str
    tip: str
    category: str
    difficulties: tuple = ("easy", "medium", "hard")
    premium: bool = True


UNITS = (
    Unit(
        "mate-1",
        "Mate em 1",
        "Procure o xeque que não deixa casa de fuga para o rei.",
        "mate_in_1",
        ("easy",),
        premium=False,
    ),
    Unit(
        "garfo",
        "Garfo",
        "Uma peça sua ataca duas ao mesmo tempo. Só dá para salvar uma.",
        "fork",
        ("easy",),
        premium=False,
    ),
    Unit(
        "cravada",
        "Cravada",
        "A peça cravada não pode sair sem expor outra mais valiosa atrás dela.",
        "pin",
        ("easy",),
        premium=False,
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


def find_unit(slug):
    return next((unit for unit in UNITS if unit.slug == slug), None)


def _unit_puzzles(unit):
    """Amostra espalhada por todo o tema, já na ordem das lições."""
    ids = list(
        Puzzle.objects.filter(
            is_active=True,
            category=unit.category,
            difficulty__in=unit.difficulties,
        )
        .order_by("rating", "id")
        .values_list("id", flat=True)
    )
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
    """O problema faz parte de um tema que este plano alcança?"""
    return any(
        puzzle.id in _unit_puzzles(unit)
        for unit in UNITS
        if unit.category == puzzle.category and (paid or not unit.premium)
    )


def overview(user, paid):
    done = {}
    for slug, lesson in TrailLesson.objects.filter(user=user).values_list(
        "unit", "lesson"
    ):
        done.setdefault(slug, set()).add(lesson)

    units = []
    open_so_far = True
    for unit in UNITS:
        lessons_done = len(done.get(unit.slug, ()))
        units.append(
            {
                "id": unit.slug,
                "name": unit.name,
                "tip": unit.tip,
                "lessons": LESSONS,
                "done": lessons_done,
                # Premium vem antes da sequência: é o que falta para abrir.
                "requires_premium": unit.premium and not paid,
                "unlocked": open_so_far and (paid or not unit.premium),
            }
        )
        open_so_far = open_so_far and lessons_done >= LESSONS
    return units


def lesson_open(user, paid, unit, lesson):
    """Lições em ordem: as já feitas podem ser repetidas."""
    state = next(u for u in overview(user, paid) if u["id"] == unit.slug)
    return state["unlocked"] and 1 <= lesson <= min(state["done"] + 1, LESSONS)
