import { CrownSimpleIcon } from "@phosphor-icons/react";
import { Link } from "react-router";
import { Avatar } from "@/components/Avatar";
import { LoadError } from "@/components/LoadError";
import { useAuth } from "@/context/AuthContext";
import { useNow } from "@/hooks/useNow";
import { useRemote } from "@/hooks/useRemote";
import { timeLeft } from "@/lib/correspondence";
import { divisionImage, divisionName, signed } from "@/lib/league";
import { PuzzlePage } from "@/screens/puzzles/PuzzlePage";
import { getLeague } from "@/services/league";
import type { League } from "@/services/league";
import "@/screens/Club.css";
import "./League.css";

export function LeaguePage() {
  const { data, error, reload } = useRemote(getLeague);
  return (
    <PuzzlePage title="Liga" back="/clube">
      {error && <LoadError message={error} onRetry={reload} />}
      {data && <Details league={data} />}
    </PuzzlePage>
  );
}

function Details({ league }: { league: League }) {
  const { user } = useAuth();
  const now = useNow(60_000);
  const index = league.divisions.findIndex((d) => d.id === league.division);
  const next = league.divisions[index + 1];

  return (
    <>
      <ol className="divisions">
        {league.divisions.map((division, i) => (
          <li
            key={division.id}
            className={i > index ? "division--ahead" : undefined}
            aria-current={i === index ? "step" : undefined}
          >
            <img src={divisionImage(division.id)} alt="" width={48} height={48} />
            <strong>{division.name}</strong>
            <span className="muted">{division.min_rating > 0 && division.min_rating}</span>
          </li>
        ))}
      </ol>

      <section className="card card--highlight stack">
        <div className="row">
          <span className="grow">
            <strong>Divisão {divisionName(league)}</strong>
            <span className="small muted">
              {next && league.points_to_next !== null
                ? `Faltam ${league.points_to_next} pontos para ${next.name}`
                : "A divisão mais alta"}
            </span>
          </span>
          <span className="ranking-rating">{league.rating}</span>
        </div>
        <p className="small muted">
          {signed(league.change)} no mês · a temporada termina em {timeLeft(league.ends_at, now)}
        </p>
        {league.requires_premium ? (
          <Link className="btn btn--accent" to="/assinatura">
            <CrownSimpleIcon size={20} weight="duotone" /> Entrar na tabela com o Premium
          </Link>
        ) : (
          league.games === 0 && (
            <Link className="btn btn--accent" to="/jogar/online">
              Jogar para entrar na tabela
            </Link>
          )
        )}
      </section>

      <section className="stack">
        <h2>Tabela do mês</h2>
        {league.players.length === 0 && (
          <p className="card muted">Ninguém desta divisão jogou neste mês ainda.</p>
        )}
        <ol className="ranking">
          {league.players.map((row) => (
            <li key={row.user_id} className={row.user_id === user?.id ? "is-me" : undefined}>
              <span className="ranking-position">{row.rank}</span>
              <Avatar name={row.name} src={row.avatar} size={48} />
              <strong className="grow">{row.name}</strong>
              <span className={`small ${row.change < 0 ? "league-down" : "league-up"}`}>
                {signed(row.change)}
              </span>
              <span className="ranking-rating">{row.rating}</span>
            </li>
          ))}
        </ol>
        <p className="small muted">
          Contam as partidas de 3 a 10 min que valem rating. Você muda de divisão quando o rating
          passa do limite.
        </p>
      </section>
    </>
  );
}
