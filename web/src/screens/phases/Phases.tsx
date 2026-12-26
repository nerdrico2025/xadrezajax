import { CaretRightIcon, CheckCircleIcon, CrownSimpleIcon } from "@phosphor-icons/react";
import { Link, Navigate, useParams } from "react-router";
import { LoadError } from "@/components/LoadError";
import { useRemote } from "@/hooks/useRemote";
import { PHASES, phaseLessonPath, phasePath } from "@/lib/phases";
import { PuzzlePage } from "@/screens/puzzles/PuzzlePage";
import { getPhases } from "@/services/trail";
import type { TrailUnit } from "@/services/trail";
import "./Phases.css";

const GROUPS: { kind: TrailUnit["kind"]; title: string }[] = [
  { kind: "opening", title: "Linhas para conhecer" },
  { kind: "endgame", title: "Vença a IA neste final" },
  { kind: "puzzles", title: "Tática" },
];

export function Phases() {
  const { phase } = useParams();
  const { data, error, reload } = useRemote(getPhases);
  const current = PHASES.find((p) => p.id === phase);
  if (!current) return <Navigate to={phasePath(PHASES[0].id)} replace />;
  const units = data?.[current.id];

  return (
    <PuzzlePage title="Fases">
      <nav className="choices" aria-label="Fase da partida">
        {PHASES.map(({ id, name }) => (
          <Link
            key={id}
            className="choice"
            to={phasePath(id)}
            replace
            aria-current={id === current.id ? "page" : undefined}
          >
            {name}
          </Link>
        ))}
      </nav>
      {error && <LoadError message={error} onRetry={reload} />}
      {units &&
        GROUPS.map(({ kind, title }) => {
          const group = units.filter((u) => u.kind === kind);
          if (group.length === 0) return null;
          return (
            <section key={kind} className="stack">
              {group.length < units.length && <h2>{title}</h2>}
              {group.map((unit) => (
                <UnitCard key={unit.id} phase={current.id} unit={unit} />
              ))}
            </section>
          );
        })}
    </PuzzlePage>
  );
}

function UnitCard({ phase, unit }: { phase: string; unit: TrailUnit }) {
  const finished = unit.done >= unit.lessons;
  const to = unit.requires_premium
    ? "/assinatura"
    : phaseLessonPath(phase, unit.id, finished ? 1 : unit.done + 1);
  return (
    <Link className="card row card-link" to={to}>
      <span className="grow">
        <strong>{unit.name}</strong>
        <span className="small muted">{unit.tip}</span>
      </span>
      {unit.lessons > 1 && !finished && (
        <span className="chip">
          {unit.done} de {unit.lessons}
        </span>
      )}
      {finished ? (
        <CheckCircleIcon size={26} weight="fill" className="phase-done" aria-label="Concluído" />
      ) : unit.requires_premium ? (
        <CrownSimpleIcon size={24} weight="duotone" className="phase-premium" aria-label="Premium" />
      ) : (
        <CaretRightIcon size={18} className="muted" aria-hidden="true" />
      )}
    </Link>
  );
}
