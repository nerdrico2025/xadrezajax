import chess
from django.contrib.auth import get_user_model
from django.urls import reverse
from django.utils import timezone
from rest_framework.test import APITestCase

from apps.payments.models import Subscription
from apps.puzzles import phases, trail
from apps.puzzles.models import DailyPuzzle, Puzzle, UserPuzzleProgress

TRAIL = reverse("puzzles:trail")


def lesson_url(unit, lesson):
    return reverse("puzzles:trail-lesson", args=[unit, lesson])


class TrailTests(APITestCase):
    def setUp(self):
        self.user = get_user_model().objects.create_user(
            email="trilha@t.com", full_name="Trilha", password="Xadrez@2024"
        )
        self.client.force_authenticate(self.user)
        # Fora da trilha, para o Problema do dia não interferir.
        other = Puzzle.objects.filter(category="promotion").first()
        DailyPuzzle.objects.create(date=timezone.localdate(), puzzle=other)

    def _finish(self, unit, lessons=range(1, trail.LESSONS + 1)):
        for lesson in lessons:
            response = self.client.post(lesson_url(unit, lesson))
            self.assertEqual(response.status_code, 200, response.data)

    def _subscribe(self):
        Subscription.objects.create(
            profile=self.user.profile, plan="monthly", status="active"
        )
        self.user = get_user_model().objects.get(pk=self.user.pk)
        self.client.force_authenticate(self.user)

    def test_every_puzzle_is_a_legal_position_with_legal_solution(self):
        for puzzle in Puzzle.objects.all():
            board = chess.Board(puzzle.fen)
            self.assertTrue(board.is_valid(), puzzle.title)
            for uci in puzzle.solution:
                move = chess.Move.from_uci(uci)
                self.assertIn(move, board.legal_moves, puzzle.title)
                board.push(move)

    def test_every_unit_fills_its_lessons_without_repeating(self):
        for unit in trail.ALL_UNITS:
            if unit.kind != "puzzles":
                continue
            ids = [
                puzzle.id
                for lesson in range(1, trail.LESSONS + 1)
                for puzzle in trail.lesson_puzzles(unit, lesson)
            ]
            self.assertEqual(len(set(ids)), 25, unit.slug)

    def test_lessons_open_in_order_and_credit_xp_once(self):
        self.assertEqual(self.client.get(lesson_url("mate-1", 2)).status_code, 403)
        self.assertEqual(self.client.get(lesson_url("garfo", 1)).status_code, 403)
        lesson = self.client.get(lesson_url("mate-1", 1)).data
        self.assertEqual(len(lesson["puzzles"]), 5)
        self.assertNotIn("solution", lesson["puzzles"][0])

        self.assertEqual(self.client.post(lesson_url("mate-1", 1)).data["xp"], 20)
        self.assertEqual(self.client.post(lesson_url("mate-1", 1)).data["xp"], 0)
        self.assertEqual(
            UserPuzzleProgress.objects.filter(user=self.user, solved=True).count(), 5
        )
        self._finish("mate-1")
        units = self.client.get(TRAIL).data
        self.assertEqual([u["unlocked"] for u in units[:3]], [True, True, False])

    def test_basic_trail_is_free_and_the_rest_is_premium(self):
        for unit in ("mate-1", "garfo", "cravada"):
            self._finish(unit)
        response = self.client.get(lesson_url("espeto", 1))
        self.assertEqual(response.data["code"], "training_requires_premium")
        self.assertTrue(self.client.get(TRAIL).data[3]["requires_premium"])
        self._subscribe()
        self.assertEqual(self.client.get(lesson_url("espeto", 1)).status_code, 200)

    def test_legends_are_independent_and_give_one_free_lesson(self):
        url = reverse("puzzles:legends")
        self.assertTrue(all(u["unlocked"] for u in self.client.get(url).data))
        self._finish("petrosian", [1])
        state = {u["id"]: u for u in self.client.get(url).data}
        self.assertEqual(state["petrosian"]["done"], 1)
        self.assertTrue(state["petrosian"]["requires_premium"])
        self.assertTrue(state["tal"]["unlocked"])
        # A lição feita pode ser repetida; a próxima é Premium.
        self.assertEqual(self.client.get(lesson_url("petrosian", 1)).status_code, 200)
        response = self.client.get(lesson_url("petrosian", 2))
        self.assertEqual(response.data["code"], "training_requires_premium")
        self._subscribe()
        self.assertEqual(self.client.get(lesson_url("petrosian", 2)).status_code, 200)
        self.assertEqual(self.client.get(lesson_url("petrosian", 3)).status_code, 403)

    def test_opening_lines_are_legal_and_end_on_the_players_move(self):
        for slug in phases.OPENINGS:
            colors = set()
            for line in phases.opening_exercises(slug):
                board = chess.Board(line["fen"])
                colors.add(board.turn)
                self.assertEqual(len(line["solution"]) % 2, 1, line["title"])
                for uci in line["solution"]:
                    self.assertIn(chess.Move.from_uci(uci), board.legal_moves)
                    board.push_uci(uci)
            # Uma abertura é sempre jogada do mesmo lado.
            self.assertEqual(len(colors), 1, slug)
            self.assertEqual(trail.find_unit(slug).kind, "opening")

    def test_phases_are_independent_with_part_of_them_free(self):
        data = self.client.get(reverse("puzzles:phases")).data
        self.assertEqual(list(data), ["abertura", "meio-jogo", "finais"])
        units = {u["id"]: u for phase in data.values() for u in phase}
        self.assertTrue(units["italiana"]["unlocked"])
        self.assertTrue(units["calculo"]["unlocked"])
        self.assertTrue(units["siciliana"]["requires_premium"])

        lesson = self.client.get(lesson_url("italiana", 1)).data
        self.assertEqual(lesson["puzzles"][0]["solution"][0], "e2e4")
        self.assertEqual(self.client.post(lesson_url("italiana", 1)).data["xp"], 20)
        self.assertEqual(self.client.get(lesson_url("siciliana", 1)).status_code, 403)
        self._subscribe()
        self.assertEqual(self.client.get(lesson_url("siciliana", 1)).status_code, 200)
        self.assertEqual(self.client.get(lesson_url("siciliana", 2)).status_code, 403)

    def test_endgame_only_counts_with_mate_on_the_board(self):
        url = lesson_url("duas-torres", 1)
        self.assertEqual(
            self.client.get(url).data["endgame"], phases.ENDGAMES["duas-torres"]
        )

        def post(moves):
            return self.client.post(url, {"moves": moves}, format="json")

        mate = "Ra5+ Kd6 Rh6+ Kc7 Ra7+ Kb8 Rg7 Kc8 Rh8#".split()
        for bad in (None, "x", [1], ["Ra5+"], ["Ra9"], mate[:2]):
            self.assertEqual(post(bad).status_code, 400, bad)
        self.assertEqual(post(mate).data["xp"], 20)

    def test_styles_come_from_the_solution(self):
        # Dama entregue em b8 para o mate da torre em d8.
        sacrifice = trail.styles_of(
            "4kb1r/p2n1ppp/4q3/4p1B1/4P3/1Q6/PPP2PPP/2KR4 w k - 1 16",
            ("b3b8", "d7b8", "d1d8"),
        )
        self.assertEqual(sacrifice, {"sacrifice", "fast_mate"})
        endgame = trail.styles_of("8/8/8/3k4/8/3K4/3P4/8 w - - 0 60", ("d3c3",))
        self.assertEqual(endgame, {"endgame", "quiet"})

    def test_moves_and_hints_follow_the_plan(self):
        free = trail.lesson_puzzles(trail.find_unit("garfo"), 1)[0]
        paid = trail.lesson_puzzles(trail.find_unit("espeto"), 5)[4]

        def check(puzzle):
            url = reverse("puzzles:check_move", args=[puzzle.id])
            return self.client.post(url, {"move": puzzle.solution[0], "index": 0})

        def hint(puzzle, index=0):
            url = reverse("puzzles:hint", args=[puzzle.id])
            return self.client.get(url, {"index": index})

        self.assertTrue(check(free).data["correct"])
        self.assertEqual(check(paid).status_code, 403)
        self.assertEqual(hint(free).data["move"], free.solution[0])
        self.assertEqual(hint(free, 99).status_code, 400)
        self.assertEqual(hint(paid).status_code, 404)
        self._subscribe()
        self.assertEqual(check(paid).status_code, 200)
        self.assertEqual(hint(paid).status_code, 200)

        DailyPuzzle.objects.update(puzzle=free)
        self.assertEqual(hint(free).status_code, 403)
