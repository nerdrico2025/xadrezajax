import { CheckCircleIcon, CrownSimpleIcon, SwordIcon } from "@phosphor-icons/react";
import { Link, Navigate, useParams } from "react-router";
import { LoadError } from "@/components/LoadError";
import { useRemote } from "@/hooks/useRemote";
import { legendById } from "@/lib/legends";
import type { Legend } from "@/lib/legends";
import { legendLessonPath } from "@/lib/trail";
import { PuzzlePage } from "@/screens/puzzles/PuzzlePage";
import { getLegends } from "@/services/trail";
import type { TrailUnit } from "@/services/trail";
import "./Legends.css";

export function LegendPage() {
  const legend = legendById(useParams().id);
  return legend ? <Details legend={legend} /> : <Navigate to="/treinar/lendas" replace />;
}

function Details({ legend }: { legend: Legend }) {
  const { data, error, reload } = useRemote(getLegends);
  const unit = data?.find((u) => u.id === legend.id);
  return (
    <PuzzlePage title={legend.name} back="/treinar/lendas">
      <div className="legend-hero">
        <img className="avatar" src={legend.image} alt="" width={168} height={168} />
        <strong>{legend.style}</strong>
        <p className="muted">{legend.about}</p>
      </div>
      <section className="card stack">
        <h2>O que você vai treinar</h2>
        <ul className="legend-trains">
          {legend.trains.map((item) => (
            <li key={item}>
              <CheckCircleIcon size={22} weight="duotone" aria-hidden="true" /> {item}
            </li>
          ))}
        </ul>
      </section>
      {error && <LoadError message={error} onRetry={reload} />}
      {unit && <Lessons unit={unit} />}
      <Link className="btn btn--ghost" to={`/jogar/ia?lenda=${legend.id}`}>
        <SwordIcon size={20} weight="duotone" /> Jogar contra o bot
      </Link>
      <p className="small muted legend-note">
        O bot é a nossa IA jogando no estilo da lenda. Não vale rating nem Campanha.
      </p>
    </PuzzlePage>
  );
}

function Lessons({ unit }: { unit: TrailUnit }) {
  const next = unit.done + 1;
  const finished = unit.done >= unit.lessons;
  return (
    <>
      <div className="legend-lessons" role="group" aria-label="Lições">
        {Array.from({ length: unit.lessons }, (_, i) => i + 1).map((n) =>
          n <= unit.done ? (
            <Link
              key={n}
              className="legend-lesson legend-lesson--done"
              to={legendLessonPath(unit.id, n)}
              aria-label={`Repetir a lição ${n}`}
            >
              {n}
            </Link>
          ) : (
            <span key={n} className="legend-lesson">
              {n}
            </span>
          )
        )}
      </div>
      {finished ? (
        <p className="muted legend-note">Lições concluídas. Toque num número para repetir.</p>
      ) : unit.requires_premium ? (
        <Link className="btn btn--accent" to="/assinatura">
          <CrownSimpleIcon size={20} weight="duotone" /> Mais lições no Premium
        </Link>
      ) : (
        <Link className="btn btn--accent" to={legendLessonPath(unit.id, next)}>
          {unit.done === 0 ? "Fazer as lições" : `Continuar · lição ${next}`}
        </Link>
      )}
    </>
  );
}
