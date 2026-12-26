from datetime import date as date_type

from django.contrib.auth import get_user_model
from django.db import models
from django.utils import timezone

User = get_user_model()

# ⚠️ CARGA DE PROBLEMAS — PENDÊNCIA DE LANÇAMENTO ⚠️
#
# O banco tem apenas 7 problemas (migration 0002_seed_puzzles). A arquitetura
# abaixo funciona igual para 7 ou 700, mas com 7:
#   - o "Problema do dia" repete o ciclo A CADA 7 DIAS;
#   - o "Treino ilimitado", que é o benefício pago, se esgota numa sessão.
#
# TODO(lançamento): carregar um banco de problemas real antes de abrir ao
# público. Decisão de 2026-07-21 (Rafael): não entra nesta rodada, e NÃO
# gerar problemas sintéticos para inflar o número.

# Tentativas do Problema do dia antes de esgotar. Só vale para o diário —
# o Treino é ilimitado por problema (a diferenciação do plano pago é o
# volume de problemas, não a dificuldade de cada tentativa).
DAILY_PUZZLE_MAX_ATTEMPTS = 4


class Puzzle(models.Model):
    DIFFICULTY_EASY = "easy"
    DIFFICULTY_MEDIUM = "medium"
    DIFFICULTY_HARD = "hard"
    DIFFICULTY_CHOICES = [
        ("easy", "Fácil"),
        ("medium", "Médio"),
        ("hard", "Difícil"),
    ]

    CATEGORY_CHOICES = [
        ("mate_in_1", "Mate em 1"),
        ("mate_in_2", "Mate em 2"),
        ("fork", "Garfo"),
        ("pin", "Cravada"),
        ("skewer", "Espeto"),
        ("promotion", "Promoção"),
        ("tactic", "Tática"),
        ("endgame", "Final"),
    ]

    title = models.CharField(max_length=100)
    description = models.TextField(blank=True, default="")
    fen = models.CharField(max_length=200)
    solution = models.JSONField()  # list of UCI strings: ["e2e4", "e7e5", ...]
    difficulty = models.CharField(
        max_length=10, choices=DIFFICULTY_CHOICES, default=DIFFICULTY_MEDIUM
    )
    category = models.CharField(
        max_length=20, choices=CATEGORY_CHOICES, default="tactic"
    )
    rating = models.IntegerField(default=1200)
    is_active = models.BooleanField(default=True)
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        verbose_name = "Problema"
        verbose_name_plural = "Problemas"
        ordering = ["rating", "id"]

    def __str__(self):
        return f"[{self.difficulty}] {self.title}"


class DailyPuzzle(models.Model):
    """
    Problema do dia — o MESMO para todos os usuários, fixado por data.

    Existe como tabela (em vez de só calcular `dias_desde_a_época % total`) para
    ESTABILIDADE: escolhido o problema do dia, ele não muda mais, nem que um
    problema seja adicionado, desativado ou reordenado no meio do dia. Também
    deixa o histórico auditável e abre espaço para curadoria manual no admin
    (basta editar a linha do dia) sem tocar em código.

    on_delete=CASCADE de propósito: apagar um Puzzle apaga a marcação do dia, e
    a próxima requisição escolhe outro — auto-recuperável. PROTECT impediria
    apagar um problema ruim que já tivesse sido o do dia.
    """

    date = models.DateField(unique=True, verbose_name="Data")
    puzzle = models.ForeignKey(
        Puzzle, on_delete=models.CASCADE, related_name="daily_appearances"
    )
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        ordering = ["-date"]
        verbose_name = "Problema do dia"
        verbose_name_plural = "Problemas do dia"

    def __str__(self):
        return f"{self.date:%Y-%m-%d} — {self.puzzle.title}"


# Origem da contagem determinística. Mudar esta data desloca a rotação
# inteira — não mexer sem motivo.
DAILY_PUZZLE_EPOCH = date_type(2026, 1, 1)


def get_daily_puzzle(today=None):
    """Problema do dia (o mesmo para todos), criando a marcação na primeira
    requisição do dia. Retorna None se não houver problema ativo no banco.

    O índice é determinístico pela data sobre os problemas ativos ordenados
    por `id` — `id` é imutável, enquanto `rating` é editável e reordenaria a
    fila. Depois de gravado em DailyPuzzle, o cálculo não é refeito.

    NÃO usa a dificuldade adaptativa por rating: sendo o mesmo problema para
    todos, variar por Glicko-2 seria contraditório. A adaptação por rating
    continua valendo apenas no Treino.
    """
    today = today or timezone.localdate()

    existing = DailyPuzzle.objects.filter(date=today).select_related("puzzle").first()
    if existing:
        return existing.puzzle

    active_ids = list(
        Puzzle.objects.filter(is_active=True)
        .order_by("id")
        .values_list("id", flat=True)
    )
    if not active_ids:
        return None

    index = (today - DAILY_PUZZLE_EPOCH).days % len(active_ids)
    daily, _ = DailyPuzzle.objects.get_or_create(
        date=today, defaults={"puzzle_id": active_ids[index]}
    )
    return daily.puzzle


