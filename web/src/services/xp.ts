import { authGet, authPatch } from "./session";

export interface XpState {
  /** Meta de XP por dia. */
  goal: number;
  today: number;
  /** Dias com a meta cumprida, com uma folga por semana (duas no Premium). */
  constancy: number;
  /** Últimos 7 dias, terminando hoje. `date` é AAAA-MM-DD. */
  week: { date: string; xp: number; goal_met: boolean }[];
}

const PATH = "/api/v1/auth/xp/";

export const getXp = () => authGet<XpState>(PATH, "Falha ao carregar a meta do dia");

export const saveGoal = (goal: number) =>
  authPatch<XpState>(PATH, { goal }, "Falha ao salvar a meta");
