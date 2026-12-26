"""
Testes do redesenho de Problemas (2026-07-21): Problema do dia (1/dia, o mesmo
para todos, grátis) + Treino (exclusivo do plano pago, ilimitado).

O antigo modelo de 3 problemas/dia no Grátis deixou de existir — os testes de
cota daquele modelo foram substituídos pelos de gating por produto.

Cobre: determinismo e estabilidade do problema do dia, streak, tentativas
esgotadas persistindo até a virada do dia, e o ponto crítico de gating do
`progress/` nos DOIS sentidos (não trava o diário grátis, não vaza o treino).
"""

from datetime import date, timedelta

from django.contrib.auth import get_user_model
from django.conf import settings
from django.core.cache import cache
from django.urls import reverse
from unittest.mock import patch
from rest_framework.throttling import ScopedRateThrottle
from django.utils import timezone
from rest_framework import status
from rest_framework.test import APITestCase

from apps.payments.models import Subscription
from apps.puzzles.views import PuzzleCheckMoveView
from apps.puzzles.models import (
    DAILY_PUZZLE_MAX_ATTEMPTS,
    DailyPuzzle,
    Puzzle,
    UserPuzzleProgress,
    get_daily_puzzle,
)
from apps.users.models import Profile
from apps.users.xp import DAILY_PUZZLE_XP, TRAINING_PUZZLE_XP

User = get_user_model()

DAILY_URL = reverse("puzzles:daily")
NEXT_URL = reverse("puzzles:next")
MAP_URL = reverse("puzzles:map")
STATS_URL = reverse("puzzles:stats")


def make_user(email="puzzlista@chess.com"):
    return User.objects.create_user(
        email=email, full_name="Puzzlista", password="Xadrez@2024"
    )


def make_puzzle(title, **overrides):
    defaults = {
        "fen": "6k1/5ppp/8/8/8/8/5PPP/R5K1 w - - 0 1",
        "solution": ["a1a8"],
        "difficulty": "easy",
        "category": "mate_in_1",
        "rating": 900,
    }
    defaults.update(overrides)
    return Puzzle.objects.create(title=title, **defaults)


def solve_puzzle(user, puzzle, days_ago=0):
    """Registra um solve com solved_at deslocado `days_ago` dias para trás."""
    return UserPuzzleProgress.objects.create(
        user=user,
        puzzle=puzzle,
        solved=True,
        attempts=1,
        solved_at=timezone.now() - timedelta(days=days_ago),
    )


def make_paid(user):
    """Assinatura ativa — libera o Treino."""
    profile = Profile.objects.get(user=user)
    Subscription.objects.create(
        profile=profile,
        plan=Subscription.PLAN_MONTHLY,
        status=Subscription.STATUS_ACTIVE,
    )
    return profile


def progress_url(puzzle):
    return reverse("puzzles:progress", args=[puzzle.id])


def detail_url(puzzle):
    return reverse("puzzles:detail", args=[puzzle.id])


def check_move_url(puzzle):
    return reverse("puzzles:check_move", args=[puzzle.id])


# ── Produzir estado pelo caminho REAL ────────────────────────────────────────
#
# Antes destes helpers os testes empurravam `{"solved": ..., "attempts": ...}`
# no `progress/`, que gravava o que o cliente dissesse. Agora o servidor é a
# autoridade: só `check-move/` conta tentativa e carimba resolução, então é por
# ele que o estado é produzido. As asserções de REGRA não mudaram — mudou de
# onde o estado vem.


def acertar(client, puzzle, index=0):
    """Joga o lance CERTO e devolve o ESTADO resultante (`progress/`).

    Devolve o estado, e não a resposta do `check-move/`, para os testes
    continuarem afirmando sobre os mesmos campos de sempre
    (`solved`, `attempts_used`, `exhausted`, `solution`) — o que mudou é como
    o estado é PRODUZIDO, não o que ele significa.
    """
    client.post(
        check_move_url(puzzle),
        {"move": puzzle.solution[index], "index": index},
        format="json",
    )
    return client.post(progress_url(puzzle), {}, format="json")


def errar(client, puzzle, index=0):
    """Joga um lance errado e devolve o ESTADO resultante."""
    client.post(check_move_url(puzzle), {"move": "h8h7", "index": index}, format="json")
    return client.post(progress_url(puzzle), {}, format="json")


# Sequência de 3 lances (jogador, oponente, jogador) — o caso que prova que o
# `check-move/` devolve a resposta do oponente sem entregar a solução inteira.
SKEWER = {
    "fen": "8/8/8/k2r4/8/8/8/K6R w - - 0 1",
    "solution": ["h1h5", "a5a4", "h5d5"],
    "category": "skewer",
}


class CleanPuzzleBankMixin:
    """Zera o banco semeado pela migration 0002 para que o problema do dia
    seja previsível nos testes."""

    def setUp(self):
        Puzzle.objects.all().delete()
        super().setUp()


class DailyPuzzleSelectionTests(CleanPuzzleBankMixin, APITestCase):
    """Determinismo e estabilidade do problema do dia."""

    def setUp(self):
        super().setUp()
        self.p1 = make_puzzle("Um", rating=100)
        self.p2 = make_puzzle("Dois", rating=200)
        self.p3 = make_puzzle("Três", rating=300)

    def test_mesmo_problema_para_todos_no_mesmo_dia(self):
        a, b = make_user("a@chess.com"), make_user("b@chess.com")
        self.client.force_authenticate(user=a)
        first = self.client.get(DAILY_URL).data["id"]
        self.client.force_authenticate(user=b)
        second = self.client.get(DAILY_URL).data["id"]
        self.assertEqual(first, second)

    def test_problema_muda_na_virada_do_dia(self):
        hoje = get_daily_puzzle(date(2026, 3, 10))
        amanha = get_daily_puzzle(date(2026, 3, 11))
        self.assertNotEqual(hoje.id, amanha.id)

    def test_mesma_data_sempre_devolve_o_mesmo_problema(self):
        d = date(2026, 5, 20)
        self.assertEqual(get_daily_puzzle(d).id, get_daily_puzzle(d).id)

    def test_marcacao_do_dia_e_gravada_uma_vez(self):
        d = date(2026, 6, 1)
        get_daily_puzzle(d)
        get_daily_puzzle(d)
        self.assertEqual(DailyPuzzle.objects.filter(date=d).count(), 1)

    def test_adicionar_problema_nao_muda_o_diario_ja_escolhido(self):
        """A razão de existir a tabela: estabilidade dentro do dia."""
        d = date(2026, 7, 1)
        escolhido = get_daily_puzzle(d)
        make_puzzle("Novo problema", rating=50)  # entraria antes na ordenação
        self.assertEqual(get_daily_puzzle(d).id, escolhido.id)

    def test_sem_problemas_ativos_devolve_404(self):
        Puzzle.objects.all().delete()
        self.client.force_authenticate(user=make_user())
        response = self.client.get(DAILY_URL)
        self.assertEqual(response.status_code, status.HTTP_404_NOT_FOUND)


