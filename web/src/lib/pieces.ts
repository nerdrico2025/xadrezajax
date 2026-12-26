import type { Color, PieceSymbol } from "chess.js";
import type { Difficulty } from "./aiLevels";

const FILES = import.meta.glob<string>("../assets/pieces/*.webp", {
  eager: true,
  import: "default",
});

export const pieceImage = (color: Color, type: PieceSymbol): string =>
  FILES[`../assets/pieces/${color}${type}.webp`];

export const PIECE_NAMES: Record<PieceSymbol, string> = {
  p: "peão",
  n: "cavalo",
  b: "bispo",
  r: "torre",
  q: "dama",
  k: "rei",
};

/** Peça que representa cada nível da IA. */
const LEVEL_PIECE: Record<Difficulty, PieceSymbol> = {
  beginner: "p",
  easy: "n",
  medium: "b",
  hard: "r",
  master: "k",
};

export const levelImage = (level: Difficulty): string => pieceImage("w", LEVEL_PIECE[level]);

const PIECE_LETTERS: Record<string, string> = { K: "R", Q: "D", R: "T", N: "C" };

/** SAN na notação brasileira: Rei, Dama, Torre, Bispo e Cavalo. */
export const localSan = (san: string): string => san.replace(/[KQRN]/g, (l) => PIECE_LETTERS[l]);
