import { Link } from "react-router";
import { LoadError } from "@/components/LoadError";
import { useRemote } from "@/hooks/useRemote";
import { getDailyPuzzle } from "@/services/puzzles";
import { PuzzleBoard } from "./PuzzleBoard";
import { PuzzlePage } from "./PuzzlePage";

export function DailyPuzzle() {
  const daily = useRemote(getDailyPuzzle);
  const puzzle = daily.data;

  return (
    <PuzzlePage title="Problema do dia">
      {daily.error && <LoadError message={daily.error} onRetry={daily.reload} />}
      {puzzle && (
        <PuzzleBoard
          key={puzzle.id}
          puzzle={puzzle}
          initialStatus={
            puzzle.already_solved ? "solved" : puzzle.exhausted ? "exhausted" : "playing"
          }
          attemptsLeft={puzzle.attempts_left}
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