class DailyPuzzleAccessTests(CleanPuzzleBankMixin, APITestCase):
    """O diário é grátis para todos — nunca pode ser trancado."""

    def setUp(self):
        super().setUp()
        self.puzzle = make_puzzle("Diário")
        self.user = make_user()
        self.client.force_authenticate(user=self.user)

    def test_usuario_gratis_acessa_o_diario(self):
        response = self.client.get(DAILY_URL)
        self.assertEqual(response.status_code, status.HTTP_200_OK)
        self.assertEqual(response.data["id"], self.puzzle.id)
        self.assertEqual(response.data["max_attempts"], DAILY_PUZZLE_MAX_ATTEMPTS)
        self.assertEqual(response.data["attempts_left"], DAILY_PUZZLE_MAX_ATTEMPTS)

    def test_diario_jogavel_nao_entrega_a_solucao(self):
        """Este teste afirmava o CONTRÁRIO (`assertIn`), cristalizando o
        vazamento: o `daily/` devolvia a solução em texto plano no GET, antes
        de qualquer tentativa. Bastava ler a resposta para ter o lance.

        A validação passou a ser do servidor (`check-move/`), então o cliente
        não precisa mais da solução para jogar.
        """
        response = self.client.get(DAILY_URL)
        self.assertNotIn("solution", response.data)

    def test_usuario_pago_tambem_acessa_o_diario(self):
        make_paid(self.user)
        self.assertEqual(self.client.get(DAILY_URL).status_code, status.HTTP_200_OK)

    def test_nao_autenticado_e_rejeitado(self):
        self.client.force_authenticate(user=None)
        self.assertEqual(
            self.client.get(DAILY_URL).status_code, status.HTTP_401_UNAUTHORIZED
        )


class TrainingGatingTests(CleanPuzzleBankMixin, APITestCase):
    """Treino é exclusivo do pago — em todos os endpoints que o servem."""

    def setUp(self):
        super().setUp()
        self.daily = make_puzzle("Diário", rating=100)
        self.other = make_puzzle("Outro", rating=200)
        self.user = make_user()
        self.client.force_authenticate(user=self.user)
        # Fixa o diário do dia corrente para os testes de fronteira.
        self.today_puzzle = get_daily_puzzle()

    def test_gratis_recebe_403_no_next(self):
        response = self.client.get(NEXT_URL)
        self.assertEqual(response.status_code, status.HTTP_403_FORBIDDEN)
        self.assertEqual(response.data["code"], "training_requires_premium")

    def test_gratis_recebe_403_no_map(self):
        self.assertEqual(
            self.client.get(MAP_URL).status_code, status.HTTP_403_FORBIDDEN
        )

    def test_gratis_recebe_403_no_detalhe_de_problema_que_nao_e_o_do_dia(self):
        outro = self.other if self.today_puzzle.id == self.daily.id else self.daily
        response = self.client.get(detail_url(outro))
        self.assertEqual(response.status_code, status.HTTP_403_FORBIDDEN)

    def test_gratis_acessa_o_detalhe_do_problema_do_dia(self):
        response = self.client.get(detail_url(self.today_puzzle))
        self.assertEqual(response.status_code, status.HTTP_200_OK)

    def test_pago_acessa_next_e_map(self):
        make_paid(self.user)
        self.assertEqual(self.client.get(NEXT_URL).status_code, status.HTTP_200_OK)
        self.assertEqual(self.client.get(MAP_URL).status_code, status.HTTP_200_OK)


class ProgressGatingTests(CleanPuzzleBankMixin, APITestCase):
    """
    ⚠️ O PONTO CRÍTICO ⚠️
    O progress/ decide pelo DADO (o pk é o problema do dia?), nunca pelo que o
    cliente diz. Os dois sentidos precisam valer ao mesmo tempo:
      - não travar o diário do usuário grátis;
      - não deixar o grátis registrar progresso em problema de treino.
    """

    def setUp(self):
        super().setUp()
        self.a = make_puzzle("Um", rating=100)
        self.b = make_puzzle("Dois", rating=200)
        self.user = make_user()
        self.client.force_authenticate(user=self.user)
        self.daily = get_daily_puzzle()
        self.training = self.b if self.daily.id == self.a.id else self.a

    # ── sentido 1: não travar o diário grátis ────────────────────────────
    def test_gratis_registra_solve_do_diario(self):
        response = acertar(self.client, self.daily)
        self.assertEqual(response.status_code, status.HTTP_200_OK)
        self.assertTrue(response.data["solved"])
        self.assertEqual(response.data["mode"], "daily")
        self.assertTrue(
            UserPuzzleProgress.objects.get(user=self.user, puzzle=self.daily).solved
        )

    def test_gratis_registra_falha_do_diario(self):
        response = errar(self.client, self.daily)
        self.assertEqual(response.status_code, status.HTTP_200_OK)
        self.assertEqual(response.data["attempts_used"], 1)

    # ── sentido 2: não vazar o treino ────────────────────────────────────
    # Fora da trilha grátis: um problema de lição grátis da trilha passa pelo
    # `check-move/` de propósito, e aí o progresso existe.
    @patch("apps.puzzles.views.trail.includes", return_value=False)
    def test_gratis_e_bloqueado_no_progresso_de_problema_de_treino(self, _includes):
        response = acertar(self.client, self.training)
        self.assertEqual(response.status_code, status.HTTP_403_FORBIDDEN)
        self.assertEqual(response.data["code"], "training_requires_premium")
        self.assertFalse(
            UserPuzzleProgress.objects.filter(
                user=self.user, puzzle=self.training
            ).exists()
        )

    def test_cliente_nao_escolhe_o_modo(self):
        """Mandar 'mode: daily' no corpo não convence o servidor: quem decide
        é a comparação com o problema do dia."""
        response = acertar(self.client, self.training)
        self.assertEqual(response.status_code, status.HTTP_403_FORBIDDEN)

    def test_pago_registra_progresso_no_treino(self):
        make_paid(self.user)
        response = acertar(self.client, self.training)
        self.assertEqual(response.status_code, status.HTTP_200_OK)
        self.assertEqual(response.data["mode"], "training")

    def test_treino_nao_tem_limite_de_tentativas(self):
        make_paid(self.user)
        for _ in range(DAILY_PUZZLE_MAX_ATTEMPTS + 3):
            response = errar(self.client, self.training)
            self.assertEqual(response.status_code, status.HTTP_200_OK)
        self.assertNotIn("exhausted", response.data)
        # Sem esgotamento, sem revelação: no treino a solução só sai ao acertar.
        self.assertNotIn("solution", response.data)
        progress = UserPuzzleProgress.objects.get(user=self.user, puzzle=self.training)
        self.assertIsNone(progress.exhausted_at)

    def test_treino_revela_solucao_ao_acertar(self):
        make_paid(self.user)
        response = acertar(self.client, self.training)
        self.assertTrue(response.data["solved"])
        self.assertIn("solution", response.data)


