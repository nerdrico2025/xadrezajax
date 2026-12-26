import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter, Route, Routes } from "react-router";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { keyMoments } from "@/lib/analysis";
import type { MoveClass } from "@/lib/analysis";
import { loadGame } from "@/lib/savedGame";
import type { AnalyzedMove } from "@/services/games";
import { GameReview } from "./GameReview";

const MOVES = ["e4", "e5", "Qh5", "Nc6", "Bc4", "Nf6", "Qxf7#"];
const analyzed = (
  ply: number,
  san: string,
  classification: MoveClass = "best",
  cp_loss = 0
): AnalyzedMove => ({ ply, san, classification, cp_loss, best_move_san: "g6" });

const GAME = {
  public_id: "abc",
  white_name: "IA Fácil",
  black_name: "Ana",
  player_color: "b",
  ai_difficulty: "easy",
  moves: MOVES,
  moves_truncated: false,
  result: "white",
  termination: "checkmate",
  ended_at: null,
};
const ANALYSIS = {
  status: "pronta",
  white: { accuracy: 91.2 },
  black: { accuracy: 40 },
  turning_point_ply: 6,
  moves: MOVES.map((san, i) =>
    i === 5 ? analyzed(6, san, "blunder", 1000) : analyzed(i + 1, san)
  ),
};

describe("keyMoments", () => {
  it("só os do jogador, com o decisivo garantido, na ordem da partida", () => {
    const moves = [
      analyzed(1, "a3", "blunder", 900),
      analyzed(2, "a6", "mistake", 110),
      analyzed(4, "b6", "blunder", 400),
      analyzed(6, "c6", "blunder", 500),
      analyzed(8, "d6", "brilliant"),
      analyzed(10, "e6", "blunder", 600),
      analyzed(12, "Qh4#"),
    ];
    const moments = keyMoments(moves, "b", 2);
    expect(moments.map((m) => [m.move.ply, m.kind])).toEqual([
      [2, "error"],
      [8, "strong"],
      [10, "error"],
      [12, "mate"],
    ]);
    expect(moments[0].decisive).toBe(true);
  });
});

function show(game: Response) {
  vi.stubGlobal(
    "fetch",
    vi.fn(async (url: string) => {
      if (url.endsWith("/feedback/")) return Response.json({ status: "desligado" });
      if (url.endsWith("/analysis/")) return Response.json(ANALYSIS);
      return game;
    })
  );
  render(
    <MemoryRouter initialEntries={["/partidas/abc"]}>
      <Routes>
        <Route path="/partidas/:id" element={<GameReview />} />
        <Route path="/jogar/ia/partida" element={<p>tabuleiro</p>} />
      </Routes>
    </MemoryRouter>
  );
}
const click = async (name: RegExp) =>
  userEvent.click(await screen.findByRole("button", { name }));

describe("GameReview", () => {
  beforeEach(() => localStorage.clear());

  it("mostra o momento decisivo e joga daquela posição, fora do histórico", async () => {
    show(Response.json(GAME));
    await click(/3\.\.\. Cf6/);
    screen.getByText("Erro grave. Melhor era g6");
    await click(/Jogar daqui/);
    await screen.findByText("tabuleiro");
    expect(loadGame()).toMatchObject({
      difficulty: "easy",
      playerColor: "b",
      moves: MOVES.slice(0, 5),
      practice: { back: "/partidas/abc", moves: MOVES.slice(0, 5) },
    });
  });

  it("anda pelos lances", async () => {
    show(Response.json(GAME));
    await screen.findByText("4. Dxf7#");
    await click(/Lance anterior/);
    await screen.findByText("Erro grave");
    await click(/^Início/);
    await screen.findByText("Posição inicial");
  });

  it("no plano grátis oferece o Premium", async () => {
    show(Response.json({ detail: "x" }, { status: 403 }));
    await screen.findByText("A análise é do plano Premium");
  });
});
