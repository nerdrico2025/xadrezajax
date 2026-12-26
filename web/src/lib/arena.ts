import type { Arena } from "@/services/arena";

export const arenaPath = (id: number) => `/clube/arenas/${id}`;
export const arenaPlayPath = (id: number) => `/jogar/online?arena=${id}`;

/** "5 min" ou, no Suíço, "4 rodadas · 10 min". */
export const arenaPace = (arena: Arena): string => {
  const time = `${arena.time_control / 60} min`;
  return arena.format === "swiss" ? `${arena.rounds} rodadas · ${time}` : time;
};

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
