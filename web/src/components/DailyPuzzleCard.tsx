import { CheckCircleIcon, PuzzlePieceIcon } from "@phosphor-icons/react";
import { Link } from "react-router";
import type { PuzzleStats } from "@/services/puzzles";

export function DailyPuzzleCard({ stats }: { stats: PuzzleStats }) {
  const status = stats.daily_solved
    ? "Resolvido hoje"
    : stats.daily_exhausted
      ? "Veja a solução"
      : "Um por dia, 4 tentativas";
  return (
    <Link className="card row card-link" to="/problemas/hoje">
      <span className="icon-box icon-box--accent">
        <PuzzlePieceIcon size={28} weight="duotone" />
      </span>
      <span className="grow">
        <strong>Problema do dia</strong>
        <span className="small muted">{status}</span>
      </span>
      {stats.daily_solved && (
        <CheckCircleIcon className="is-done" size={24} weight="fill" aria-hidden="true" />
      )}
    </Link>
  );
}