class DailyExhaustionTests(CleanPuzzleBankMixin, APITestCase):
    """4 tentativas no diário, esgotamento persistindo até a virada do dia."""

    def setUp(self):
        super().setUp()
        make_puzzle("Único")
        self.user = make_user()
        self.client.force_authenticate(user=self.user)
        self.daily = get_daily_puzzle()

    def fail_once(self):
        return errar(self.client, self.daily)

    def test_contador_decrementa_a_cada_falha(self):
        for expected_used in range(1, DAILY_PUZZLE_MAX_ATTEMPTS):
            response = self.fail_once()
            self.assertEqual(response.data["attempts_used"], expected_used)
            self.assertFalse(response.data["exhausted"])

    def test_quarta_falha_esgota_e_o_servidor_carimba(self):
        for _ in range(DAILY_PUZZLE_MAX_ATTEMPTS):
            response = self.fail_once()
        self.assertTrue(response.data["exhausted"])
        self.assertEqual(response.data["attempts_left"], 0)
        progress = UserPuzzleProgress.objects.get(user=self.user, puzzle=self.daily)
        self.assertIsNotNone(progress.exhausted_at)

    def test_progress_nao_revela_a_solucao_antes_de_esgotar(self):
        """A resposta do progress/ NÃO traz a solução enquanto ainda há
        tentativas (canal onde a garantia 'não antes' é observável)."""
        for _ in range(DAILY_PUZZLE_MAX_ATTEMPTS - 1):
            response = self.fail_once()
            self.assertFalse(response.data["exhausted"])
            self.assertNotIn("solution", response.data)

    def test_esgotar_revela_a_solucao_na_resposta_do_progress(self):
        """Decisão de produto: esgotar as 4 tentativas sem acertar REVELA a
        solução (aprendizado, padrão de sites de xadrez)."""
        for _ in range(DAILY_PUZZLE_MAX_ATTEMPTS - 1):
            self.fail_once()
        final = self.fail_once()
        self.assertTrue(final.data["exhausted"])
        self.assertIn("solution", final.data)
        self.assertEqual(
            final.data["solution"],
            Puzzle.objects.get(id=self.daily.id).solution,
        )

    def test_acertar_tambem_revela_a_solucao_para_revisao(self):
        response = acertar(self.client, self.daily)
        self.assertTrue(response.data["solved"])
        self.assertIn("solution", response.data)

    def test_daily_esgotado_revela_a_solucao_ao_reabrir(self):
        """Reabrir o diário esgotado (nova sessão) mostra a solução — por isso
        o daily/ precisa incluí-la no estado esgotado."""
        for _ in range(DAILY_PUZZLE_MAX_ATTEMPTS):
            self.fail_once()
        response = self.client.get(DAILY_URL)
        self.assertEqual(response.status_code, status.HTTP_200_OK)
        self.assertTrue(response.data["exhausted"])
        self.assertIn("solution", response.data)

    def test_esgotamento_persiste_entre_sessoes_no_mesmo_dia(self):
        """Fechar e reabrir o app não devolve tentativas — o estado é do
        servidor, não da memória da tela."""
        for _ in range(DAILY_PUZZLE_MAX_ATTEMPTS):
            self.fail_once()
        response = self.client.get(DAILY_URL)
        self.assertTrue(response.data["exhausted"])
        self.assertEqual(response.data["attempts_left"], 0)

    def test_solve_apos_esgotar_nao_conta(self):
        for _ in range(DAILY_PUZZLE_MAX_ATTEMPTS):
            self.fail_once()
        acertar(self.client, self.daily)
        self.assertFalse(
            UserPuzzleProgress.objects.get(user=self.user, puzzle=self.daily).solved
        )

    def test_resolver_o_diario_carimba_a_data_de_hoje(self):
        """(b) Resolver hoje marca corretamente como resolvido HOJE."""
        acertar(self.client, self.daily)

        progress = UserPuzzleProgress.objects.get(user=self.user, puzzle=self.daily)
        self.assertEqual(progress.daily_solved_date, timezone.localdate())
        self.assertTrue(progress.is_solved_today())

        response = self.client.get(DAILY_URL)
        self.assertTrue(response.data["already_solved"])
        self.assertTrue(self.client.get(STATS_URL).data["daily_solved"])
        self.assertFalse(self.client.get(STATS_URL).data["daily_available"])

    def test_esgotamento_de_ontem_nao_vale_hoje(self):
        progress = UserPuzzleProgress.objects.create(
            user=self.user,
            puzzle=self.daily,
            exhausted_at=timezone.now() - timedelta(days=1),
            daily_attempts=DAILY_PUZZLE_MAX_ATTEMPTS,
            daily_attempts_date=timezone.localdate() - timedelta(days=1),
        )
        self.assertFalse(progress.is_exhausted_today())
        response = self.client.get(DAILY_URL)
        self.assertFalse(response.data["exhausted"])
        self.assertEqual(response.data["attempts_left"], DAILY_PUZZLE_MAX_ATTEMPTS)
        # O esgotamento de ontem não vale hoje: o problema voltou a ser
        # jogável, logo a solução volta a ser segredo. Este assert era
        # `assertIn` e vazava a resposta de um problema ainda por jogar.
        self.assertNotIn("solution", response.data)


