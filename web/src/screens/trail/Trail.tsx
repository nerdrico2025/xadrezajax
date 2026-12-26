import { CheckIcon, CrownSimpleIcon, LockSimpleIcon } from "@phosphor-icons/react";
import { useEffect, useRef } from "react";
import { Link } from "react-router";
import { LoadError } from "@/components/LoadError";
import { useRemote } from "@/hooks/useRemote";
import { lessonPath, nextLesson } from "@/lib/trail";
import { PuzzlePage } from "@/screens/puzzles/PuzzlePage";
import { getTrail } from "@/services/trail";
import type { TrailUnit } from "@/services/trail";
import "./Trail.css";

export function Trail() {
  const { data: units, error, reload } = useRemote(getTrail);
  const current = units && nextLesson(units)?.unit.id;
  return (
    <PuzzlePage title="Trilha guiada">
      {error && <LoadError message={error} onRetry={reload} />}
      {units && (
        <ol className="trail">
          {units.map((unit, i) => (
            <Unit
              key={unit.id}
              unit={unit}
              current={unit.id === current}
              firstPremium={unit.requires_premium && !units[i - 1]?.requires_premium}
            />
          ))}
        </ol>
      )}
    </PuzzlePage>
  );
}

interface UnitProps {
  unit: TrailUnit;
  current: boolean;
  firstPremium: boolean;
}

function Unit({ unit, current, firstPremium }: UnitProps) {
  const ref = useRef<HTMLLIElement>(null);
  useEffect(() => {
    if (current) ref.current?.scrollIntoView?.({ block: "center" });
  }, [current]);

  const finished = unit.done >= unit.lessons;
  const state = finished ? "done" : unit.unlocked ? "open" : "locked";
  return (
    <li ref={ref} className={`trail-unit trail-unit--${state}`}>
      <span className="trail-node">
        {finished ? (
          <CheckIcon size={28} weight="bold" aria-label="Concluído" />
        ) : unit.unlocked ? (
          `${unit.done}/${unit.lessons}`
        ) : unit.requires_premium ? (
          <CrownSimpleIcon size={26} weight="duotone" aria-label="Premium" />
        ) : (
          <LockSimpleIcon size={26} weight="duotone" aria-label="Bloqueado" />
        )}
      </span>
      <div className={current ? "card card--highlight stack" : "card stack"}>
        <div>
          <h2>{unit.name}</h2>
          <p className="small muted">{unit.tip}</p>
        </div>
        {current && (
          <Link className="btn btn--accent" to={lessonPath(unit.id, unit.done + 1)}>
            {unit.done === 0 ? "Começar" : `Continuar · lição ${unit.done + 1}`}
          </Link>
        )}
        {finished && (
          <div className="trail-repeat" role="group" aria-label={`Repetir lições de ${unit.name}`}>
            <span className="small muted">Repetir</span>
            {Array.from({ length: unit.lessons }, (_, i) => (
              <Link key={i} to={lessonPath(unit.id, i + 1)} aria-label={`Repetir a lição ${i + 1}`}>
                {i + 1}
              </Link>
            ))}
          </div>
        )}
        {firstPremium && (
          <Link className="btn btn--ghost" to="/assinatura">
            Conhecer o Premium
          </Link>
        )}
      </div>
    </li>
  );
}
