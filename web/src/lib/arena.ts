import type { Arena } from "@/services/arena";

export const arenaPath = (id: number) => `/clube/arenas/${id}`;
export const arenaPlayPath = (id: number) => `/jogar/online?arena=${id}`;

export type ArenaStatus = "upcoming" | "live" | "over";

export function arenaStatus(arena: Arena, now: number): ArenaStatus {
  if (now < Date.parse(arena.starts_at)) return "upcoming";
  return now < Date.parse(arena.ends_at) ? "live" : "over";
}

/** "qua., 23 de dez., 20:00", no fuso do aparelho. */
export const arenaDate = (iso: string): string =>
  new Date(iso).toLocaleString("pt-BR", {
    weekday: "short",
    day: "numeric",
    month: "short",
    hour: "2-digit",
    minute: "2-digit",
  });