class TrailLesson(models.Model):
    """Lição da trilha concluída. Os temas e as lições ficam em `trail.py`."""

    user = models.ForeignKey(
        User, on_delete=models.CASCADE, related_name="trail_lessons"
    )
    unit = models.CharField(max_length=30)
    lesson = models.PositiveSmallIntegerField()
    completed_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        unique_together = ("user", "unit", "lesson")
        verbose_name = "Lição da trilha"
        verbose_name_plural = "Lições da trilha"

    def __str__(self):
        return f"{self.user.email} — {self.unit} {self.lesson}"


class UserPuzzleProgress(models.Model):
    user = models.ForeignKey(
        User, on_delete=models.CASCADE, related_name="puzzle_progress"
    )
    puzzle = models.ForeignKey(
        Puzzle, on_delete=models.CASCADE, related_name="user_progress"
    )
    # Progressão do TREINO: "já resolvi este problema alguma vez". Permanente
    # de propósito — é o que o mapa do Treino e o contador do `stats/` usam.
    # NÃO serve para o Problema do dia: ver `daily_solved_date` abaixo.
    solved = models.BooleanField(default=False)
    # Total acumulado de tentativas em todas as sessões — alimenta o `stats/`.
    attempts = models.IntegerField(default=0)
    # Primeira resolução, por QUALQUER fluxo (diário ou treino). Alimenta o
    # streak (`_current_streak`), que conta os dois. Não distingue origem, e
    # por isso não pode decidir o estado do diário.
    solved_at = models.DateTimeField(null=True, blank=True)
    # Momento em que o usuário gastou as tentativas do dia neste problema.
    # Carimbado SEMPRE pelo servidor (nunca pelo cliente) e comparado por data:
    # na virada do dia o esgotamento deixa de valer sozinho, sem job de limpeza.
    exhausted_at = models.DateTimeField(
        null=True, blank=True, verbose_name="Tentativas esgotadas em"
    )
    # Tentativas gastas no Problema do dia, com a data a que se referem. Sem
    # esses dois campos o contador viveria só na memória do app e fechar/abrir
    # zeraria as tentativas — o limite de 4 nunca seria atingido. `attempts`
    # acima não serve para isso: é acumulativo e sem data, então um problema
    # que reaparece num ciclo futuro já começaria com tentativas gastas.
    daily_attempts = models.PositiveSmallIntegerField(
        default=0, verbose_name="Tentativas de hoje"
    )
    daily_attempts_date = models.DateField(
        null=True, blank=True, verbose_name="Data das tentativas"
    )
    # Data em que este problema foi resolvido COMO PROBLEMA DO DIA. Escrito
    # exclusivamente pelo fluxo do diário (PuzzleProgressView, ramo is_daily).
    #
    # POR QUE UM CAMPO NOVO EM VEZ DE DERIVAR DE `solved_at`:
    #   1. `solved_at` não distingue a ORIGEM — é carimbado igual pelo Treino
    #      (views.py, mesmo bloco). Resolver o problema #4 no Treino hoje
    #      marcaria o diário de hoje como resolvido, que é exatamente o
    #      desacoplamento pedido (decisão de 2026-08-03: diário e treino são
    #      estados independentes, mesmo com o mesmo puzzle_id no mesmo dia).
    #   2. `solved_at` só é gravado na PRIMEIRA resolução (`if solved and not
    #      progress.solved`). Num problema que volta pelo ciclo de 7 dias,
    #      resolver de novo não atualizaria o carimbo — o diário nunca
    #      chegaria ao estado "resolvido hoje".
    #   3. Reaproveitar `daily_attempts_date` não serve: ele marca "interagiu
    #      com o diário hoje", inclusive em tentativa ERRADA. Combinado com
    #      solved_at daria falso positivo para quem erra no diário e depois
    #      acerta o mesmo problema no Treino, no mesmo dia.
    #
    # Nullable, sem backfill: linha antiga conta como não-resolvida-hoje, que é
    # justamente o que destrava quem está preso (decisão de 2026-08-03).
    daily_solved_date = models.DateField(
        null=True, blank=True, verbose_name="Diário resolvido em"
    )
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        unique_together = ("user", "puzzle")
        verbose_name = "Progresso de Problema"
        verbose_name_plural = "Progressos de Problema"

    def is_exhausted_today(self, today=None):
        """True se as tentativas deste problema se esgotaram HOJE."""
        if not self.exhausted_at:
            return False
        today = today or timezone.localdate()
        return timezone.localtime(self.exhausted_at).date() == today

    def is_solved_today(self, today=None):
        """True se este problema foi resolvido HOJE, pelo Problema do dia.

        Simétrico a `is_exhausted_today`: os dois são estado do DIÁRIO, valem
        por um dia e deixam de valer sozinhos na virada, sem job de limpeza.

        Não é o mesmo que `solved`, que é permanente e pertence à progressão
        do Treino. Era justamente essa confusão que travava o diário: com 7
        problemas, o ciclo repete a cada 7 dias, e todo problema que voltava
        já tinha `solved=True` de um ciclo anterior — o backend respondia
        `already_solved` todo dia, com um problema diferente a cada dia.
        """
        if not self.daily_solved_date:
            return False
        today = today or timezone.localdate()
        return self.daily_solved_date == today

    def attempts_used_today(self, today=None):
        """Tentativas já gastas hoje — zero se o carimbo é de outro dia."""
        today = today or timezone.localdate()
        return self.daily_attempts if self.daily_attempts_date == today else 0

    def __str__(self):
        status = "✓" if self.solved else "✗"
        return f"{status} {self.user.email} — {self.puzzle.title}"
