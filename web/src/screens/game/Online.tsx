import { ArrowLeftIcon, GlobeHemisphereWestIcon } from "@phosphor-icons/react";
import { useEffect, useState } from "react";
import { Link } from "react-router";
import { Sheet } from "@/components/Sheet";
import { useAuth } from "@/context/AuthContext";
import { useOnlineGame } from "@/context/OnlineGameContext";
import { useRemote } from "@/hooks/useRemote";
import { ONLINE_TIMES, modalityFor } from "@/lib/onlineGame";
import { getJson, setJson } from "@/lib/storage";
import { avatarUrl, getProfile } from "@/services/player";
import { OnlineMatch } from "./OnlineMatch";
import { OnlineOver } from "./OnlineOver";
import "./Online.css";

const TIME_KEY = "onlineTime";

export function Online() {
  const { user } = useAuth();
  const { state, connect, release, search, cancelSearch } = useOnlineGame();
  const { phase, game, stopped, online } = state;
  const profile = useRemote(getProfile);
  const [seconds, setSeconds] = useState(() => getJson<number>(TIME_KEY) ?? 600);
  const [limitSeen, setLimitSeen] = useState(false);

  useEffect(() => {
    connect();
    return release;
    // Só ao entrar e ao sair da tela; `release` muda a cada estado da partida.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const start = () => {
    setLimitSeen(false);
    setJson(TIME_KEY, seconds);
    connect();
    search({
      full_name: user?.full_name,
      username: user?.username,
      rating: profile.data?.ratings[modalityFor(seconds)].rating ?? user?.rating,
      avatar: avatarUrl(profile.data?.avatar ?? null),
      time_control: seconds,
    });
  };

  if (phase === "playing" && game) return <OnlineMatch game={game} />;
  if (phase === "ready" && game?.result) {
    return <OnlineOver game={game} result={game.result} onPlayAgain={start} />;
  }

  if (phase === "searching") {
    return (
      <main className="page page--full online-search">
        <span className="online-pulse">
          <GlobeHemisphereWestIcon size={72} weight="duotone" />
        </span>
        <h1>Procurando adversário</h1>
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
  return (
    <main className="page page--full">
      <div className="page-head">
        <Link className="icon-btn" to="/jogar" aria-label="Voltar">
          <ArrowLeftIcon size={22} />
        </Link>
        <h1>Partida rápida</h1>
      </div>

      {stopped?.code === "nobody" ? (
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
            {stopped.message}
          </p>
        )
      )}

      <section className="stack">
        <h2>Tempo por jogador</h2>
        <div className="choices">
          {ONLINE_TIMES.map((time) => (
            <button
              key={time}
              type="button"
              className="choice"
              aria-pressed={seconds === time}
              onClick={() => setSeconds(time)}
            >
              {time / 60} min
            </button>
          ))}
        </div>
        <p className="small muted">
          Se já houver alguém esperando, vale o tempo que essa pessoa escolheu.
        </p>
      </section>

      <button
        type="button"
        className="btn btn--accent online-start"
        disabled={connecting}
        onClick={start}
      >
        {connecting ? "Conectando…" : "Procurar adversário"}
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
