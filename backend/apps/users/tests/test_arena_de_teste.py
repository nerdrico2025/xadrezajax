"""Testes do comando `arena_de_teste` (banco de teste do Django, não produção)."""

import json
from datetime import timedelta
from io import StringIO

from django.contrib.auth import get_user_model
from django.core.management import call_command
from django.core.management.base import CommandError
from django.test import TestCase
from django.utils import timezone

from apps.payments.access import has_paid_access
from apps.users.models import Arena, ArenaEntry, get_or_create_profile

User = get_user_model()


class ArenaDeTesteTests(TestCase):
    def run_command(self, *args):
        out = StringIO()
        call_command("arena_de_teste", *args, stdout=out)
        return out.getvalue()

    def dados(self, saida):
        linha = next(x for x in saida.splitlines() if x.startswith("{"))
        return json.loads(linha)

    def test_cria_arena_com_4_contas_sem_senha_e_sem_teto_diario(self):
        antes = timezone.now()
        dados = self.dados(self.run_command())
        arena = Arena.objects.get(pk=dados["arena_id"])
        self.assertEqual(arena.name, "Arena de teste")
        self.assertEqual(arena.time_control, 60)
        self.assertEqual(arena.minutes, 10)
        self.assertGreaterEqual(
            arena.starts_at, antes + timedelta(minutes=2) - timedelta(seconds=5)
        )
        contas = User.objects.filter(pk__in=dados["jogadores"])
        self.assertEqual(contas.count(), 4)
        for conta in contas:
            self.assertTrue(conta.email.endswith("@teste.invalid"))
            self.assertFalse(conta.has_usable_password())
            self.assertTrue(has_paid_access(get_or_create_profile(conta)))
        self.assertEqual(ArenaEntry.objects.filter(arena=arena).count(), 4)

    def test_rodar_de_novo_reusa_as_contas(self):
        primeira = self.dados(self.run_command())
        segunda = self.dados(
            self.run_command("--em", "0", "--duracao", "15", "--tempo", "180")
        )
        self.assertEqual(primeira["jogadores"], segunda["jogadores"])
        teste = User.objects.filter(email__endswith="@teste.invalid")
        self.assertEqual(teste.count(), 4)
        self.assertEqual(Arena.objects.get(pk=segunda["arena_id"]).time_control, 180)

    def test_tempo_fora_da_lista_nao_escreve_nada(self):
        with self.assertRaises(CommandError):
            self.run_command("--tempo", "45")
        self.assertFalse(Arena.objects.exists())
        teste = User.objects.filter(email__endswith="@teste.invalid")
        self.assertFalse(teste.exists())

    def test_apagar_tira_arenas_e_contas_de_teste_e_nada_mais(self):
        outra = User.objects.create_user(
            email="real@t.com", full_name="Real", password="Xadrez@2024"
        )
        Arena.objects.create(
            name="Arena de Sábado", starts_at=timezone.now(), time_control=600
        )
        self.run_command()
        self.run_command()
        saida = self.run_command("--apagar")
        self.assertIn("2 arena(s) de teste e 4 conta(s)", saida)
        self.assertFalse(Arena.objects.filter(name="Arena de teste").exists())
        self.assertTrue(Arena.objects.filter(name="Arena de Sábado").exists())
        teste = User.objects.filter(email__endswith="@teste.invalid")
        self.assertFalse(teste.exists())
        self.assertTrue(User.objects.filter(pk=outra.pk).exists())
