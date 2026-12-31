import { CaretRightIcon } from "@phosphor-icons/react";
import { Link } from "react-router";
import { useRemote } from "@/hooks/useRemote";
import { divisionImage, divisionName } from "@/lib/league";
import { getLeague } from "@/services/league";
import "./Xp.css";

/** Atalho para a Liga, com a divisão e a posição. */
export function LeagueCard() {
  const { data } = useRemote(getLeague);
  if (!data) return null;
  return (
    <Link className="card row card-link" to="/clube/liga">
      <img className="piece-tile" src={divisionImage(data.division)} alt="" width={52} height={52} />
      <span className="grow">
        <strong>Liga {divisionName(data)}</strong>
        <span className="small muted">
          {data.position ? `${data.position}º lugar · ` : ""}rating {data.rating}
        </span>
      </span>
      <CaretRightIcon size={18} className="muted" aria-hidden="true" />
    </Link>
  );
}

/** A mesma informação em meio cartão, para o Início. */
export function LeagueTile() {
  const { data } = useRemote(getLeague);
  if (!data) return null;
  return (
    <Link className="card card-link stat-tile" to="/clube/liga">
      <span className="label">Liga {divisionName(data)}</span>
      <span className="stat">
        <strong>{data.rating}</strong> rating
      </span>
      <span className="row stat-foot small muted">
        <img src={divisionImage(data.division)} alt="" width={34} height={34} />
        {data.position ? `${data.position}º lugar` : "Fora da tabela"}
      </span>
    </Link>
  );
}
