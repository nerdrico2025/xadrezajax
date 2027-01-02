"""Monta (ou desmonta) uma arena de teste com 4 jogadores simulados.

PARA QUE SERVE
    Ver uma arena funcionando de ponta a ponta antes de divulgar os torneios:
    inscrição, pareamento pelo node-api, partidas valendo e a tabela de pontos
    no app. Quem joga é o script `node-api/scripts/arena-simulada.js`, com as
    contas que este comando cria.

O QUE ESCREVE
    1. 4 contas `arena-teste-N@teste.invalid` ("Teste Arena N"), sem senha
       utilizável: ninguém entra nelas pelo app. O domínio `.invalid` nunca
       recebe e-mail.
    2. Uma Subscription manual ativa em cada uma, para o teto diário do plano
       Grátis não parar o teste no meio.
    3. Uma `Arena` chamada "Arena de teste", que começa daqui a `--em` minutos,
       com as 4 contas inscritas.

    A arena aparece na lista de torneios do app enquanto durar, como qualquer
    outra. As contas de teste não entram em nenhum outro lugar.

DESMONTAR
    `--apagar` apaga as arenas "Arena de teste" e as 4 contas. As partidas
    delas ficam no banco sem os jogadores (as FKs são SET_NULL), como acontece
    com qualquer conta apagada.

USO
    python manage.py arena_de_teste              # em 2 min, 10 min, 1 min por lado
    python manage.py arena_de_teste --em 5 --duracao 15 --tempo 180
    python manage.py arena_de_teste --apagar
"""

import json
from datetime import timedelta

from django.contrib.auth import get_user_model
from django.core.management.base import BaseCommand, CommandError
from django.db import transaction
from django.utils import timezone

from apps.payments.models import Subscription
from apps.users.models import Arena, ArenaEntry, get_or_create_profile

User = get_user_model()

NOME = "Arena de teste"
JOGADORES = 4
EMAIL = "arena-teste-{}@teste.invalid"


def _hora(momento):
    return timezone.localtime(momento).isoformat(timespec="seconds")


class Command(BaseCommand):
    help = "Cria a arena de teste com 4 contas simuladas (ou apaga, com --apagar)."

    def add_arguments(self, parser):
        parser.add_argument(
            "--em", type=int, default=2, help="Minutos até começar (padrão 2)."
        )
        parser.add_argument(
            "--duracao", type=int, default=10, help="Duração em minutos (padrão 10)."
        )
        parser.add_argument(
            "--tempo",
            type=int,
            default=60,
            help="Segundos por jogador (60, 180, 300, 600 ou 900; padrão 60).",
        )
        parser.add_argument(
            "--apagar",
            action="store_true",
            help="Apaga a arena e as contas de teste.",
        )

    def handle(self, *args, **options):
        if options["apagar"]:
            return self._apagar()
        tempos = [valor for valor, _ in Arena.TIME_CONTROLS]
        if options["tempo"] not in tempos:
            lista = ", ".join(map(str, tempos))
            raise CommandError(f"--tempo precisa ser um destes: {lista}.")
        if not 5 <= options["duracao"] <= 120:
            raise CommandError("--duracao precisa ficar entre 5 e 120 minutos.")
        if options["em"] < 0:
            raise CommandError("--em não pode ser negativo.")

        with transaction.atomic():
            contas = [self._conta(n) for n in range(1, JOGADORES + 1)]
            arena = Arena.objects.create(
                name=NOME,
                starts_at=timezone.now() + timedelta(minutes=options["em"]),
                minutes=options["duracao"],
                time_control=options["tempo"],
            )
            for conta in contas:
                ArenaEntry.objects.create(arena=arena, user=conta)

        ids = ",".join(str(c.pk) for c in contas)
        self.stdout.write(self.style.SUCCESS(f"{NOME} #{arena.pk} criada."))
        self.stdout.write(
            json.dumps(
                {
                    "arena_id": arena.pk,
                    "jogadores": [c.pk for c in contas],
                    "comeca": _hora(arena.starts_at),
                    "termina": _hora(arena.ends_at),
                    "tempo_por_jogador_s": arena.time_control,
                },
                ensure_ascii=False,
            )
        )
        self.stdout.write(
            "No node-api, rode:\n"
            f"  node scripts/arena-simulada.js --arena {arena.pk} --jogadores {ids}"
        )

    def _conta(self, n):
        user = User.objects.filter(email=EMAIL.format(n)).first()
        if user is None:
            user = User.objects.create_user(
                email=EMAIL.format(n), full_name=f"Teste Arena {n}", password=None
            )
        if user.has_usable_password():
            user.set_unusable_password()
            user.save(update_fields=["password"])
        profile = get_or_create_profile(user)
        Subscription.objects.update_or_create(
            profile=profile,
            defaults={
                "plan": Subscription.PLAN_ANNUAL,
                "status": Subscription.STATUS_ACTIVE,
            },
            create_defaults={
                "plan": Subscription.PLAN_ANNUAL,
                "status": Subscription.STATUS_ACTIVE,
                "provider": "manual",
            },
        )
        return user

    def _apagar(self):
        with transaction.atomic():
            n_arenas = Arena.objects.filter(name=NOME).count()
            Arena.objects.filter(name=NOME).delete()
            emails = [EMAIL.format(n) for n in range(1, JOGADORES + 1)]
            contas = User.objects.filter(email__in=emails)
            n_contas = contas.count()
            contas.delete()
        self.stdout.write(
            self.style.SUCCESS(
                f"Apagadas: {n_arenas} arena(s) de teste e {n_contas} conta(s)."
            )
        )
