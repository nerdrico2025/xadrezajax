import { useEffect, useState } from "react";
import { remainingMs } from "@/lib/aiGame";
import type { AiGameState } from "@/lib/aiGame";
import type { PlayerColor } from "@/lib/aiLevels";

const LOW_TIME_MS = 20_000;

/** "4:05"; abaixo de 20 s mostra os décimos. */
export function formatClock(ms: number): string {
  if (ms < LOW_TIME_MS) return `0:${(Math.floor(ms / 100) / 10).toFixed(1).padStart(4, "0")}`;
  const total = Math.ceil(ms / 1000);
  return `${Math.floor(total / 60)}:${String(total % 60).padStart(2, "0")}`;
}

export function Clock({ state, color }: { state: AiGameState; color: PlayerColor }) {
  const running = state.running?.color === color ? state.running : null;
  const [now, setNow] = useState(0);

  useEffect(() => {
    if (!running) return;
    const timer = setInterval(() => setNow(Date.now()), 100);
    return () => clearInterval(timer);
  }, [running]);

  // O último tique pode ser anterior ao início deste lance.
  const ms = remainingMs(state, color, Math.max(now, running?.since ?? 0));
  if (ms === null) return null;

  const className = [
    "clock",
    running && "clock--running",
    running && ms < LOW_TIME_MS && "clock--low",
  ]
    .filter(Boolean)
    .join(" ");
  return (
    <span className={className} role="timer">
      {formatClock(ms)}
    </span>
  );
}
