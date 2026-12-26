import { ArrowLeftIcon, FlagIcon } from "@phosphor-icons/react";
import { useCallback, useEffect, useState } from "react";
import type { ReactNode } from "react";
import { Link, useParams } from "react-router";
import { Avatar } from "@/components/Avatar";
import { Board } from "@/components/Board";
import { LoadError } from "@/components/LoadError";
import { Sheet } from "@/components/Sheet";
import { useAuth } from "@/context/AuthContext";
import { useRemote } from "@/hooks/useRemote";
import { capturedBy, opposite, replay } from "@/lib/aiGame";
import type { PlayerColor } from "@/lib/aiLevels";
import { daysLabel, isMyMove, outcomeOf, timeLeft } from "@/lib/correspondence";
import { END_REASONS, END_TITLES } from "@/lib/onlineGame";
import { toUci } from "@/lib/puzzle";
import { playSound } from "@/lib/sound";
import { errorText } from "@/services/api";
import { getCorrespondence, resignCorrespondence, sendMove } from "@/services/correspondence";
import type { CorrespondenceGame as Game } from "@/services/correspondence";
import type { UciMove } from "@/services/engine";
import { getProfile } from "@/services/player";
import { MoveList, PlayerRow } from "../game/MatchParts";
import "../game/AiGame.css";
import "./Correspondence.css";

const LIST = "/jogar/correspondencia";
/** Com a partida aberta, confere se o adversário já jogou. */
const POLL_MS = 20_000;

export function CorrespondenceGame() {
  const id = Number(useParams().id);
  return <Match key={id} id={id} />;
}

function Match({ id }: { id: number }) {
  const { user } = useAuth();
  const profile = useRemote(getProfile);
  const [loaded, setLoaded] = useState<{ game: Game; at: number } | null>(null);
  const [loadError, setLoadError] = useState<string | null>(null);
  /** Lance escolhido, ainda não enviado: com dias para pensar, ele é confirmado. */
  const [draft, setDraft] = useState<UciMove | null>(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [resigning, setResigning] = useState(false);

  const show = useCallback((game: Game) => {
    setLoaded({ game, at: Date.now() });
    setLoadError(null);
  }, []);
  const load = useCallback(
    () => getCorrespondence(id).then(show, (e) => setLoadError(errorText(e))),
    [id, show]
  );

  useEffect(() => {
    load();
  }, [load]);

  const waiting = loaded?.game.status === "active" && !loaded.game.is_my_turn;
  useEffect(() => {
    if (!waiting) return;
    const timer = setInterval(() => !document.hidden && load(), POLL_MS);
    const onVisible = () => !document.hidden && load();
    document.addEventListener("visibilitychange", onVisible);
    return () => {
      clearInterval(timer);
      document.removeEventListener("visibilitychange", onVisible);
    };
  }, [waiting, load]);

  if (!loaded || !loaded.game.my_color) {
    return (
      <main className="page page--full">
        <div className="page-head">
          <Link className="icon-btn" to={LIST} aria-label="Voltar">
            <ArrowLeftIcon size={22} />
          </Link>
          <h1>Correspondência</h1>
        </div>
        {loadError && <LoadError message={loadError} onRetry={load} />}
        {loaded && <p className="card muted">Este desafio ainda não foi aceito.</p>}
      </main>
    );
  }

  const { game, at } = loaded;
  const myColor = loaded.game.my_color;
  const { opponent } = game;
  const chess = replay(game.moves);
  if (draft) chess.move(draft);
  const history = chess.history({ verbose: true });
  const myMove = isMyMove(game);
  const left = game.current_deadline ? timeLeft(game.current_deadline, at) : "";

  const run = async (action: () => Promise<Game>) => {
    setBusy(true);
    setError(null);
    try {
      show(await action());
    } catch (e) {
      setError(errorText(e));
      // A posição pode ter mudado em outro aparelho.
      load();
    }
    setDraft(null);
    setBusy(false);
  };

  const row = (color: PlayerColor, name: string, avatar: string | null, status: ReactNode) => (
    <PlayerRow color={color} captured={capturedBy(history, color)} clock={null}>
      <Avatar name={name} src={avatar} size={52} ring={color === myColor} />
      <span className="grow">
        <strong>{name}</strong>
        <span className="small muted">{status}</span>
      </span>
    </PlayerRow>
  );

  const active = game.status === "active";
  return (
    <main className="match">
      <header className="row match-head">
        <Link className="icon-btn" to={LIST} aria-label="Voltar às partidas">
          <ArrowLeftIcon size={22} />
        </Link>
        <span className="match-kind">
          {daysLabel(game.time_control_days)} por lance · vale rating
        </span>
        {active && (
          <button
            type="button"
            className="match-action"
            disabled={busy}
            onClick={() => setResigning(true)}
          >
            <FlagIcon size={16} weight="duotone" /> Desistir
          </button>
        )}
      </header>

      {row(
        opposite(myColor),
        opponent.full_name,
        opponent.avatar,
        active && !myMove ? `Ainda tem ${left}` : `Rating ${opponent.rating}`
      )}
      <div className="match-board">
        <Board
          fen={chess.fen()}
          orientation={myColor}
          lastMove={history.at(-1)}
          onMove={(move) => {
            playSound("move");
            setError(null);
            setDraft(move);
          }}
          disabled={!myMove || draft !== null || busy}
        />
      </div>
      {row(
        myColor,
        user?.full_name ?? "",
        profile.data?.avatar ?? null,
        myMove ? `Sua vez · você tem ${left}` : ""
      )}

      {error && (
        <p className="error" role="alert">
          {error}
        </p>
      )}
      {draft && (
        <div className="two-buttons">
          <button
            type="button"
            className="btn btn--ghost"
            disabled={busy}
            onClick={() => setDraft(null)}
          >
            Desfazer
          </button>
          <button
            type="button"
            className="btn btn--accent"
            disabled={busy}
            onClick={() => run(() => sendMove(id, toUci(draft)))}
          >
            {busy ? "Enviando…" : "Enviar lance"}
          </button>
        </div>
      )}
      {game.status === "finished" && (
        <section className="card match-result" role="status">
          <h2>{END_TITLES[outcomeOf(game)]}</h2>
          <p className="muted">{END_REASONS[game.termination]}</p>
        </section>
      )}
      <MoveList moves={game.moves} />

      {resigning && (
        <Sheet
          title="Desistir da partida?"
          confirmLabel="Desistir"
          danger
          onConfirm={() => {
            setResigning(false);
            run(() => resignCorrespondence(id));
          }}
          onCancel={() => setResigning(false)}
        >
          Conta como derrota e muda o seu rating.
        </Sheet>
      )}
    </main>
  );
}
