import type { MoveVerdict, ProgressResult } from "./puzzles";
import { authGet, authPost } from "./session";

export interface MistakeExercise {
  id: number;
  fen: string;
  played_san: string;
  opponent: string;
  played_on: string;
}

export interface MistakeQueue {
  /** Para revisar hoje, contando o que passa do limite grátis. */
  due: number;
  /** null = sem limite. */
  remaining_today: number | null;
  /** Já revisados, com a volta marcada. */
  scheduled: number;
  mastered: number;
  next: MistakeExercise | null;
}

const BASE = "/api/v1/auth/mistakes/";

export const getMistakes = () => authGet<MistakeQueue>(BASE, "Falha ao carregar seus erros");

export const checkMistake = (id: number, move: string) =>
  authPost<MoveVerdict>(`${BASE}${id}/check/`, { move }, "Falha ao conferir o lance");

export const getMistakeHint = async (id: number) =>
  (await authGet<{ move: string }>(`${BASE}${id}/hint/`, "Falha ao buscar a dica")).move;

/** `clean`: acertou de primeira e sem dica. */
export const finishMistake = (id: number, clean: boolean) =>
  authPost<ProgressResult>(`${BASE}${id}/finish/`, { clean }, "Falha ao salvar a revisão");
