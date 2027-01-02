import { CrownSimpleIcon } from "@phosphor-icons/react";
import { useCallback, useEffect, useState } from "react";
import { Link, useParams } from "react-router";
import { Avatar } from "@/components/Avatar";
import { LoadError } from "@/components/LoadError";
import { Sheet } from "@/components/Sheet";
import { useAuth } from "@/context/AuthContext";
import { useNow } from "@/hooks/useNow";
import { useRemote } from "@/hooks/useRemote";
import { arenaDate, arenaPace, arenaPlayPath, arenaSettling, arenaStatus } from "@/lib/arena";
import { timeLeft } from "@/lib/correspondence";
import { PuzzlePage } from "@/screens/puzzles/PuzzlePage";
import { errorText } from "@/services/api";
import { getArena, joinArena, leaveArena } from "@/services/arena";
import type { ArenaDetails } from "@/services/arena";
import "@/screens/Club.css";

const REFRESH_MS = 5_000;

export function ArenaPage() {
  const id = Number(useParams().id);
  const load = useCallback(() => getArena(id), [id]);
  const { data, error, reload } = useRemote(load);
  const now = useNow(REFRESH_MS);
  // A classificação anda sozinha enquanto a arena está aberta e logo depois,
  // enquanto terminam as partidas que começaram antes do fim.
  const moving = data
    ? arenaStatus(data, now) === "live" || arenaSettling(data, now)
    : false;
  useEffect(() => {
    if (moving) reload();
  }, [now, moving, reload]);

  return (
    <PuzzlePage title={data?.name ?? "Torneio"} back="/clube/arenas">
      {error && !data && <LoadError message={error} onRetry={reload} />}
      {data && <Details arena={data} now={now} onChanged={reload} />}
    </PuzzlePage>
  );
}

/** "2,5" */
const points = (value: number) => value.toLocaleString("pt-BR");

interface DetailsProps {
  arena: ArenaDetails;
  now: number;
  onChanged: () => void;
}

function Details({ arena, now, onChanged }: DetailsProps) {
  const { user } = useAuth();
  const [busy, setBusy] = useState(false);
  const [leaving, setLeaving] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const status = arenaStatus(arena, now);
  const swiss = arena.format === "swiss";
  const closed = swiss && status === "live" && !arena.joined;

  const run = async (action: (id: number) => Promise<unknown>) => {
    setLeaving(false);
    setBusy(true);
    setError(null);
    try {
      await action(arena.id);
      onChanged();
    } catch (e) {
      setError(errorText(e));
    } finally {
      setBusy(false);
    }
  };

  return (
    <>
      <section className={`card stack${status === "live" ? " card--highlight" : ""}`}>
        <div>
          <h2>
            {status === "live" && swiss
              ? `Rodada ${Math.max(arena.round, 1)} de ${arena.rounds}`
              : status === "live"
              ? `Termina em ${timeLeft(arena.ends_at, now)}`
              : status === "upcoming"
                ? `Começa em ${timeLeft(arena.starts_at, now)}`
                : "Encerrada"}
          </h2>
          <p className="small muted">
            {arenaDate(arena.starts_at)} · {arenaPace(arena)} por jogador
          </p>
          {arenaSettling(arena, now) && (
            <p className="small muted">
              As últimas partidas ainda estão terminando. A classificação se atualiza sozinha.
            </p>
          )}
        </div>
        {closed && <p className="muted">As inscrições já encerraram.</p>}
        {status !== "over" &&
          !closed &&
          (arena.joined && arena.active ? (
            status === "live" && swiss ? (
              <Round arena={arena} now={now} />
            ) : status === "live" ? (
              <Link className="btn btn--accent" to={arenaPlayPath(arena.id)}>
                Jogar
              </Link>
            ) : (
              <p className="chip">Você está inscrito</p>
            )
          ) : arena.requires_premium ? (
            <Link className="btn btn--accent" to="/assinatura">
              <CrownSimpleIcon size={20} weight="duotone" /> Torneios no Premium
            </Link>
          ) : (
            <button type="button" className="btn btn--accent" disabled={busy} onClick={() => run(joinArena)}>
              {busy ? "Aguarde…" : arena.joined ? "Voltar ao torneio" : "Participar"}
            </button>
          ))}
        {error && (
          <p className="error" role="alert">
            {error}
          </p>
        )}
        <p className="small muted">
          {swiss
            ? "Vitória vale 1 ponto e empate, meio. A cada rodada, você joga com quem tem pontuação parecida."
            : "Vitória vale 2 pontos e empate, 1."}
        </p>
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
              {status !== "upcoming" && <span className="ranking-rating">{points(row.points)}</span>}
            </li>
          ))}
        </ol>
      </section>

      {swiss && status !== "over" && arena.joined && arena.active && (
        <button
          type="button"
          className="btn btn--ghost"
          disabled={busy}
          onClick={() => setLeaving(true)}
        >
          Sair do torneio
        </button>
      )}
      {leaving && (
        <Sheet
          title="Sair do torneio?"
          confirmLabel="Sair"
          danger
          onConfirm={() => run(leaveArena)}
          onCancel={() => setLeaving(false)}
        >
          {status === "live"
            ? "Você fica fora das próximas rodadas e mantém os pontos."
            : "Sua inscrição será cancelada."}
        </Sheet>
      )}
    </>
  );
}

/** O que o jogador faz agora na rodada do Suíço. */
function Round({ arena, now }: { arena: ArenaDetails; now: number }) {
  const { pairing } = arena;
  if (!pairing) return <p className="muted">Sua próxima partida sai na rodada seguinte.</p>;
  const { opponent } = pairing;
  if (!opponent) {
    return <p className="muted">Você folga nesta rodada e ganha 1 ponto.</p>;
  }
  if (pairing.over) {
    return <p className="muted">Sua partida acabou. Aguarde as outras para a próxima rodada.</p>;
  }
  return (
    <>
      <div className="row">
        <Avatar name={opponent.name} src={opponent.avatar} size={56} />
        <span className="grow">
          <strong>{opponent.name}</strong>
          <span className="small muted">
            Você joga de {pairing.color === "w" ? "brancas" : "pretas"}
          </span>
        </span>
      </div>
      <Link className="btn btn--accent" to={arenaPlayPath(arena.id)}>
        Jogar
      </Link>
      {!pairing.started && (
        <p className="small muted">
          Entre em {timeLeft(pairing.deadline, now)} para não perder por ausência.
        </p>
      )}
    </>
  );
}