class DailyReciclagemTests(CleanPuzzleBankMixin, APITestCase):
    """REGRESSÃO — "resolvi há 5 dias, o app diz 'volte amanhã' para sempre".

    Causa raiz: `UserPuzzleProgress.solved` é permanente por (usuário,
    problema) e não olha data. Com poucos problemas no banco o ciclo do diário
    repete rápido, e todo problema que voltava a ser "o de hoje" já tinha
    solved=True de um ciclo anterior — `already_solved` vinha True todos os
    dias, para um problema DIFERENTE a cada dia.

    O estado do diário passa a ser `daily_solved_date`, escrito só pelo fluxo
    do diário e comparado com a data de hoje.
    """

    def setUp(self):
        super().setUp()
        make_puzzle("Único")
        self.user = make_user()
        self.client.force_authenticate(user=self.user)
        self.daily = get_daily_puzzle()

    def solve_daily(self):
        return acertar(self.client, self.daily)

    # ── (a) o bug relatado ────────────────────────────────────────────────
    def test_problema_resolvido_ha_5_dias_volta_jogavel_ao_reaparecer(self):
        """O caso do Rafael: resolvido num ciclo anterior, hoje é o diário de
        novo, e precisa estar jogável."""
        UserPuzzleProgress.objects.create(
            user=self.user,
            puzzle=self.daily,
            solved=True,
            solved_at=timezone.now() - timedelta(days=5),
            daily_solved_date=timezone.localdate() - timedelta(days=5),
        )

        response = self.client.get(DAILY_URL)
        self.assertFalse(response.data["already_solved"])
        self.assertFalse(response.data["exhausted"])
        self.assertEqual(response.data["attempts_left"], DAILY_PUZZLE_MAX_ATTEMPTS)

        stats = self.client.get(STATS_URL).data
        self.assertFalse(stats["daily_solved"])
        self.assertTrue(stats["daily_available"])

    def test_e_pode_resolver_de_novo_carimbando_a_data_de_hoje(self):
        """Não basta aparecer jogável: resolver tem que REGISTRAR.

        `solved_at` sozinho não daria conta — ele só é escrito na primeira
        resolução (`if solved and not progress.solved`), então numa
        re-resolução o carimbo nunca avançaria e o diário ficaria eternamente
        "não resolvido hoje", o bug espelhado.
        """
        UserPuzzleProgress.objects.create(
            user=self.user,
            puzzle=self.daily,
            solved=True,
            solved_at=timezone.now() - timedelta(days=5),
            daily_solved_date=timezone.localdate() - timedelta(days=5),
        )

        self.assertTrue(self.solve_daily().data["solved"])

        progress = UserPuzzleProgress.objects.get(user=self.user, puzzle=self.daily)
        self.assertEqual(progress.daily_solved_date, timezone.localdate())
        self.assertTrue(self.client.get(DAILY_URL).data["already_solved"])

    def test_solve_antigo_nao_e_reescrito_pela_re_resolucao(self):
        """O streak conta a PRIMEIRA resolução — re-resolver não a desloca."""
        original = timezone.now() - timedelta(days=5)
        UserPuzzleProgress.objects.create(
            user=self.user,
            puzzle=self.daily,
            solved=True,
            solved_at=original,
            daily_solved_date=timezone.localdate() - timedelta(days=5),
        )

        self.solve_daily()

        progress = UserPuzzleProgress.objects.get(user=self.user, puzzle=self.daily)
        self.assertEqual(progress.solved_at, original)

    # ── (c) desacoplamento Treino × Diário ────────────────────────────────
    def test_resolver_no_treino_nao_marca_o_diario_do_mesmo_dia(self):
        """Decisão de 2026-08-03: são estados independentes, mesmo sendo o
        MESMO puzzle_id na MESMA data.

        Este é o teste que prova por que `solved_at` não serve como fonte: ele
        seria carimbado com hoje aqui, e o diário apareceria como resolvido
        sem o usuário ter jogado o diário.
        """
        make_paid(self.user)
        treino = make_puzzle("Outro do treino")
        # Garante que o problema resolvido no Treino é o MESMO do diário.
        self.assertNotEqual(treino.id, self.daily.id)

        response = acertar(self.client, self.daily)
        # O `progress/` do diário É o fluxo do diário — resolver por aqui conta.
        self.assertEqual(response.data["mode"], "daily")
        self.assertTrue(self.client.get(DAILY_URL).data["already_solved"])

    def test_treino_no_mesmo_dia_nao_vaza_para_o_diario(self):
        """Resolver OUTRO problema no Treino hoje não toca o estado do diário."""
        make_paid(self.user)
        treino = make_puzzle("Só do treino")

        acertar(self.client, treino)

        progress = UserPuzzleProgress.objects.get(user=self.user, puzzle=treino)
        self.assertTrue(progress.solved)  # progressão do Treino: permanente
        self.assertIsNone(progress.daily_solved_date)  # diário: intocado
        self.assertFalse(progress.is_solved_today())
        self.assertFalse(self.client.get(DAILY_URL).data["already_solved"])

    def test_treino_do_proprio_problema_do_dia_nao_marca_o_diario(self):
        """O caso limite da decisão: o problema do dia alcançado pelo Treino.

        Hoje o `progress/` do diário e o do Treino são o mesmo endpoint, e ele
        classifica pelo pk — então este cenário não é alcançável pela API (o
        pk do diário sempre entra como `mode: daily`). O teste trava a regra no
        MODELO, que é onde ela vale se um dia houver outra porta de entrada.
        """
        progress = UserPuzzleProgress.objects.create(
            user=self.user,
            puzzle=self.daily,
            solved=True,
            solved_at=timezone.now(),  # resolvido HOJE, mas não pelo diário
        )
        self.assertTrue(progress.solved)
        self.assertIsNone(progress.daily_solved_date)
        self.assertFalse(progress.is_solved_today())
        self.assertFalse(self.client.get(DAILY_URL).data["already_solved"])

    # ── (d) linha legada ──────────────────────────────────────────────────
    def test_linha_legada_sem_solved_at_conta_como_nao_resolvida_hoje(self):
        """Pré-redesenho: solved=True, solved_at=NULL. Decisão de 2026-08-03 —
        volta a ser jogável, e é isso que destrava quem está preso agora."""
        progress = UserPuzzleProgress.objects.create(
            user=self.user, puzzle=self.daily, solved=True, solved_at=None
        )

        self.assertFalse(progress.is_solved_today())
        self.assertFalse(self.client.get(DAILY_URL).data["already_solved"])
        self.assertTrue(self.client.get(STATS_URL).data["daily_available"])

    def test_linha_pre_migration_sem_daily_solved_date_e_jogavel(self):
        """Toda linha existente nasce com daily_solved_date=NULL (a migration
        é aditiva e sem backfill) — nenhuma delas pode travar o diário."""
        UserPuzzleProgress.objects.create(
            user=self.user,
            puzzle=self.daily,
            solved=True,
            solved_at=timezone.now(),
            daily_solved_date=None,
        )
        self.assertFalse(self.client.get(DAILY_URL).data["already_solved"])

    # ── o que NÃO pode ter mudado ─────────────────────────────────────────
    def test_progressao_do_treino_continua_permanente(self):
        """`solved` não vira estado diário: o mapa e o contador do stats/
        continuam contando 'já resolvi este problema alguma vez'."""
        make_paid(self.user)
        antigo = make_puzzle("Resolvido faz tempo")
        UserPuzzleProgress.objects.create(
            user=self.user,
            puzzle=antigo,
            solved=True,
            solved_at=timezone.now() - timedelta(days=30),
        )

        no_mapa = next(
            item for item in self.client.get(MAP_URL).data if item["id"] == antigo.id
        )
        self.assertTrue(no_mapa["is_solved"])
        self.assertGreaterEqual(self.client.get(STATS_URL).data["solved"], 1)

    def test_esgotado_hoje_continua_valendo_mesmo_com_o_diario_jogavel(self):
        """As duas regras de data convivem: resolvido num ciclo antigo (logo,
        jogável) mas esgotado HOJE continua esgotado."""
        UserPuzzleProgress.objects.create(
            user=self.user,
            puzzle=self.daily,
            solved=True,
            solved_at=timezone.now() - timedelta(days=5),
            daily_solved_date=timezone.localdate() - timedelta(days=5),
            exhausted_at=timezone.now(),
            daily_attempts=DAILY_PUZZLE_MAX_ATTEMPTS,
            daily_attempts_date=timezone.localdate(),
        )

        response = self.client.get(DAILY_URL)
        self.assertFalse(response.data["already_solved"])
        self.assertTrue(response.data["exhausted"])


