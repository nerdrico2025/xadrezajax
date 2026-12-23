import { Link } from "react-router";
import { useRemote } from "@/hooks/useRemote";
import { PHASES, phasePath } from "@/lib/phases";
import { getPhases } from "@/services/trail";

/** Quanto o jogador já treinou de cada fase da partida. */
export function PhasesCard() {
  const phases = useRemote(getPhases).data;
  if (!phases) return null;
  return (
    <section className="card stack">
      <h2>Treino por fase</h2>
      {PHASES.map(({ id, name }) => {
        const total = phases[id].reduce((sum, unit) => sum + unit.lessons, 0);
        const done = phases[id].reduce((sum, unit) => sum + Math.min(unit.done, unit.lessons), 0);
        return (
          <Link key={id} className="phase-row" to={phasePath(id)}>
            <span className="row">
              <strong className="grow">{name}</strong>
              <span className="small muted">
                {done} de {total} lições
              </span>
            </span>
            <span className="progress">
              <span style={{ width: `${(done / total) * 100}%` }} />
            </span>
          </Link>
        );
      })}
    </section>
  );
}
