import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter, Route, Routes } from "react-router";
import { beforeEach, expect, it, vi } from "vitest";
import { boardOf } from "@/lib/aiGame";
import { loadGame } from "@/lib/savedGame";
import { GameOver } from "@/screens/game/GameOver";
import { Lesson } from "@/screens/trail/Lesson";
import { Phases } from "./Phases";

const unit = (id: string, extra = {}) => ({
  id,
  name: id,
  tip: "dica",
  kind: "opening",
  lessons: 1,
  done: 0,
  requires_premium: false,
  unlocked: true,
  ...extra,
});
const PHASES = {
  abertura: [
    unit("Italiana"),
    unit("Siciliana", { requires_premium: true }),
    unit("Golpes", { kind: "puzzles", lessons: 5, done: 2 }),
  ],
  "meio-jogo": [],
  finais: [],
};
const LINE = {
  id: 1,
  title: "Primeiros lances",
  description: "Dispute o centro.",
  fen: "rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1",
  category: "opening",
  solution: ["d2d4", "d7d5", "c2c4"],
};
const ENDGAME = "4k3/8/8/8/8/8/8/R3K2R w - - 0 1";
const posts: { path: string; body: unknown }[] = [];

beforeEach(() => {
  posts.length = 0;
  localStorage.clear();
  window.scrollTo = () => {};
  vi.stubGlobal(
    "fetch",
    vi.fn(async (url: string, init?: RequestInit) => {
      const path = new URL(url).pathname;
      if (init?.method === "POST") {
        posts.push({ path, body: JSON.parse(init.body as string) });
        return Response.json({ xp: 20 });
      }
      if (path.endsWith("/phases/")) return Response.json(PHASES);
      const lesson = { unit: "Lição", tip: "dica", lessons: 1, puzzles: [LINE], endgame: null };
      if (path.endsWith("/italiana/1/")) return Response.json(lesson);
      if (path.endsWith("/torres/1/")) {
        return Response.json({ ...lesson, puzzles: [], endgame: ENDGAME });
      }
      return Response.json({}, { status: 500 });
    })
  );
});

const show = (path: string) =>
  render(
    <MemoryRouter initialEntries={[path]}>
      <Routes>
        <Route path="/treinar/fases/:phase?" element={<Phases />} />
        <Route path="/treinar/fases/:phase/:unit/:lesson" element={<Lesson />} />
        <Route path="/jogar/ia/partida" element={<p>tabuleiro</p>} />
      </Routes>
    </MemoryRouter>
  );
const click = async (name: string | RegExp) =>
  userEvent.click(await screen.findByRole("button", { name }));

it("abre na abertura e leva à próxima lição ou ao Premium", async () => {
  show("/treinar/fases");
  const href = async (name: RegExp) =>
    (await screen.findByRole("link", { name })).getAttribute("href");
  expect(await href(/^Italiana/)).toBe("/treinar/fases/abertura/Italiana/1");
  expect(await href(/^Siciliana/)).toBe("/assinatura");
  expect(await href(/^Golpes/)).toBe("/treinar/fases/abertura/Golpes/3");
});

it("a linha de abertura é conferida lance a lance", async () => {
  show("/treinar/fases/abertura/italiana/1");
  await screen.findByText("Dispute o centro.");
  await click(/^e2/);
  await click(/^e4/);
  await screen.findByText("Fora desta linha");
  await click("Tentar de novo");
  await click(/^d2/);
  await click(/^d4/);
  await screen.findByText("Boa! Continue a sequência.");
  await click(/^c2/);
  await click(/^c4/);
  await screen.findByText("Linha: d4 d5 c4");
  await click("Continuar");
  await screen.findByText("+20 XP");
  expect(posts.map((p) => p.path)).toEqual(["/api/v1/puzzles/trail/italiana/1/"]);
});

it("o final começa da posição e só a vitória conclui a lição", async () => {
  show("/treinar/fases/finais/torres/1");
  await click("Jogar contra a IA");
  await screen.findByText("tabuleiro");
  const game = loadGame()!;
  expect(boardOf(game).fen()).toBe(ENDGAME);

  const over = (outcome: "win" | "loss", moves: string[]) =>
    render(
      <MemoryRouter>
        <GameOver
          game={{ ...game, moves }}
          result={{ outcome, reason: outcome === "win" ? "checkmate" : "resign" }}
          fen=""
          onRematch={() => {}}
        />
      </MemoryRouter>
    );
  over("loss", ["Rh7"]).unmount();
  expect(posts).toEqual([]);
  over("win", ["Rh7", "Kd8", "Ra8#"]);
  await screen.findByText("+20 XP");
  expect(posts).toEqual([
    { path: "/api/v1/puzzles/trail/torres/1/", body: { moves: ["Rh7", "Kd8", "Ra8#"] } },
  ]);
});