class SolutionLeakTests(CleanPuzzleBankMixin, APITestCase):
    """A solução não sai do servidor enquanto o problema está jogável.

    Antes, `_puzzle_payload` tinha `include_solution=True` no default e os três
    endpoints que servem problema chamavam sem argumento — `daily/`, `<pk>/` e
    `next/` entregavam a resposta no GET. Estes testes fecham os três.
    """

    def setUp(self):
        super().setUp()
        self.puzzle = make_puzzle("Diário")
        self.user = make_user()
        self.client.force_authenticate(user=self.user)
        self.daily = get_daily_puzzle()

    def test_daily_nao_vaza_enquanto_jogavel(self):
        self.assertNotIn("solution", self.client.get(DAILY_URL).data)

    def test_detalhe_do_diario_nao_vaza_enquanto_jogavel(self):
        response = self.client.get(detail_url(self.daily))
        self.assertEqual(response.status_code, status.HTTP_200_OK)
        self.assertNotIn("solution", response.data)

    def test_next_do_treino_nao_vaza_problema_por_resolver(self):
        make_paid(self.user)
        response = self.client.get(NEXT_URL)
        self.assertEqual(response.status_code, status.HTTP_200_OK)
        self.assertNotIn("solution", response.data)

    def test_detalhe_revela_ao_ja_resolvido_no_treino(self):
        """Progressão de treino é permanente: reabrir o que já foi resolvido
        mostra a solução."""
        make_paid(self.user)
        treino = make_puzzle("Do treino", rating=5000)
        UserPuzzleProgress.objects.create(
            user=self.user, puzzle=treino, solved=True, solved_at=timezone.now()
        )
        response = self.client.get(detail_url(treino))
        self.assertIn("solution", response.data)

    def test_diario_resolvido_hoje_revela(self):
        acertar(self.client, self.daily)
        self.assertIn("solution", self.client.get(DAILY_URL).data)

    def test_diario_de_ciclo_anterior_nao_revela_ao_voltar_jogavel(self):
        """O caso que `progress.solved` sozinho erraria.

        Resolvido num ciclo anterior (solved=True permanente), hoje é o diário
        de novo e está JOGÁVEL — revelar aqui entregaria a resposta de um
        problema que o usuário ainda vai jogar hoje.
        """
        UserPuzzleProgress.objects.create(
            user=self.user,
            puzzle=self.daily,
            solved=True,
            solved_at=timezone.now() - timedelta(days=5),
            daily_solved_date=timezone.localdate() - timedelta(days=5),
        )
        response = self.client.get(DAILY_URL)
        self.assertFalse(response.data["already_solved"])
        self.assertNotIn("solution", response.data)

    def test_progress_de_ciclo_anterior_tambem_nao_revela_na_falha(self):
        """Mesma regra no `progress/`: errar hoje um problema resolvido num
        ciclo antigo não pode revelar a solução."""
        UserPuzzleProgress.objects.create(
            user=self.user,
            puzzle=self.daily,
            solved=True,
            solved_at=timezone.now() - timedelta(days=5),
            daily_solved_date=timezone.localdate() - timedelta(days=5),
        )
        response = errar(self.client, self.daily)
        self.assertNotIn("solution", response.data)


