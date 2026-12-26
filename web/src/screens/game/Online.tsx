import { ArrowLeftIcon, GlobeHemisphereWestIcon } from "@phosphor-icons/react";
import { useCallback, useEffect, useState } from "react";
import { Link, useSearchParams } from "react-router";
import { Sheet } from "@/components/Sheet";
import { useAuth } from "@/context/AuthContext";
import { useOnlineGame } from "@/context/OnlineGameContext";
import { useRemote } from "@/hooks/useRemote";
import { arenaPath } from "@/lib/arena";
import { ONLINE_TIMES } from "@/lib/onlineGame";
import { getJson, setJson } from "@/lib/storage";
import { getArena } from "@/services/arena";
import { getProfile, playerCard } from "@/services/player";
import { OnlineMatch } from "./OnlineMatch";
import { OnlineOver } from "./OnlineOver";
import "./Online.css";

const TIME_KEY = "onlineTime";

export function Online() {
  const { user } = useAuth();
  const { state, connect, leave, search, cancelSearch } = useOnlineGame();
  const { phase, game, stopped, online } = state;
  const profile = useRemote(getProfile);
  const [preferred, setPreferred] = useState(() => getJson<number>(TIME_KEY) ?? 600);
  // Numa arena, o tempo é o dela.
  const [params] = useSearchParams();
  const arenaId = game?.arenaId ?? (Number(params.get("arena")) || null);
  const loadArena = useCallback(
    () => (arenaId ? getArena(arenaId) : Promise.resolve(null)),
    [arenaId]
  );
  const arena = useRemote(loadArena).data;
  const seconds = arena?.time_control ?? preferred;
  const swiss = arena?.format === "swiss";
  const rival = arena?.pairing?.opponent?.name;
  const [limitSeen, setLimitSeen] = useState(false);

  useEffect(() => {
    connect();
    return leave;
    // Só ao entrar e ao sair da tela; `leave` muda a cada estado da partida.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const start = () => {
    setLimitSeen(false);
    if (!arenaId) setJson(TIME_KEY, seconds);
    connect();
    search({
      ...playerCard(user!, profile.data, seconds),
      time_control: seconds,
      ...(arenaId && { arena_id: arenaId }),
    });
  };

  if (phase === "playing" && game) return <OnlineMatch game={game} />;
  if (phase === "ready" && game?.result) {
    return <OnlineOver game={game} result={game.result} onPlayAgain={swiss ? null : start} />;
  }

  if (phase === "searching") {
    return (
      <main className="page page--full online-search">
        <span className="online-pulse">
          <GlobeHemisphereWestIcon size={72} weight="duotone" />
        </span>
        <h1>{rival ? `Esperando ${rival}` : "Procurando adversário"}</h1>
        <p className="muted" role="status">
          {online ? `${seconds / 60} min · vale rating` : "Sem conexão. Tentando de novo…"}
        </p>
        <button type="button" className="btn btn--ghost" onClick={cancelSearch}>
          Cancelar
        </button>
      </main>
    );
  }

  const connecting = phase === "connecting";
  const back = arenaId ? arenaPath(arenaId) : "/jogar";
  return (
    <main className="page page--full">
      <div className="page-head">
        <Link className="icon-btn" to={back} aria-label="Voltar">
          <ArrowLeftIcon size={22} />
        </Link>
        <h1>{arenaId ? (arena?.name ?? "Arena") : "Partida rápida"}</h1>
      </div>

      {stopped?.code === "nobody" && !arenaId ? (
        <section className="card stack" role="status">
          <h2>Ninguém apareceu agora</h2>
          <p className="muted">Tente de novo daqui a pouco ou jogue contra a IA.</p>
          <Link className="btn btn--ghost" to="/jogar/ia">
            Jogar contra a IA
          </Link>
        </section>
      ) : (
        stopped &&
        stopped.code !== "daily_limit_reached" && (
          <p className="error" role="alert">
            {stopped.message ||
              (swiss ? "Seu adversário não apareceu. O ponto é seu." : "A arena terminou.")}
          </p>
        )
      )}

      {arenaId && (
        <p className="muted">
          {swiss
            ? rival && `Rodada ${arena.round}: você joga com ${rival}.`
            : "Você joga com quem estiver na arena."}{" "}
          São {seconds / 60} min por jogador. Vale rating.
        </p>
      )}
      {!arenaId && (
        <section className="stack">
          <h2>Tempo por jogador</h2>
          <div className="choices">
            {ONLINE_TIMES.map((time) => (
              <button
                key={time}
                type="button"
                className="choice"
                aria-pressed={seconds === time}
                onClick={() => setPreferred(time)}
              >
                {time / 60} min
              </button>
            ))}
          </div>
          <p className="small muted">
            Se já houver alguém esperando, vale o tempo que essa pessoa escolheu.
          </p>
        </section>
      )}

      <button
        type="button"
        className="btn btn--accent online-start"
        disabled={connecting || (arenaId !== null && !arena)}
        onClick={start}
      >
        {connecting ? "Conectando…" : swiss ? "Entrar na partida" : "Procurar adversário"}
      </button>
      {connecting && !online && (
        <p className="small muted" role="status">
          Se demorar, confira sua internet.
        </p>
      )}

      {stopped?.code === "daily_limit_reached" && !limitSeen && (
        <Sheet
          title="Limite de hoje atingido"
          confirmLabel="Entendi"
          onConfirm={() => setLimitSeen(true)}
          onCancel={() => setLimitSeen(true)}
        >
          Você já usou as partidas com relógio do plano grátis de hoje. Contra a IA, sem tempo,
          continua liberado. <Link to="/assinatura">Conhecer o Premium</Link>
        </Sheet>
      )}
    </main>
  );
}
