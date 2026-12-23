import { ArrowLeftIcon, HourglassMediumIcon } from "@phosphor-icons/react";
import { useState } from "react";
import type { ReactNode } from "react";
import { Link } from "react-router";
import { Avatar } from "@/components/Avatar";
import { LoadError } from "@/components/LoadError";
import { NotificationsCard } from "@/components/NotificationsCard";
import { useRemote } from "@/hooks/useRemote";
import { daysLabel, isChallengeToMe, isMyMove, outcomeOf, timeLeft } from "@/lib/correspondence";
import { END_REASONS, END_TITLES } from "@/lib/onlineGame";
import { errorText } from "@/services/api";
import {
  answerChallenge,
  cancelChallenge,
  getWaitingDays,
  isGameLimit,
  leaveQueue,
  listCorrespondence,
} from "@/services/correspondence";
import type { CorrespondenceGame } from "@/services/correspondence";
import "./Correspondence.css";

const load = async () => {
  const [games, waiting] = await Promise.all([listCorrespondence(), getWaitingDays()]);
  return { games, waiting, now: Date.now() };
};

const FINISHED_SHOWN = 10;

export function CorrespondenceList() {
  const { data, error, reload } = useRemote(load);
  const [busy, setBusy] = useState(false);
  const [failure, setFailure] = useState<string | null>(null);

  const run = async (action: () => Promise<unknown>) => {
    setBusy(true);
    setFailure(null);
    try {
      await action();
    } catch (e) {
      setFailure(
        isGameLimit(e)
          ? "Você ou o adversário já está no limite de 2 partidas do plano grátis."
          : errorText(e)
      );
    }
    setBusy(false);
    reload();
  };

  const row = (game: CorrespondenceGame, detail: string) => (
    <Link key={game.id} className="card row card-link" to={`/jogar/correspondencia/${game.id}`}>
      <Opponent game={game} detail={detail} />
    </Link>
  );

  const games = data?.games ?? [];
  const received = games.filter(isChallengeToMe);
  const sent = games.filter((g) => g.status === "pending" && g.is_challenger);
  const mine = games.filter(isMyMove);
  const theirs = games.filter((g) => g.status === "active" && !g.is_my_turn);
  const finished = games.filter((g) => g.status === "finished").reverse();
  const deadline = (g: CorrespondenceGame) => timeLeft(g.current_deadline!, data!.now);

  return (
    <main className="page page--full">
      <div className="page-head">
        <Link className="icon-btn" to="/jogar" aria-label="Voltar">
          <ArrowLeftIcon size={22} />
        </Link>
        <h1>Correspondência</h1>
      </div>

      {error && <LoadError message={error} onRetry={reload} />}
      {failure && (
        <p className="error" role="alert">
          {failure}
        </p>
      )}

      {data && games.length === 0 && data.waiting.length === 0 && (
        <p className="card muted">
          Jogue sem pressa: cada um tem dias para fazer o seu lance. A partida vale rating.
        </p>
      )}

      {data && <NotificationsCard offer />}

      <Group title="Desafios recebidos">
        {received.map((g) => (
          <div key={g.id} className="card stack">
            <div className="row">
              <Opponent game={g} detail={`${daysLabel(g.time_control_days)} por lance`} />
            </div>
            <div className="two-buttons">
              <button
                type="button"
                className="btn btn--accent"
                disabled={busy}
                onClick={() => run(() => answerChallenge(g.id, true))}
              >
                Aceitar
              </button>
              <button
                type="button"
                className="btn btn--ghost"
                disabled={busy}
                onClick={() => run(() => answerChallenge(g.id, false))}
              >
                Recusar
              </button>
            </div>
          </div>
        ))}
      </Group>
      <Group title="Sua vez">{mine.map((g) => row(g, `Você tem ${deadline(g)}`))}</Group>
      <Group title="Vez do adversário">
        {theirs.map((g) => row(g, `Ainda tem ${deadline(g)}`))}
      </Group>
      <Group title="Aguardando">
        {data?.waiting.map((days) => (
          <div key={`queue-${days}`} className="card row">
            <span className="icon-box">
              <HourglassMediumIcon size={28} weight="duotone" />
            </span>
            <span className="grow">
              <strong>Procurando adversário</strong>
              <span className="small muted">{daysLabel(days)} por lance</span>
            </span>
            <button
              type="button"
              className="match-cancel"
              disabled={busy}
              onClick={() => run(() => leaveQueue(days))}
            >
              Cancelar
            </button>
          </div>
        ))}
        {sent.map((g) => (
          <div key={g.id} className="card row">
            <Opponent game={g} detail="Ainda não respondeu" />
            <button
              type="button"
              className="match-cancel"
              disabled={busy}
              onClick={() => run(() => cancelChallenge(g.id))}
            >
              Cancelar
            </button>
          </div>
        ))}
      </Group>
      <Group title="Terminadas">
        {finished
          .slice(0, FINISHED_SHOWN)
          .map((g) =>
            row(g, `${END_TITLES[outcomeOf(g)]} · ${END_REASONS[g.termination]}`)
          )}
      </Group>

      <Link className="btn btn--accent new-game" to="/jogar/correspondencia/nova">
        Nova partida
      </Link>
    </main>
  );
}

function Group({ title, children }: { title: string; children: ReactNode[] | ReactNode }) {
  const empty = [children].flat(2).filter(Boolean).length === 0;
  if (empty) return null;
  return (
    <section className="stack">
      <h2>{title}</h2>
      {children}
    </section>
  );
}

function Opponent({ game, detail }: { game: CorrespondenceGame; detail: string }) {
  const { opponent } = game;
  return (
    <>
      <Avatar name={opponent.full_name} src={opponent.avatar} size={52} />
      <span className="grow">
        <strong>{opponent.full_name}</strong>
        <span className="small muted">{detail}</span>
      </span>
    </>
  );
}
