import type { AnalyzedMove } from "@/services/games";
import type { PlayerColor } from "./aiLevels";

export type MoveClass = "brilliant" | "best" | "good" | "inaccuracy" | "mistake" | "blunder";

export const MOVE_LABELS: Record<MoveClass, string> = {
  brilliant: "Brilhante",
  best: "Melhor lance",
  good: "Bom lance",
  inaccuracy: "Imprecisão",
  mistake: "Erro",
  blunder: "Erro grave",
};

export interface KeyMoment {
  move: AnalyzedMove;
  kind: "error" | "strong" | "mate";
  /** O lance que virou a partida. */
  decisive: boolean;
}

const MAX_MOMENTS = 4;

/** Quem fez o lance: as brancas jogam os ímpares. */
export const colorOf = (ply: number): PlayerColor => (ply % 2 === 1 ? "w" : "b");

/** "12. Cf3" ou "12... Cf6". */
export const moveNumber = (ply: number): string =>
  `${Math.ceil(ply / 2)}${ply % 2 === 1 ? "." : "..."}`;

/** Até quatro momentos do jogador: o decisivo, o mate, lances fortes e os piores
 *  erros, nessa prioridade, devolvidos na ordem da partida. */
export function keyMoments(
  moves: AnalyzedMove[],
  player: PlayerColor,
  turningPly: number | null
): KeyMoment[] {
  const mine = moves.filter((m) => colorOf(m.ply) === player);
  const isError = (m: AnalyzedMove) =>
    m.classification === "mistake" || m.classification === "blunder";
  const errors = mine.filter(isError).sort((a, b) => (b.cp_loss ?? 0) - (a.cp_loss ?? 0));
  const ranked: KeyMoment[] = [
    ...errors
      .filter((m) => m.ply === turningPly)
      .map((move) => ({ move, kind: "error" as const, decisive: true })),
    ...mine
      .filter((m) => m.san.endsWith("#"))
      .map((move) => ({ move, kind: "mate" as const, decisive: false })),
    ...mine
      .filter((m) => m.classification === "brilliant" && !m.san.endsWith("#"))
      .map((move) => ({ move, kind: "strong" as const, decisive: false })),
    ...errors
      .filter((m) => m.ply !== turningPly)
      .map((move) => ({ move, kind: "error" as const, decisive: false })),
  ];
  return ranked.slice(0, MAX_MOMENTS).sort((a, b) => a.move.ply - b.move.ply);
}
