import { CrownSimpleIcon } from "@phosphor-icons/react";
import { useCallback, useState } from "react";
import { Link } from "react-router";
import { LoadError } from "@/components/LoadError";
import { useRemote } from "@/hooks/useRemote";
import { ApiError } from "@/services/api";
import { getProfile } from "@/services/player";
import { difficultyForRating, getNextPuzzle } from "@/services/puzzles";
import type { Puzzle } from "@/services/puzzles";
import { PuzzleBoard } from "./PuzzleBoard";
import { PuzzlePage } from "./PuzzlePage";

/** O próximo problema, ou "locked" para quem não tem o plano pago. */
async function loadNext(): Promise<Puzzle | "locked"> {
  const { ratings } = await getProfile();
  try {
    return await getNextPuzzle(difficultyForRating(ratings.blitz.rating));
  } catch (e) {
    if (e instanceof ApiError && e.code === "training_requires_premium") return "locked";
    throw e;
  }
}

export function PuzzleTraining() {
  // Cada rodada remonta a sessão, mesmo se o servidor repetir um problema.
  const [round, setRound] = useState(0);
  const nextRound = useCallback(() => setRound((n) => n + 1), []);
  return (
    <PuzzlePage title="Treino">
      <Round key={round} onNext={nextRound} />
    </PuzzlePage>
  );
}

function Round({ onNext }: { onNext: () => void }) {
  const { data, error, reload } = useRemote(loadNext);
  if (error) return <LoadError message={error} onRetry={reload} />;
  if (!data) return null;
  if (data === "locked") {
    return (
      <section className="card card--highlight stack">
        <div className="row">
          <span className="icon-box icon-box--accent">
            <CrownSimpleIcon size={28} weight="duotone" />
          </span>
          <div className="grow">
            <h2>Treino é do plano Premium</h2>
            <p className="small muted">O Problema do dia continua grátis, todo dia.</p>
          </div>
        </div>
        <Link className="btn btn--accent" to="/assinatura">
          Conhecer o Premium
        </Link>
        <Link className="btn btn--ghost" to="/problemas/hoje">
          Ir para o Problema do dia
        </Link>
      </section>
    );
  }
  return (
    <PuzzleBoard
      puzzle={data}
      attemptsLeft={null}
      next={
        <button type="button" className="btn verdict-btn" onClick={onNext}>
          Próximo problema
        </button>
      }
    />
  );
}
