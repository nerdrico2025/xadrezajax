import { Link } from "react-router";
import { LoadError } from "@/components/LoadError";
import { useRemote } from "@/hooks/useRemote";
import { LEGENDS } from "@/lib/legends";
import { legendPath } from "@/lib/trail";
import { PuzzlePage } from "@/screens/puzzles/PuzzlePage";
import { getLegends } from "@/services/trail";
import "./Legends.css";

const STEPS = ["Escolha a lenda", "Treine o estilo", "Jogue contra ela"];

export function Legends() {
  const { data, error, reload } = useRemote(getLegends);
  return (
    <PuzzlePage title="Lendas">
      <ol className="legend-steps">
        {STEPS.map((step, i) => (
          <li key={step}>
            <span className="legend-step">{i + 1}</span>
            {step}
          </li>
        ))}
      </ol>
      {error && <LoadError message={error} onRetry={reload} />}
      {LEGENDS.map((legend) => {
        const progress = data?.find((u) => u.id === legend.id);
        return (
          <Link key={legend.id} className="card row card-link" to={legendPath(legend.id)}>
            <img className="avatar" src={legend.image} alt="" width={72} height={72} />
            <span className="grow">
              <strong>{legend.name}</strong>
              <span className="small muted">{legend.style}</span>
            </span>
            {progress && (
              <span className="chip">
                {progress.done} de {progress.lessons}
              </span>
            )}
          </Link>
        );
      })}
    </PuzzlePage>
  );
}
