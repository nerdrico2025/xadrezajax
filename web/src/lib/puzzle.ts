import { Chess } from "chess.js";
import type { UciMove } from "@/services/engine";
import { parseLegalMove } from "@/services/engine";

const CATEGORIES: Record<string, string> = {
  mate_in_1: "Mate em 1",
  mate_in_2: "Mate em 2",
  fork: "Garfo",
  pin: "Cravada",
  skewer: "Espeto",
  promotion: "Promoção",
  tactic: "Tática",
  endgame: "Final",
};

export const categoryLabel = (category: string): string => CATEGORIES[category] ?? "Tática";

export const toUci = (move: UciMove): string => `${move.from}${move.to}${move.promotion ?? ""}`;

/** Posição depois do lance. */
export function fenAfter(fen: string, move: UciMove): string {
  const chess = new Chess(fen);
  chess.move(move);
  return chess.fen();
}

const PIECE_LETTERS: Record<string, string> = { K: "R", Q: "D", R: "T", N: "C" };

/** SAN na notação brasileira: Rei, Dama, Torre, Bispo e Cavalo. */
const localSan = (san: string): string => san.replace(/[KQRN]/g, (l) => PIECE_LETTERS[l]);

/** Solução legível: o primeiro lance, para marcar no tabuleiro, e a linha escrita.
 *  Para no primeiro lance ilegal, caso o banco tenha uma sequência defeituosa. */
export function readSolution(fen: string, solution: string[]) {
  const chess = new Chess(fen);
  const line: string[] = [];
  for (const uci of solution) {
    const move = parseLegalMove(chess.fen(), uci);
    if (!move) break;
    line.push(localSan(chess.move(move).san));
  }
  return { first: parseLegalMove(fen, solution[0]), line: line.join(" ") };
}
