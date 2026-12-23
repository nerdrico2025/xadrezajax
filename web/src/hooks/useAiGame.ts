import type { Chess } from "chess.js";
import { useCallback, useEffect, useMemo, useReducer } from "react";
import {
  aiGameReducer,
  boardResult,
  initAiGame,
  remainingMs,
  replay,
  undoCount,
} from "@/lib/aiGame";
import type { Difficulty, PlayerColor } from "@/lib/aiLevels";
import { clearGame, createGame, saveGame } from "@/lib/savedGame";
import type { SavedAiGame } from "@/lib/savedGame";
import { playSound } from "@/lib/sound";
import { getEngineMove } from "@/services/engine";
import type { UciMove } from "@/services/engine";

/** Tempo mínimo do lance da IA. Resposta instantânea não parece xadrez; se a
 *  engine já demorou mais que isso, nada é somado. */
const AI_MIN_MS: Record<Difficulty, [number, number]> = {
  beginner: [400, 800],
  easy: [400, 800],
  medium: [600, 1200],
  hard: [600, 600],
  master: [600, 600],
};

function aiFloorMs(difficulty: Difficulty): number {
  const [min, max] = AI_MIN_MS[difficulty];
  return min + Math.random() * (max - min);
}

const wait = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

function soundFor(after: Chess, player: PlayerColor, captured: boolean) {
  const result = boardResult(after, player);
  if (result) return result.reason === "checkmate" ? "mate" : "end";
  if (after.inCheck()) return "check";
  return captured ? "capture" : "move";
}

export function useAiGame(saved: SavedAiGame) {
  const [state, dispatch] = useReducer(aiGameReducer, saved, (g) => initAiGame(g, Date.now()));
  const { game, running, result, aiFailed } = state;

  const chess = useMemo(() => replay(game.moves), [game.moves]);
  const playersTurn = chess.turn() === game.playerColor;
  const aiThinking = !playersTurn && !result && !aiFailed;

  useEffect(() => {
    if (result) clearGame();
    else saveGame(game);
  }, [game, result]);

  const play = useCallback(
    (move: UciMove) => {
      const next = replay(game.moves);
      const played = next.move(move);
      playSound(soundFor(next, game.playerColor, Boolean(played.captured)));
      dispatch({ type: "move", san: played.san, now: Date.now() });
    },
    [game]
  );

  useEffect(() => {
    if (!aiThinking) return;
    const abort = new AbortController();
    const floor = wait(aiFloorMs(game.difficulty));
    getEngineMove(chess.fen(), game.difficulty, abort.signal, game.legend)
      .then(async (move) => {
        await floor;
        if (!abort.signal.aborted) play(move);
      })
      .catch(() => {
        if (!abort.signal.aborted) dispatch({ type: "aiFailed", now: Date.now() });
      });
    return () => abort.abort();
  }, [aiThinking, chess, game.difficulty, game.legend, play]);

  // Um único timer até o fim do tempo, e não um contador: aba em segundo plano
  // tem os intervalos atrasados pelo navegador.
  useEffect(() => {
    if (!running) return;
    const left = remainingMs(state, running.color, Date.now());
    if (left === null) return;
    const timer = setTimeout(() => {
      playSound("end");
      dispatch({ type: "timeout" });
    }, left);
    return () => clearTimeout(timer);
  }, [running, state]);

  return {
    state,
    chess,
    playersTurn,
    aiThinking,
    canUndo: !result && undoCount(state) > 0,
    play,
    undo: () => dispatch({ type: "undo", now: Date.now() }),
    markAssisted: () => dispatch({ type: "assist" }),
    retryAi: () => dispatch({ type: "retryAi", now: Date.now() }),
    resign: () => dispatch({ type: "end", result: { outcome: "loss", reason: "resign" } }),
    draw: () => dispatch({ type: "end", result: { outcome: "draw", reason: "agreement" } }),
    rematch: () =>
      dispatch({
        type: "restart",
        game: {
          ...createGame(game.difficulty, game.playerColor, game.timeControl, {
            legend: game.legend,
            practice: game.practice,
          }),
          moves: game.practice?.moves ?? [],
        },
      }),
  };
}