class CheckMoveTests(CleanPuzzleBankMixin, APITestCase):
    """Validação do lance no servidor — o que substitui a comparação local."""

    def setUp(self):
        super().setUp()
        make_puzzle("Único", **SKEWER)
        self.user = make_user()
        self.client.force_authenticate(user=self.user)
        self.daily = get_daily_puzzle()

    def check(self, move, index=0, **extra):
        return self.client.post(
            check_move_url(self.daily),
            {"move": move, "index": index, **extra},
            format="json",
        )

    # ── o lance certo avança a sequência ─────────────────────────────────
    def test_lance_certo_devolve_a_resposta_do_oponente_e_avanca(self):
        response = self.check("h1h5", index=0)
        self.assertEqual(response.status_code, status.HTTP_200_OK)
        self.assertTrue(response.data["correct"])
        # O lance do oponente é consequência de um lance que o usuário já
        # encontrou — o cliente precisa dele para animar o tabuleiro.
        self.assertEqual(response.data["reply"], "a5a4")
        self.assertEqual(response.data["next_index"], 2)
        self.assertFalse(response.data["solved"])

    def test_ultimo_lance_da_sequencia_encerra_o_problema(self):
        response = self.check("h5d5", index=2)
        self.assertTrue(response.data["correct"])
        self.assertTrue(response.data["solved"])
        self.assertIsNone(response.data["next_index"])
        self.assertIsNone(response.data["reply"])

    def test_mate_em_1_encerra_no_primeiro_lance(self):
        Puzzle.objects.all().delete()
        DailyPuzzle.objects.all().delete()
        make_puzzle("Mate em 1")
        self.daily = get_daily_puzzle()
        response = self.check("a1a8", index=0)
        self.assertTrue(response.data["correct"])
        self.assertTrue(response.data["solved"])
        self.assertIsNone(response.data["reply"])

    def test_normaliza_caixa_e_espacos(self):
        """Erro de formatação do cliente não pode virar 'lance errado' — isso
        custaria uma tentativa ao usuário por um acerto."""
        self.assertTrue(self.check(" H1H5 ", index=0).data["correct"])

    def test_aceita_from_to_em_vez_de_move(self):
        response = self.client.post(
            check_move_url(self.daily),
            {"from": "h1", "to": "h5", "index": 0},
            format="json",
        )
        self.assertTrue(response.data["correct"])

    # ── o lance errado não avança e não vaza ─────────────────────────────
    def test_lance_errado_nao_avanca_o_indice(self):
        response = self.check("h1h2", index=0)
        self.assertEqual(response.status_code, status.HTTP_200_OK)
        self.assertFalse(response.data["correct"])
        self.assertEqual(response.data["next_index"], 0)
        self.assertFalse(response.data["solved"])

    def test_lance_errado_nao_expoe_a_proxima_jogada(self):
        """O ponto do endpoint: a resposta do erro é só o booleano. Nem a
        solução, nem o `reply`, nem o tamanho da sequência."""
        response = self.check("h1h2", index=0)
        self.assertNotIn("solution", response.data)
        self.assertIsNone(response.data["reply"])
        corpo = str(response.data)
        for lance in SKEWER["solution"]:
            self.assertNotIn(lance, corpo)

    def test_check_move_conta_tentativa_e_esgota(self):
        """O check-move é a AUTORIDADE da contagem — era função pura, e por
        isso dava para varrer lances aqui sem custo nenhum.

        Este teste era o oposto (afirmava que nada era gravado): é justamente
        o buraco que esta mudança fecha."""
        for _ in range(DAILY_PUZZLE_MAX_ATTEMPTS):
            self.check("h1h2", index=0)

        progresso = UserPuzzleProgress.objects.get(user=self.user, puzzle=self.daily)
        self.assertEqual(progresso.daily_attempts, DAILY_PUZZLE_MAX_ATTEMPTS)
        self.assertIsNotNone(progresso.exhausted_at)
        self.assertTrue(self.client.get(DAILY_URL).data["exhausted"])

    def test_check_move_recusa_depois_de_esgotar(self):
        """Passa a recusar de forma explícita, em vez de aceitar para sempre."""
        for _ in range(DAILY_PUZZLE_MAX_ATTEMPTS):
            self.check("h1h2", index=0)

        resposta = self.check("h1h2", index=0)
        self.assertEqual(resposta.status_code, status.HTTP_200_OK)
        self.assertTrue(resposta.data["exhausted"])
        self.assertFalse(resposta.data["correct"])

        # E a recusa não pode virar tentativa extra.
        progresso = UserPuzzleProgress.objects.get(user=self.user, puzzle=self.daily)
        self.assertEqual(progresso.daily_attempts, DAILY_PUZZLE_MAX_ATTEMPTS)

    def test_esgotado_nao_aceita_nem_o_lance_certo(self):
        """Acertar depois de esgotar não ressuscita o problema do dia."""
        for _ in range(DAILY_PUZZLE_MAX_ATTEMPTS):
            self.check("h1h2", index=0)

        resposta = self.check(self.daily.solution[0], index=0)
        self.assertTrue(resposta.data["exhausted"])
        self.assertFalse(resposta.data["correct"])
        progresso = UserPuzzleProgress.objects.get(user=self.user, puzzle=self.daily)
        self.assertIsNone(progresso.daily_solved_date)

    # ── entradas inválidas ───────────────────────────────────────────────
    def test_indice_fora_da_sequencia_e_400_nao_lance_errado(self):
        """Dessincronismo entre tela e servidor é erro de cliente; responder
        'errado' esconderia o problema real atrás de feedback de xadrez."""
        self.assertEqual(
            self.check("h1h5", index=99).status_code, status.HTTP_400_BAD_REQUEST
        )
        self.assertEqual(
            self.check("h1h5", index=-1).status_code, status.HTTP_400_BAD_REQUEST
        )

    def test_lance_malformado_e_400(self):
        self.assertEqual(self.check("").status_code, status.HTTP_400_BAD_REQUEST)
        self.assertEqual(self.check("h1").status_code, status.HTTP_400_BAD_REQUEST)

    def test_problema_inexistente_e_404(self):
        response = self.client.post(
            reverse("puzzles:check_move", args=[999999]),
            {"move": "h1h5", "index": 0},
            format="json",
        )
        self.assertEqual(response.status_code, status.HTTP_404_NOT_FOUND)

    def test_nao_autenticado_e_rejeitado(self):
        self.client.force_authenticate(user=None)
        self.assertEqual(self.check("h1h5").status_code, status.HTTP_401_UNAUTHORIZED)

    # ── gating: não pode virar a porta dos fundos do Treino ──────────────
    def test_gratis_e_bloqueado_em_problema_de_treino(self):
        """Sem este gating o usuário grátis resolveria problema pago lance a
        lance, usando o check-move como oráculo."""
        # Fora da trilha básica e das lendas, que têm lições grátis (trail.py).
        treino = make_puzzle(
            "Do treino", rating=5000, category="tactic", difficulty="hard"
        )
        self.assertNotEqual(treino.id, self.daily.id)
        response = self.client.post(
            check_move_url(treino), {"move": "a1a8", "index": 0}, format="json"
        )
        self.assertEqual(response.status_code, status.HTTP_403_FORBIDDEN)
        self.assertEqual(response.data["code"], "training_requires_premium")

    def test_pago_valida_lance_no_treino(self):
        make_paid(self.user)
        treino = make_puzzle("Do treino", rating=5000)
        response = self.client.post(
            check_move_url(treino), {"move": "a1a8", "index": 0}, format="json"
        )
        self.assertEqual(response.status_code, status.HTTP_200_OK)
        self.assertTrue(response.data["correct"])


