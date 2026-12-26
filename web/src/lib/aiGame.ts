import { Chess } from "chess.js";
import type { Move } from "chess.js";
import type { PlayerColor } from "./aiLevels";
import type { SavedAiGame } from "./savedGame";

export type EndReason =
  | "checkmate"
  | "stalemate"
  | "threefold"
  | "insufficient"
  | "draw"
  | "timeout"
  | "resign"
  | "agreement";

export interface GameResult {
  outcome: "win" | "loss" | "draw";
  reason: EndReason;
}

export interface AiGameState {
  game: SavedAiGame;
  /** Lado com o relógio correndo e desde quando (epoch em ms). */
  running: { color: PlayerColor; since: number } | null;
  result: GameResult | null;
  /** A engine não respondeu nem depois das novas tentativas. */
  aiFailed: boolean;
}

export type AiGameAction =
  | { type: "move"; san: string; now: number }
  | { type: "undo"; now: number }
  | { type: "timeout" }
  | { type: "end"; result: GameResult }
  | { type: "assist" }
  | { type: "aiFailed"; now: number }
  | { type: "retryAi"; now: number }
  | { type: "restart"; game: SavedAiGame };

export const opposite = (color: PlayerColor): PlayerColor => (color === "w" ? "b" : "w");

/** Reconstrói a partida pelos lances. Só a FEN perderia o histórico, e com ele
 *  a tripla repetição. */
export function replay(moves: string[], fen?: string): Chess {
  const chess = new Chess(fen);
  for (const san of moves) chess.move(san);
  return chess;
}

/** O tabuleiro da partida depois de `moves`. */
export const boardOf = (game: SavedAiGame, moves = game.moves): Chess =>
  replay(moves, game.practice?.fen);

export function boardResult(chess: Chess, player: PlayerColor): GameResult | null {
  if (chess.isCheckmate()) {
    return { outcome: chess.turn() === player ? "loss" : "win", reason: "checkmate" };
  }
  if (chess.isStalemate()) return { outcome: "draw", reason: "stalemate" };
  if (chess.isThreefoldRepetition()) return { outcome: "draw", reason: "threefold" };
  if (chess.isInsufficientMaterial()) return { outcome: "draw", reason: "insufficient" };
  if (chess.isDraw()) return { outcome: "draw", reason: "draw" };
  return null;
}

/** Tempo esgotado é derrota, salvo se o outro lado só tem o rei: sem material
 *  para dar mate, a regra é empate. */
export function timeoutResult(chess: Chess, loser: PlayerColor, player: PlayerColor): GameResult {
  const winner = opposite(loser);
  const onlyKing = chess
    .board()
    .flat()
    .every((p) => !p || p.color !== winner || p.type === "k");
  if (onlyKing) return { outcome: "draw", reason: "insufficient" };
  return { outcome: loser === player ? "loss" : "win", reason: "timeout" };
}

/** Relógio restante de um lado, em ms. */
export function remainingMs(state: AiGameState, color: PlayerColor, now: number): number | null {
  const { clock } = state.game;
  if (!clock) return null;
  const spent = state.running?.color === color ? now - state.running.since : 0;
  return Math.max(0, clock[color] - spent);
}

/** Desconta o tempo já corrido e deixa o relógio parado. */
function settledClock(state: AiGameState, now: number): SavedAiGame["clock"] {
  if (!state.game.clock) return null;
  return { w: remainingMs(state, "w", now)!, b: remainingMs(state, "b", now)! };
}

export function initAiGame(game: SavedAiGame, now: number): AiGameState {
  // O relógio só anda a partir do primeiro lance.
  const color = boardOf(game).turn();
  return {
    game,
    running: game.clock && game.moves.length > 0 ? { color, since: now } : null,
    result: null,
    aiFailed: false,
  };
}

/** Quantos lances voltar para o jogador refazer o último dele (0 = não dá). */
export function undoCount(state: AiGameState): number {
  const { moves, playerColor } = state.game;
  const playersTurn = boardOf(state.game).turn() === playerColor;
  const firstPlayerMove = playerColor === "w" ? 0 : 1;
  return playersTurn && moves.length - 2 >= firstPlayerMove ? 2 : 0;
}

export function aiGameReducer(state: AiGameState, action: AiGameAction): AiGameState {
  if (action.type === "restart") return initAiGame(action.game, 0);
  if (state.result) return state;

  switch (action.type) {
    case "move": {
      const moves = [...state.game.moves, action.san];
      const chess = boardOf(state.game, moves);
      const result = boardResult(chess, state.game.playerColor);
      const clock = settledClock(state, action.now);
      return {
        game: { ...state.game, moves, clock },
        running: clock && !result ? { color: chess.turn(), since: action.now } : null,
        result,
        aiFailed: false,
      };
    }
    case "undo": {
      const count = undoCount(state);
      if (count === 0) return state;
      const moves = state.game.moves.slice(0, -count);
      const clock = settledClock(state, action.now);
      return {
        ...state,
        game: { ...state.game, moves, clock },
        running: clock && { color: state.game.playerColor, since: action.now },
      };
    }
    case "timeout": {
      if (!state.running) return state;
      const loser = state.running.color;
      const chess = boardOf(state.game);
      return {
        ...state,
        game: { ...state.game, clock: state.game.clock && { ...state.game.clock, [loser]: 0 } },
        running: null,
        result: timeoutResult(chess, loser, state.game.playerColor),
      };
    }
    case "end":
      return { ...state, running: null, result: action.result };
    case "assist":
      return { ...state, game: { ...state.game, assisted: true } };
    // Falha do servidor não pode custar tempo à IA: o relógio para até o retorno.
    case "aiFailed":
      return {
        ...state,
        game: { ...state.game, clock: settledClock(state, action.now) },
        running: null,
        aiFailed: true,
      };
    case "retryAi":
      return initAiGame(state.game, action.now);
  }
}

const VALUE = { p: 1, n: 3, b: 3, r: 5, q: 9, k: 100 };

/** Casas com peças do jogador que o adversário pode capturar com ganho: sem
 *  defesa, ou atacadas por peça de menor valor. */
export function threatenedSquares(chess: Chess, player: PlayerColor): string[] {
  const enemy = opposite(player);
  return chess
    .board()
    .flat()
    .filter((p) => p !== null)
    .filter((p) => p.color === player && p.type !== "k")
    .filter((p) => {
      const attackers = chess.attackers(p.square, enemy);
      if (attackers.length === 0) return false;
      const cheapest = Math.min(...attackers.map((s) => VALUE[chess.get(s)!.type]));
      return chess.attackers(p.square, player).length === 0 || cheapest < VALUE[p.type];
    })
    .map((p) => p.square);
}

/** Peças capturadas por `color`, das mais valiosas às menos. */
export function capturedBy(history: Move[], color: PlayerColor) {
  return history
    .filter((m) => m.color === color && m.captured)
    .map((m) => m.captured!)
    .sort((a, b) => VALUE[b] - VALUE[a]);
}
