import { Link } from "react-router";
import { PieceBox } from "@/components/PieceArt";
import { useRemote } from "@/hooks/useRemote";
import { nextLesson } from "@/lib/trail";
import { getTrail } from "@/services/trail";

/** Atalho para a trilha, com a próxima lição. */
export function TrailCard() {
  const { data: units } = useRemote(getTrail);
  const next = units && nextLesson(units);
  return (
    <Link className="card card--highlight row card-link" to="/treinar/trilha">
      <PieceBox piece="p" />
      <span className="grow">
        <strong>Trilha guiada</strong>
        <span className="small muted">
          {next
            ? `${next.unit.name} · lição ${next.lesson} de ${next.unit.lessons}`
            : "Um tema de cada vez"}
        </span>
      </span>
    </Link>
  );
}