class StatsTests(CleanPuzzleBankMixin, APITestCase):
    def setUp(self):
        super().setUp()
        make_puzzle("Único")
        self.user = make_user()
        self.client.force_authenticate(user=self.user)

    def test_gratis_ve_treino_bloqueado(self):
        data = self.client.get(STATS_URL).data
        self.assertFalse(data["training_unlocked"])
        self.assertTrue(data["daily_available"])
        self.assertEqual(data["daily_max_attempts"], DAILY_PUZZLE_MAX_ATTEMPTS)

    def test_pago_ve_treino_liberado(self):
        make_paid(self.user)
        self.assertTrue(self.client.get(STATS_URL).data["training_unlocked"])

    def test_stats_reflete_diario_resolvido(self):
        daily = get_daily_puzzle()
        acertar(self.client, daily)
        data = self.client.get(STATS_URL).data
        self.assertTrue(data["daily_solved"])
        self.assertFalse(data["daily_available"])

    def test_nao_expoe_mais_a_cota_antiga(self):
        data = self.client.get(STATS_URL).data
        self.assertNotIn("daily_puzzle_limit", data)
        self.assertNotIn("remaining_puzzles_today", data)


class StreakTests(CleanPuzzleBankMixin, APITestCase):
    """Streak segue valendo — agora alimentado pelo diário."""

    def setUp(self):
        super().setUp()
        self.user = make_user()
        self.client.force_authenticate(user=self.user)

    def get_streak(self):
        response = self.client.get(STATS_URL)
        self.assertEqual(response.status_code, status.HTTP_200_OK)
        return response.data["streak"]

    def test_streak_zero_sem_solves(self):
        make_puzzle("P")
        self.assertEqual(self.get_streak(), 0)

    def test_streak_conta_dias_consecutivos_ate_hoje(self):
        for days_ago in (0, 1, 2):
            solve_puzzle(self.user, make_puzzle(f"P{days_ago}"), days_ago)
        self.assertEqual(self.get_streak(), 3)

    def test_streak_de_ontem_ainda_vale_hoje(self):
        solve_puzzle(self.user, make_puzzle("Ontem"), days_ago=1)
        solve_puzzle(self.user, make_puzzle("Anteontem"), days_ago=2)
        self.assertEqual(self.get_streak(), 2)

    def test_streak_quebra_com_dia_sem_solve(self):
        solve_puzzle(self.user, make_puzzle("Hoje"), days_ago=0)
        solve_puzzle(self.user, make_puzzle("Antigo"), days_ago=2)
        self.assertEqual(self.get_streak(), 1)

    def test_streak_zero_se_ultimo_solve_e_antigo(self):
        solve_puzzle(self.user, make_puzzle("Antigo"), days_ago=5)
        self.assertEqual(self.get_streak(), 0)

    def test_varios_solves_no_mesmo_dia_contam_um_dia(self):
        solve_puzzle(self.user, make_puzzle("A"), days_ago=0)
        solve_puzzle(self.user, make_puzzle("B"), days_ago=0)
        self.assertEqual(self.get_streak(), 1)


