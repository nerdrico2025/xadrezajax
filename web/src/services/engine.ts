import { Chess } from "chess.js";
import type { Difficulty } from "@/lib/aiLevels";
import { NODE_URL, toApiError } from "./api";
import { authFetch } from "./session";

export interface UciMove {
  from: string;
  to: string;
  promotion?: string;
}

const REQUEST_TIMEOUT_MS = 10_000;
const RETRY_DELAYS_MS = [400, 1200];

/** Lê o lance UCI da engine; null se ele não for legal na posição. */
export function parseLegalMove(fen: string, uci: unknown): UciMove | null {
  const match = typeof uci === "string" && /^([a-h][1-8])([a-h][1-8])([qrbn])?$/.exec(uci);
  if (!match) return null;
  const move: UciMove = { from: match[1], to: match[2] };
  if (match[3]) move.promotion = match[3];
  try {
    new Chess(fen).move(move);
    return move;
  } catch {
    return null;
  }
}

async function requestMove(
  fen: string,
  difficulty: Difficulty,
  signal: AbortSignal,
  style?: string
): Promise<UciMove> {
  const res = await authFetch(`${NODE_URL}/api/v1/game/move`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ fen, difficulty, style }),
    signal: AbortSignal.any([signal, AbortSignal.timeout(REQUEST_TIMEOUT_MS)]),
  });
  if (!res.ok) throw await toApiError(res, "A IA não respondeu");
  const move = parseLegalMove(fen, (await res.json()).bestMove);
  if (!move) throw new Error("lance inválido da engine");
  return move;
}

/** Lance da engine, com novas tentativas espaçadas. Lança se todas falharem ou
 *  se `signal` for abortado. */
export async function getEngineMove(
  fen: string,
  difficulty: Difficulty,
  signal: AbortSignal,
  style?: string
): Promise<UciMove> {
  for (let attempt = 0; ; attempt++) {
    try {
      return await requestMove(fen, difficulty, signal, style);
    } catch (e) {
      if (signal.aborted || attempt >= RETRY_DELAYS_MS.length) throw e;
      await new Promise((resolve) => setTimeout(resolve, RETRY_DELAYS_MS[attempt]));
      signal.throwIfAborted();
    }
  }
}
