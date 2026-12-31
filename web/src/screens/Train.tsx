import { LockSimpleIcon } from "@phosphor-icons/react";
import { Link } from "react-router";
import { TopBar } from "@/components/Brand";
import { PieceBox } from "@/components/PieceArt";
import { DailyPuzzleCard } from "@/components/DailyPuzzleCard";
import { MistakesCard } from "@/components/MistakesCard";
import { TrailCard } from "@/components/TrailCard";
import { LoadError } from "@/components/LoadError";
import { useRemote } from "@/hooks/useRemote";
import { LEGENDS } from "@/lib/legends";
import { getPuzzleStats } from "@/services/puzzles";

export function Train() {
  const { data: stats, error, reload } = useRemote(getPuzzleStats);

  return (
    <>
      <TopBar />
      <div className="page rise">
        <h1>Treinar</h1>
        <TrailCard />
        <MistakesCard />
        <Link className="card row card-link" to="/treinar/lendas">
          <img className="avatar" src={LEGENDS[0].image} alt="" width={52} height={52} />
          <span className="grow">
            <strong>Lendas</strong>
            <span className="small muted">Treine e jogue no estilo de Tal, Morphy e outros</span>
          </span>
        </Link>
        <Link className="card row card-link" to="/treinar/fases">
          <PieceBox piece="r" />
          <span className="grow">
            <strong>Fases</strong>
            <span className="small muted">Abertura, meio-jogo e finais</span>
          </span>
        </Link>
        {error && <LoadError message={error} onRetry={reload} />}
        {stats && (
          <>
            <DailyPuzzleCard stats={stats} />
            <Link className="card row card-link" to="/problemas/treino">
              <PieceBox piece="q" />
              <span className="grow">
                <strong>Treino de problemas</strong>
                <span className="small muted">
                  {stats.training_unlocked
                    ? `Sem limite · ${stats.solved} resolvidos`
                    : "Sem limite, no plano Premium"}
                </span>
              </span>
              {!stats.training_unlocked && (
                <LockSimpleIcon size={22} weight="duotone" aria-hidden="true" />
              )}
            </Link>
          </>
        )}
      </div>
    </>
  );
}
