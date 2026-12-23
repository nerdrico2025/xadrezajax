import { CaretRightIcon, LightningIcon } from "@phosphor-icons/react";
import { Link } from "react-router";
import { Avatar } from "@/components/Avatar";
import { LoadError } from "@/components/LoadError";
import { useNow } from "@/hooks/useNow";
import { useRemote } from "@/hooks/useRemote";
import { arenaDate, arenaPath, arenaStatus } from "@/lib/arena";
import { PuzzlePage } from "@/screens/puzzles/PuzzlePage";
import { getArenas } from "@/services/arena";

export function Arenas() {
  const { data, error, reload } = useRemote(getArenas);
  const now = useNow(30_000);
  return (
    <PuzzlePage title="Arenas" back="/clube">
      <p className="muted">
        Partidas seguidas ao vivo entre os membros. Vale rating, e quem somar mais pontos vence.
      </p>
      {error && <LoadError message={error} onRetry={reload} />}
      {data?.upcoming.map((arena) => {
        const live = arenaStatus(arena, now) === "live";
        return (
          <Link
            key={arena.id}
            className={`card row card-link${live ? " card--highlight" : ""}`}
            to={arenaPath(arena.id)}
          >
            <span className="icon-box icon-box--accent">
              <LightningIcon size={28} weight="duotone" />
            </span>
            <span className="grow">
              <strong>{arena.name}</strong>
              <span className="small muted">
                {live ? "Agora" : arenaDate(arena.starts_at)} · {arena.time_control / 60} min
              </span>
              <span className="small muted">
                {arena.players === 1 ? "1 inscrito" : `${arena.players} inscritos`}
              </span>
            </span>
            {arena.joined && <span className="chip">Inscrito</span>}
            <CaretRightIcon size={18} className="muted" aria-hidden="true" />
          </Link>
        );
      })}
      {data && data.past.length > 0 && (
        <section className="stack">
          <h2>Últimos campeões</h2>
          {data.past.map((arena) => (
            <Link key={arena.id} className="card row card-link" to={arenaPath(arena.id)}>
              <Avatar
                name={arena.champions[0]?.name ?? ""}
                src={arena.champions[0]?.avatar ?? null}
                size={48}
              />
              <span className="grow">
                <strong>{arena.champions.map((c) => c.name).join(" e ")}</strong>
                <span className="small muted">
                  {arena.name} · {arenaDate(arena.starts_at)}
                </span>
              </span>
            </Link>
          ))}
        </section>
      )}
    </PuzzlePage>
  );
}