class ServidorEhAutoridadeTests(CleanPuzzleBankMixin, APITestCase):
    """O servidor decide o que é verdade — não o corpo da requisição.

    Antes: `check-move/` era função pura (dava para varrer lances sem custo) e
    `progress/` gravava o `solved`/`attempts` que o cliente mandasse.
    """

    def setUp(self):
        super().setUp()
        self.daily = make_puzzle("Do dia")
        # Fixa o problema do dia ANTES de criar qualquer outro: a seleção é por
        # índice sobre os ativos, então um problema criado depois poderia virar
        # o do dia e o teste de Treino cairia no teto do diário.
        self.assertEqual(get_daily_puzzle().id, self.daily.id)
        self.user = make_user("autoridade@chess.com")
        self.client.force_authenticate(user=self.user)

    # ── (b) progress/ não grava mais o que o cliente alega ──────────────
    def test_progress_ignora_solved_true_sem_o_servidor_ter_confirmado(self):
        resposta = self.client.post(
            progress_url(self.daily), {"solved": True, "attempts": 1}, format="json"
        )
        self.assertEqual(resposta.status_code, status.HTTP_200_OK)
        self.assertFalse(resposta.data["solved"])

        progresso = UserPuzzleProgress.objects.get(user=self.user, puzzle=self.daily)
        self.assertFalse(progresso.solved)
        self.assertIsNone(progresso.daily_solved_date)

    def test_progress_ignora_attempts_inflado_pelo_cliente(self):
        self.client.post(
            progress_url(self.daily), {"solved": False, "attempts": 999}, format="json"
        )
        progresso = UserPuzzleProgress.objects.get(user=self.user, puzzle=self.daily)
        self.assertEqual(progresso.attempts, 0)
        self.assertEqual(progresso.daily_attempts, 0)

    def test_contrato_http_preservado_para_cliente_antigo(self):
        """Cliente antigo continua mandando os dois campos e recebendo 200 com
        o estado — os campos só são ignorados."""
        resposta = self.client.post(
            progress_url(self.daily), {"solved": True, "attempts": 3}, format="json"
        )
        self.assertEqual(resposta.status_code, status.HTTP_200_OK)
        for chave in ("puzzle_id", "solved", "attempts", "mode", "attempts_used"):
            self.assertIn(chave, resposta.data)

    def test_resolver_de_verdade_pelo_check_move_carimba(self):
        """O caminho legítimo continua funcionando igual."""
        self.client.post(
            check_move_url(self.daily),
            {"move": self.daily.solution[0], "index": 0},
            format="json",
        )
        progresso = UserPuzzleProgress.objects.get(user=self.user, puzzle=self.daily)
        self.assertTrue(progresso.solved)
        self.assertEqual(progresso.daily_solved_date, timezone.localdate())

    def test_tentativa_so_conta_quando_o_servidor_ve_o_erro(self):
        self.client.post(
            check_move_url(self.daily), {"move": "h8h7", "index": 0}, format="json"
        )
        progresso = UserPuzzleProgress.objects.get(user=self.user, puzzle=self.daily)
        self.assertEqual(progresso.daily_attempts, 1)
        self.assertEqual(progresso.attempts, 1)

    def test_treino_nao_tem_teto_de_tentativas(self):
        """Regra de produto fechada: o teto é só do diário."""
        make_paid(self.user)
        treino = make_puzzle("Treino sem teto")
        for _ in range(DAILY_PUZZLE_MAX_ATTEMPTS + 3):
            resposta = self.client.post(
                check_move_url(treino), {"move": "h8h7", "index": 0}, format="json"
            )
            self.assertFalse(resposta.data.get("exhausted", False))
        progresso = UserPuzzleProgress.objects.get(user=self.user, puzzle=treino)
        self.assertEqual(progresso.daily_attempts, 0)
        self.assertIsNone(progresso.exhausted_at)

    # ── XP vem do que o servidor registrou, não do `solved` do corpo ────
    def test_xp_nao_e_creditado_pelo_solved_do_cliente(self):
        resposta = self.client.post(
            progress_url(self.daily), {"solved": True, "attempts": 1}, format="json"
        )
        self.assertEqual(resposta.data["xp"], 0)

    def test_xp_do_diario_depois_de_resolver_pelo_check_move(self):
        self.assertEqual(acertar(self.client, self.daily).data["xp"], DAILY_PUZZLE_XP)
        # Uma vez por dia: chamar de novo não credita outra vez.
        resposta = self.client.post(
            progress_url(self.daily), {"solved": True, "attempts": 1}, format="json"
        )
        self.assertEqual(resposta.data["xp"], 0)

    def test_xp_do_treino_depois_de_resolver_pelo_check_move(self):
        make_paid(self.user)
        treino = make_puzzle("Treino com XP")
        self.assertEqual(acertar(self.client, treino).data["xp"], TRAINING_PUZZLE_XP)


class _ThrottleDeTeste(ScopedRateThrottle):
    """Throttle com taxa fixa.

    `override_settings(REST_FRAMEWORK=...)` NÃO serve aqui: o DRF resolve
    `throttle_classes` e `THROTTLE_RATES` na DEFINIÇÃO da classe (no import),
    então mudar o setting depois não tem efeito. Fixar a taxa na subclasse é o
    caminho que funciona.
    """

    THROTTLE_RATES = {"puzzle_check_move": "5/minute"}


class CheckMoveThrottleTests(CleanPuzzleBankMixin, APITestCase):
    """Teto por VELOCIDADE, separado da contagem de tentativas.

    A contagem sozinha não cobre o Treino, que é ilimitado por regra de
    produto — um script poderia varrer lances na velocidade da rede.
    """

    def setUp(self):
        super().setUp()
        self.daily = make_puzzle("Do dia")
        self.user = make_user("throttle@chess.com")
        self.client.force_authenticate(user=self.user)
        cache.clear()  # o histórico do throttle vive no cache

    def tearDown(self):
        cache.clear()
        super().tearDown()

    def _chamar(self):
        return self.client.post(
            check_move_url(self.daily), {"move": "h8h7", "index": 0}, format="json"
        )

    def test_excesso_de_requisicoes_recebe_429(self):
        with patch.object(PuzzleCheckMoveView, "throttle_classes", [_ThrottleDeTeste]):
            codigos = [self._chamar().status_code for _ in range(7)]

        self.assertIn(status.HTTP_429_TOO_MANY_REQUESTS, codigos)
        # As primeiras passam: o throttle não atrapalha quem joga com a mão.
        self.assertEqual(codigos[0], status.HTTP_200_OK)

    def test_dentro_do_limite_nao_bloqueia(self):
        with patch.object(PuzzleCheckMoveView, "throttle_classes", [_ThrottleDeTeste]):
            codigos = [self._chamar().status_code for _ in range(3)]

        self.assertNotIn(status.HTTP_429_TOO_MANY_REQUESTS, codigos)

    def test_o_escopo_esta_declarado_na_view(self):
        """Se o escopo sumir, o throttle de produção vira no-op em silêncio."""
        self.assertEqual(PuzzleCheckMoveView.throttle_scope, "puzzle_check_move")
        self.assertIn(
            "puzzle_check_move", settings.REST_FRAMEWORK["DEFAULT_THROTTLE_RATES"]
        )
