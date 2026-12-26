import { PathIcon } from "@phosphor-icons/react";
import { Link } from "react-router";
import { useRemote } from "@/hooks/useRemote";
import { nextLesson } from "@/lib/trail";
import { getTrail } from "@/services/trail";

/** Atalho para a trilha, com a próxima lição. */
export function TrailCard() {
  const { data: units } = useRemote(getTrail);
  const next = units && nextLesson(units);
  return (
    <Link className="card card--highlight row card-link" to="/treinar/trilha">
      <span className="icon-box icon-box--accent">
        <PathIcon size={28} weight="duotone" />
      </span>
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
