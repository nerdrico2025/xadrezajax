import type { League } from "@/services/league";
import { pieceImage } from "./pieces";

export type DivisionId = "bronze" | "prata" | "ouro" | "diamante" | "mestre";

const PIECE = { bronze: "p", prata: "n", ouro: "r", diamante: "q", mestre: "k" } as const;

export const divisionImage = (id: DivisionId): string => pieceImage("w", PIECE[id]);

export const divisionName = (league: League): string =>
  league.divisions.find((d) => d.id === league.division)!.name;

/** "+12", "−5" ou "0". */
export const signed = (n: number): string => (n > 0 ? `+${n}` : n < 0 ? `−${-n}` : "0");
