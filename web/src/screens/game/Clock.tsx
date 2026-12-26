import { useEffect, useState } from "react";

const LOW_TIME_MS = 20_000;

/** "4:05"; abaixo de 20 s mostra os décimos. */
export function formatClock(ms: number): string {
  if (ms < LOW_TIME_MS) return `0:${(Math.floor(ms / 100) / 10).toFixed(1).padStart(4, "0")}`;
  const total = Math.ceil(ms / 1000);
  return `${Math.floor(total / 60)}:${String(total % 60).padStart(2, "0")}`;
}

interface ClockProps {
  /** Tempo restante; se o relógio corre, no momento `since`. */
  ms: number;
  since: number | null;
}

export function Clock({ ms, since }: ClockProps) {
  const [now, setNow] = useState(0);

  useEffect(() => {
    if (since === null) return;
    const timer = setInterval(() => setNow(Date.now()), 100);
    return () => clearInterval(timer);
  }, [since]);

  // O último tique pode ser anterior ao início deste lance.
  const left = since === null ? ms : Math.max(0, ms - Math.max(0, now - since));
  const className = [
    "clock",
    since !== null && "clock--running",
    since !== null && left < LOW_TIME_MS && "clock--low",
  ]
    .filter(Boolean)
    .join(" ");
  return (
    <span className={className} role="timer">
      {formatClock(left)}
    </span>
  );
}
