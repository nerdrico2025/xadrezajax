import { Link } from "react-router";
import { LoadError } from "@/components/LoadError";
import { useRemote } from "@/hooks/useRemote";
import { getDailyPuzzle } from "@/services/puzzles";
import { PuzzleBoard } from "./PuzzleBoard";
import { PuzzlePage } from "./PuzzlePage";

export function DailyPuzzle() {
  const daily = useRemote(getDailyPuzzle);
  const puzzle = daily.data;
  const open = puzzle && !puzzle.already_solved && !puzzle.exhausted;

  return (
    <PuzzlePage
      title="Problema do dia"
      back="/"
      aside={open && <span className="topbar-chip">+20 XP</span>}
    >
      {daily.error && <LoadError message={daily.error} onRetry={daily.reload} />}
      {puzzle && (
        <PuzzleBoard
          key={puzzle.id}
          puzzle={puzzle}
          initialStatus={
            puzzle.already_solved ? "solved" : puzzle.exhausted ? "exhausted" : "playing"
          }
          attemptsLeft={puzzle.attempts_left}
          skip={
            <Link className="centered" to="/">
              Agora não, voltar ao Início
            </Link>
          }
          next={
            <>
              <span>Amanhã tem outro.</span>
              <Link className="btn verdict-btn" to="/">
                Voltar ao Início
              </Link>
            </>
          }
        />
      )}
    </PuzzlePage>
  );
}
