import { CheckCircleIcon } from "@phosphor-icons/react";
import { Link } from "react-router";
import { Board } from "@/components/Board";
import { PieceBox } from "@/components/PieceArt";
import { useRemote } from "@/hooks/useRemote";
import { getDailyPuzzle } from "@/services/puzzles";
import type { PuzzleStats } from "@/services/puzzles";
import "./DailyPuzzleCard.css";

/** Convite para o Problema do dia, com a posição de hoje em miniatura. */
export function DailyPuzzleCard({ stats }: { stats: PuzzleStats }) {
  const puzzle = useRemote(getDailyPuzzle).data;
  const status = stats.daily_solved
    ? "Resolvido hoje"
    : stats.daily_exhausted
      ? "Veja a solução"
      : "Resolva e ganhe 20 XP";
  return (
    <Link className="card row card-link" to="/problemas/hoje">
      {puzzle ? (
        <span className="daily-board" aria-hidden="true">
          <Board fen={puzzle.fen} orientation={puzzle.fen.split(" ")[1] === "b" ? "b" : "w"} />
        </span>
      ) : (
        <PieceBox piece="n" />
      )}
      <span className="grow">
        <strong className="daily-title">Problema do dia</strong>
        <span className="muted">{status}</span>
      </span>
      {stats.daily_solved && (
        <CheckCircleIcon className="is-done" size={24} weight="fill" aria-hidden="true" />
      )}
    </Link>
  );
}
