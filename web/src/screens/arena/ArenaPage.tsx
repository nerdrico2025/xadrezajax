import { CrownSimpleIcon } from "@phosphor-icons/react";
import { useCallback, useEffect, useState } from "react";
import { Link, useParams } from "react-router";
import { Avatar } from "@/components/Avatar";
import { LoadError } from "@/components/LoadError";
import { useAuth } from "@/context/AuthContext";
import { useNow } from "@/hooks/useNow";
import { useRemote } from "@/hooks/useRemote";
import { arenaDate, arenaPlayPath, arenaStatus } from "@/lib/arena";
import { timeLeft } from "@/lib/correspondence";
import { PuzzlePage } from "@/screens/puzzles/PuzzlePage";
import { errorText } from "@/services/api";
import { getArena, joinArena } from "@/services/arena";
import type { ArenaDetails } from "@/services/arena";
import "@/screens/Club.css";

const REFRESH_MS = 15_000;

export function ArenaPage() {
  const id = Number(useParams().id);
  const load = useCallback(() => getArena(id), [id]);
  const { data, error, reload } = useRemote(load);
  const now = useNow(REFRESH_MS);
  const live = data ? arenaStatus(data, now) === "live" : false;
  // A classificação anda sozinha enquanto a arena está aberta.
  useEffect(() => {
    if (live) reload();
  }, [now, live, reload]);

  return (
    <PuzzlePage title={data?.name ?? "Arena"} back="/clube/arenas">
      {error && !data && <LoadError message={error} onRetry={reload} />}
      {data && <Details arena={data} now={now} onJoined={reload} />}
    </PuzzlePage>
  );
}

interface DetailsProps {
  arena: ArenaDetails;
  now: number;
  onJoined: () => void;
}

function Details({ arena, now, onJoined }: DetailsProps) {
  const { user } = useAuth();
  const [joining, setJoining] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const status = arenaStatus(arena, now);

  const join = async () => {
    setJoining(true);
    setError(null);
    try {
      await joinArena(arena.id);
      onJoined();
    } catch (e) {
      setError(errorText(e));
    } finally {
      setJoining(false);
    }
  };

  return (
    <>
      <section className={`card stack${status === "live" ? " card--highlight" : ""}`}>
        <div>
          <h2>
            {status === "live"
              ? `Termina em ${timeLeft(arena.ends_at, now)}`
              : status === "upcoming"
                ? `Começa em ${timeLeft(arena.starts_at, now)}`
                : "Encerrada"}
          </h2>
          <p className="small muted">
            {arenaDate(arena.starts_at)} · {arena.time_control / 60} min por jogador
          </p>
        </div>
        {status !== "over" &&
          (arena.joined ? (
            status === "live" ? (
              <Link className="btn btn--accent" to={arenaPlayPath(arena.id)}>
                Jogar
              </Link>
            ) : (
              <p className="chip">Você está inscrito</p>
            )
          ) : arena.requires_premium ? (
            <Link className="btn btn--accent" to="/assinatura">
              <CrownSimpleIcon size={20} weight="duotone" /> Arenas no Premium
            </Link>
          ) : (
            <button type="button" className="btn btn--accent" disabled={joining} onClick={join}>
              {joining ? "Aguarde…" : "Participar"}
            </button>
          ))}
        {error && (
          <p className="error" role="alert">
            {error}
          </p>
        )}
        <p className="small muted">Vitória vale 2 pontos e empate, 1.</p>
      </section>

      <section className="stack">
        <h2>{status === "upcoming" ? "Inscritos" : "Classificação"}</h2>
        {arena.standings.length === 0 && (
          <p className="card muted">
            {status === "over" ? "Ninguém participou." : "Seja a primeira pessoa a entrar."}
          </p>
        )}
        <ol className="ranking">
          {arena.standings.map((row) => (
            <li key={row.user_id} className={row.user_id === user?.id ? "is-me" : undefined}>
              {status !== "upcoming" && <span className="ranking-position">{row.rank}</span>}
              <Avatar name={row.name} src={row.avatar} size={48} />
              <span className="grow">
                <strong>{row.name}</strong>
                {status !== "upcoming" && (
                  <span className="small muted">
                    {row.games === 1 ? "1 partida" : `${row.games} partidas`}
                  </span>
                )}
              </span>
              {status !== "upcoming" && <span className="ranking-rating">{row.points}</span>}
            </li>
          ))}
        </ol>
      </section>
    </>
  );
}
