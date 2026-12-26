import { authGet, authPost } from "./session";
import type { Puzzle } from "./puzzles";

export interface TrailUnit {
  id: string;
  /** De onde vêm os exercícios: banco de problemas, linhas ou final jogado. */
  kind: "puzzles" | "opening" | "endgame";
  name: string;
  tip: string;
  lessons: number;
  done: number;
  requires_premium: boolean;
  unlocked: boolean;
}

export interface TrailLesson {
  unit: string;
  tip: string;
  lessons: number;
  puzzles: Puzzle[];
  /** Nos finais, a posição a ganhar da IA. */
  endgame: string | null;
}

const BASE = "/api/v1/puzzles/trail/";

export const getTrail = () => authGet<TrailUnit[]>(BASE, "Falha ao carregar a trilha");

/** As lendas: mesmos campos, mas uma não depende da outra. */
export const getLegends = () =>
  authGet<TrailUnit[]>("/api/v1/puzzles/legends/", "Falha ao carregar as lendas");

export type PhaseId = "abertura" | "meio-jogo" | "finais";

export const getPhases = () =>
  authGet<Record<PhaseId, TrailUnit[]>>("/api/v1/puzzles/phases/", "Falha ao carregar as fases");

export const getLesson = (unit: string, lesson: number) =>
  authGet<TrailLesson>(`${BASE}${unit}/${lesson}/`, "Falha ao carregar a lição");

/** Nos finais, `moves` são os lances (SAN) que levaram ao mate. */
export const finishLesson = (unit: string, lesson: number, moves?: string[]) =>
  authPost<{ xp: number }>(`${BASE}${unit}/${lesson}/`, { moves }, "Falha ao concluir a lição");

/** O lance certo, em UCI. */
export const getHint = async (puzzleId: number, index: number) =>
  (
    await authGet<{ move: string }>(
      `/api/v1/puzzles/${puzzleId}/hint/?index=${index}`,
      "Falha ao buscar a dica"
    )
  ).move;
