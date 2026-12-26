import { getCanPlay } from "@/services/player";

/** Sem relógio a partida não entra no limite do plano grátis. Se a consulta
 *  falhar, deixa jogar: o servidor confere de novo ao registrar o resultado. */
export async function reachedDailyLimit(seconds: number | null): Promise<boolean> {
  if (seconds === null) return false;
  try {
    return !(await getCanPlay()).can_play;
  } catch {
    return false;
  }
}
