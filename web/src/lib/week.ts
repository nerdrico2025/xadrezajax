export interface WeekDay {
  /** Inicial do dia: S, T, Q… */
  initial: string;
  name: string;
  games: number;
  today: boolean;
}

const dayKey = (d: Date) => `${d.getFullYear()}-${d.getMonth()}-${d.getDate()}`;

/** Partidas por dia nos últimos 7 dias, terminando hoje, no fuso do aparelho. */
export function lastSevenDays(playedAt: string[], now: Date): WeekDay[] {
  const counts = new Map<string, number>();
  for (const iso of playedAt) {
    const key = dayKey(new Date(iso));
    counts.set(key, (counts.get(key) ?? 0) + 1);
  }
  return Array.from({ length: 7 }, (_, i) => {
    const day = new Date(now.getFullYear(), now.getMonth(), now.getDate() - (6 - i));
    const name = day.toLocaleDateString("pt-BR", { weekday: "long" });
    return {
      initial: name.charAt(0).toUpperCase(),
      name,
      games: counts.get(dayKey(day)) ?? 0,
      today: i === 6,
    };
  });
}
