import { Chess } from "chess.js";
import { describe, expect, it } from "vitest";
import {
  aiGameReducer,
  initAiGame,
  remainingMs,
  replay,
  threatenedSquares,
  timeoutResult,
  undoCount,
} from "./aiGame";
import type { AiGameAction, AiGameState } from "./aiGame";
import { createGame } from "./savedGame";
import type { SavedAiGame } from "./savedGame";

const run = (game: SavedAiGame, ...actions: AiGameAction[]): AiGameState =>
  actions.reduce(aiGameReducer, initAiGame(game, 0));

const move = (san: string, now = 0): AiGameAction => ({ type: "move", san, now });
const moves = (sans: string) => sans.split(" ").map((san) => move(san));

describe("fim de partida", () => {
  it("dá a vitória a quem aplicou o mate, dos dois lados", () => {
    const mate = moves("f3 e5 g4 Qh4#");
    const expected = { reason: "checkmate" };
    expect(run(createGame("easy", "b", null), ...mate).result).toEqual({
      ...expected,
      outcome: "win",
    });
    expect(run(createGame("easy", "w", null), ...mate).result).toEqual({
      ...expected,
      outcome: "loss",
    });
  });

  it("reconhece a tripla repetição, inclusive em partida retomada", () => {
    const back = "Nf3 Nf6 Ng1 Ng8 Nf3 Nf6 Ng1";
    const saved = { ...createGame("easy", "w", null), moves: back.split(" ") };
    expect(run(saved, move("Ng8")).result).toEqual({ outcome: "draw", reason: "threefold" });
  });

  it("ignora qualquer ação depois do resultado", () => {
    const over = run(createGame("easy", "w", null), ...moves("f3 e5 g4 Qh4#"));
    expect(aiGameReducer(over, { type: "end", result: { outcome: "draw", reason: "agreement" } }))
      .toBe(over);
  });
});

describe("relógio", () => {
  it("só começa no primeiro lance e desconta de quem está na vez", () => {
    const state = run(createGame("easy", "w", 60), move("e4", 5_000), move("e5", 8_000));
    expect(remainingMs(state, "w", 10_000)).toBe(58_000);
    expect(remainingMs(state, "b", 10_000)).toBe(57_000);
  });

  it("fica parado enquanto a IA está fora do ar", () => {
    const state = run(
      createGame("easy", "w", 60),
      move("e4", 0),
      { type: "aiFailed", now: 1_000 },
      { type: "retryAi", now: 50_000 }
    );
    expect(remainingMs(state, "b", 51_000)).toBe(58_000);
  });

  it("tempo esgotado é derrota de quem estava na vez", () => {
    const state = run(createGame("easy", "w", 60), move("e4"), { type: "timeout" });
    expect(state.result).toEqual({ outcome: "win", reason: "timeout" });
    expect(remainingMs(state, "b", 0)).toBe(0);
  });

  it("contra um rei sozinho, tempo esgotado é empate", () => {
    const chess = new Chess("7k/8/8/8/8/8/8/R5K1 w - - 0 1");
    expect(timeoutResult(chess, "w", "w").outcome).toBe("draw");
    expect(timeoutResult(chess, "b", "w").outcome).toBe("win");
  });
});

describe("voltar", () => {
  it("desfaz o lance do jogador e a resposta da IA", () => {
    const state = run(createGame("easy", "w", null), ...moves("e4 e5"), { type: "undo", now: 0 });
    expect(state.game.moves).toEqual([]);
  });

  it("não funciona na vez da IA nem apaga o primeiro lance dela", () => {
    expect(undoCount(run(createGame("easy", "w", null), move("e4")))).toBe(0);
    expect(undoCount(run(createGame("easy", "b", null), move("e4")))).toBe(0);
    expect(undoCount(run(createGame("easy", "b", null), ...moves("e4 e5 d4")))).toBe(2);
  });
});

describe("ameaças", () => {
  it("aponta peça sem defesa e peça atacada por outra de menor valor", () => {
    expect(threatenedSquares(replay(["e4", "d5"]), "w")).toEqual(["e4"]);
    expect(threatenedSquares(replay(["e4", "e5", "Bc4", "a6", "a3", "b5"]), "w")).toEqual(["c4"]);
  });

  it("não aponta peça defendida atacada por outra de valor igual ou maior", () => {
    expect(threatenedSquares(replay(["e4", "d5", "d3"]), "w")).toEqual([]);
  });
});
