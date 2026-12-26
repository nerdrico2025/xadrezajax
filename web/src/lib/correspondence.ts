import type { CorrespondenceGame, DaysPerMove } from "@/services/correspondence";

export const daysLabel = (days: DaysPerMove): string => (days === 1 ? "1 dia" : `${days} dias`);

/** "2 dias e 4 h", "5 h", "40 min". */
export function timeLeft(deadline: string, now: number): string {
  const minutes = Math.floor((Date.parse(deadline) - now) / 60_000);
  if (minutes < 1) return "menos de 1 min";
  if (minutes < 60) return `${minutes} min`;
  const hours = Math.floor(minutes / 60);
  if (hours < 24) return `${hours} h`;
  const days = Math.floor(hours / 24);
  const rest = hours % 24;
  const label = days === 1 ? "1 dia" : `${days} dias`;
  return rest === 0 ? label : `${label} e ${rest} h`;
}

export function outcomeOf(game: CorrespondenceGame): "win" | "loss" | "draw" {
  if (game.result === "draw") return "draw";
  return game.result === (game.my_color === "w" ? "white" : "black") ? "win" : "loss";
}

export const isChallengeToMe = (game: CorrespondenceGame): boolean =>
  game.status === "pending" && !game.is_challenger;

export const isMyMove = (game: CorrespondenceGame): boolean =>
  game.status === "active" && game.is_my_turn === true;
