"""
XP, meta do dia e Constância.

XP só mede dedicação: não compra nada nem mexe no rating. A Constância conta os
dias com a meta cumprida; uma folga por semana (duas no plano pago) não a zera.
"""

from datetime import timedelta

from django.db import transaction
from django.utils import timezone

from .models import XpDay, XpEvent

GAME_XP = {"win": 20, "draw": 15, "loss": 10}
DAILY_PUZZLE_XP = 20
TRAINING_PUZZLE_XP = 10

# Abaixo disso, só o mate vale: abrir e desistir não rende XP.
MIN_GAME_PLIES = 10


def award(user, key, amount):
    """Credita `amount` uma única vez por `key` e devolve o XP creditado."""
    with transaction.atomic():
        _event, created = XpEvent.objects.get_or_create(
            user=user, key=key, defaults={"amount": amount}
        )
        if not created:
            return 0
        today = timezone.localdate()
        XpDay.objects.get_or_create(user=user, date=today)
        day = XpDay.objects.select_for_update().get(user=user, date=today)
        day.xp += amount
        day.goal_met = day.goal_met or day.xp >= user.profile.daily_xp_goal
        day.save(update_fields=["xp", "goal_met"])
    return amount


def award_game(user, key, result, moves, termination, *, assisted=False):
    """`result` é do ponto de vista de `user`: win, draw ou loss."""
    if len(moves) < MIN_GAME_PLIES and termination != "checkmate":
        return 0
    amount = GAME_XP[result]
    return award(user, key, amount // 2 if assisted else amount)


def set_goal(profile, goal):
    """A meta nova vale a partir de hoje; os dias anteriores não mudam."""
    with transaction.atomic():
        profile.daily_xp_goal = goal
        profile.save(update_fields=["daily_xp_goal"])
        day = (
            XpDay.objects.select_for_update()
            .filter(user=profile.user, date=timezone.localdate())
            .first()
        )
        if day:
            day.goal_met = day.xp >= goal
            day.save(update_fields=["goal_met"])


def constancy(user, days_off):
    """Dias com a meta cumprida, sem passar de `days_off` faltas por semana
    (segunda a domingo). Hoje ainda não conta como falta."""
    met = set(
        XpDay.objects.filter(user=user, goal_met=True).values_list("date", flat=True)
    )
    if not met:
        return 0
    day = timezone.localdate()
    first = min(met)
    count = int(day in met)
    missed = {}
    while day > first:
        day -= timedelta(days=1)
        if day in met:
            count += 1
            continue
        week = day.isocalendar()[:2]
        missed[week] = missed.get(week, 0) + 1
        if missed[week] > days_off:
            break
    return count


def summary(profile):
    from apps.payments.access import has_paid_access

    today = timezone.localdate()
    week = [today - timedelta(days=n) for n in range(6, -1, -1)]
    days = {
        day.date: day
        for day in XpDay.objects.filter(user=profile.user, date__gte=week[0])
    }
    return {
        "goal": profile.daily_xp_goal,
        "today": days[today].xp if today in days else 0,
        "constancy": constancy(profile.user, 2 if has_paid_access(profile) else 1),
        "week": [
            {
                "date": date.isoformat(),
                "xp": days[date].xp if date in days else 0,
                "goal_met": date in days and days[date].goal_met,
            }
            for date in week
        ],
    }
