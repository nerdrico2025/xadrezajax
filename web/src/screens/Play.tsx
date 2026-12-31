import { Link } from "react-router";
import { TopBar } from "@/components/Brand";
import { ModeTile } from "@/components/PieceArt";
import { useRemote } from "@/hooks/useRemote";
import { divisionName } from "@/lib/league";
import { pieceImage } from "@/lib/pieces";
import { getLeague } from "@/services/league";
import "./Play.css";

export function Play() {
  const league = useRemote(getLeague).data;
  return (
    <>
      <TopBar>
        {league && (
          <Link className="topbar-chip" to="/clube/liga">
            {divisionName(league)} {league.rating}
          </Link>
        )}
      </TopBar>
      <div className="page rise">
        <h1>Jogar</h1>
        <section className="card card--dark stack">
          <div className="row">
            <div className="grow">
              <h2>Partida rápida</h2>
              <p className="muted">Ao vivo contra outra pessoa</p>
              <p className="muted">Vale rating</p>
            </div>
            <span className="versus">
              <img src={pieceImage("w", "k")} alt="" width={84} height={84} />
              <img src={pieceImage("b", "k")} alt="" width={84} height={84} />
            </span>
          </div>
          <Link className="btn btn--accent" to="/jogar/online">
            Escolher tempo e jogar
          </Link>
        </section>
        <div className="mode-grid">
          <ModeTile to="/jogar/ia" piece="r" title="Contra a IA" note="5 níveis, sem rating" />
          <ModeTile
            to="/jogar/correspondencia"
            piece="n"
            color="b"
            title="Correspondência"
            note="Dias por lance, vale rating"
          />
          <ModeTile to="/clube/amigos" piece="b" title="Desafiar amigo" note="Partida ao vivo" />
          <ModeTile
            to="/clube/arenas"
            piece="q"
            color="b"
            title="Torneios"
            note="Entre os membros do clube"
          />
        </div>
      </div>
    </>
  );
}
