import { useState } from "react";
import { Link, useNavigate } from "react-router";
import { Avatar } from "@/components/Avatar";
import { LoadError } from "@/components/LoadError";
import { Sheet } from "@/components/Sheet";
import king from "@/assets/characters/rei_festa.webp";
import { useAuth } from "@/context/AuthContext";
import { useRemote } from "@/hooks/useRemote";
import { AI_LEVELS, currentCampaignLevel, levelById } from "@/lib/aiLevels";
import type { Difficulty } from "@/lib/aiLevels";
import { reachedDailyLimit } from "@/lib/dailyLimit";
import { legendById } from "@/lib/legends";
import { clearGame, createGame, loadGame, saveGame } from "@/lib/savedGame";
import { PuzzlePage } from "@/screens/puzzles/PuzzlePage";
import { errorText } from "@/services/api";
import { getCampaignProgress, getProfile } from "@/services/player";
import { abandonTournament, getTournament, startTournament } from "@/services/tournament";
import type {
  RoundResult,
  Tournament,
  TournamentPlayer,
  TournamentRound,
} from "@/services/tournament";
import "@/screens/Club.css";
import "./Tournament.css";

const TIMES = [
  { label: "3 min", seconds: 180 },
  { label: "5 min", seconds: 300 },
  { label: "10 min", seconds: 600 },
  { label: "Sem tempo", seconds: null },
];

const RESULT_LABEL: Record<RoundResult, string> = {
  win: "Vitória",
  draw: "Empate",
  loss: "Derrota",
};

const points = (n: number) => n.toLocaleString("pt-BR");

export function TournamentPage() {
  const { data, error, reload } = useRemote(getTournament);
  // Torneio encerrado ou abandonado que dá lugar ao próximo.
  const [replacing, setReplacing] = useState<number | null>(null);
  const tournament = data?.tournament;
  const creating = !tournament || tournament.id === replacing;

  return (
    <PuzzlePage title="Torneio de treino" back="/clube">
      {error && <LoadError message={error} onRetry={reload} />}
      {data && creating && <Setup titles={data.titles} onStarted={reload} />}
      {tournament && !creating && (
        <Details tournament={tournament} onReplace={() => setReplacing(tournament.id)} />
      )}
    </PuzzlePage>
  );
}

function Setup({ titles, onStarted }: { titles: number; onStarted: () => void }) {
  const campaign = useRemote(getCampaignProgress);
  const [picked, setPicked] = useState<Difficulty | null>(null);
  const [seconds, setSeconds] = useState<number | null>(300);
  const [starting, setStarting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const level =
    picked ??
    (campaign.data ? currentCampaignLevel(campaign.data) : campaign.error ? "beginner" : null);

  const start = async () => {
    if (!level) return;
    setStarting(true);
    setError(null);
    try {
      await startTournament(level, seconds);
      onStarted();
    } catch (e) {
      setError(errorText(e));
      setStarting(false);
    }
  };

  return (
    <>
      <p className="muted">
        Três rodadas contra bots no estilo das lendas. Não vale rating, e o campeão ganha 30 XP.
      </p>
      {titles > 0 && (
        <p className="chip tournament-titles">
          {titles === 1 ? "1 torneio vencido" : `${titles} torneios vencidos`}
        </p>
      )}
      <section className="stack">
        <h2>Força dos bots</h2>
        <div className="choices">
          {AI_LEVELS.map(({ id, label, strength }) => (
            <button
              key={id}
              type="button"
              className="choice"
              aria-pressed={level === id}
              onClick={() => setPicked(id)}
            >
              {label}
              <span className="small muted">{strength}</span>
            </button>
          ))}
        </div>
      </section>
      <section className="stack">
        <h2>Tempo</h2>
        <div className="choices tournament-times">
          {TIMES.map((time) => (
            <button
              key={time.label}
              type="button"
              className="choice"
              aria-pressed={seconds === time.seconds}
              onClick={() => setSeconds(time.seconds)}
            >
              {time.label}
            </button>
          ))}
        </div>
      </section>
      {error && (
        <p className="error" role="alert">
          {error}
        </p>
      )}
      <button
        type="button"
        className="btn btn--accent"
        disabled={!level || starting}
        onClick={start}
      >
        {starting ? "Aguarde…" : "Começar torneio"}
      </button>
    </>
  );
}

interface DetailsProps {
  tournament: Tournament;
  onReplace: () => void;
}

function Details({ tournament, onReplace }: DetailsProps) {
  const navigate = useNavigate();
  const [dialog, setDialog] = useState<"replace" | "limit" | "abandon" | null>(null);
  const [error, setError] = useState<string | null>(null);
  const { current_round: current, rounds, standings } = tournament;
  const round = current === null ? null : rounds[current - 1];
  const [saved] = useState(loadGame);
  const resuming = saved?.tournament === tournament.id && saved.legend === round?.opponent;
  const place = standings.find((row) => row.player === "me")!.rank;

  const play = async () => {
    if (!round) return;
    if (await reachedDailyLimit(tournament.time_control)) {
      setDialog("limit");
      return;
    }
    saveGame(
      createGame(tournament.difficulty, round.color, tournament.time_control, {
        legend: round.opponent,
        tournament: tournament.id,
      })
    );
    navigate("/jogar/ia/partida");
  };

  const abandon = async () => {
    setDialog(null);
    try {
      await abandonTournament();
      if (saved?.tournament === tournament.id) clearGame();
      onReplace();
    } catch (e) {
      setError(errorText(e));
    }
  };

  return (
    <>
      {round ? (
        <section className="card card--highlight stack">
          <div className="row">
            <img
              className="avatar"
              src={legendById(round.opponent)!.image}
              alt=""
              width={72}
              height={72}
            />
            <span className="grow">
              <span className="small muted">Rodada {current} de 3</span>
              <strong>{legendById(round.opponent)!.name}</strong>
              <span className="small muted">
                Você joga de {round.color === "w" ? "brancas" : "pretas"} ·{" "}
                {levelById(tournament.difficulty).label}
              </span>
            </span>
          </div>
          <button
            type="button"
            className="btn btn--accent"
            onClick={() =>
              resuming ? navigate("/jogar/ia/partida") : saved ? setDialog("replace") : play()
            }
          >
            {resuming ? "Continuar a partida" : `Jogar a rodada ${current}`}
          </button>
        </section>
      ) : (
        <section className="tournament-end">
          {tournament.won && <img className="pop" src={king} alt="" width={140} height={140} />}
          <h2 className="pop">{tournament.won ? "Você é o campeão!" : `${place}º lugar`}</h2>
        </section>
      )}

      <section className="stack">
        <h2>Classificação</h2>
        <ol className="ranking">
          {standings.map((row) => (
            <li key={row.player} className={row.player === "me" ? "is-me" : undefined}>
              <span className="ranking-position">{row.rank}</span>
              <Player id={row.player} />
              <span className="ranking-rating">{points(row.points)}</span>
            </li>
          ))}
        </ol>
      </section>

      {rounds.some((r) => r.result) && (
        <section className="stack">
          <h2>Resultados</h2>
          {rounds.map((r, i) => r.result && <Results key={i} number={i + 1} round={r} />)}
          <p className="small muted">Os jogos entre os bots são simulados.</p>
        </section>
      )}

      {error && (
        <p className="error" role="alert">
          {error}
        </p>
      )}
      {round ? (
        <button type="button" className="btn btn--ghost" onClick={() => setDialog("abandon")}>
          Abandonar o torneio
        </button>
      ) : (
        <button type="button" className="btn btn--accent" onClick={onReplace}>
          Novo torneio
        </button>
      )}

      {dialog === "replace" && (
        <Sheet
          title="Começar a rodada?"
          confirmLabel="Começar"
          onConfirm={() => {
            setDialog(null);
            play();
          }}
          onCancel={() => setDialog(null)}
        >
          Você tem outra partida contra a IA em andamento. Ela será descartada.
        </Sheet>
      )}
      {dialog === "limit" && (
        <Sheet title="Limite de hoje atingido" onCancel={() => setDialog(null)}>
          Você já usou as partidas com relógio do plano grátis de hoje. O torneio continua
          amanhã. <Link to="/assinatura">Conhecer o Premium</Link>
        </Sheet>
      )}
      {dialog === "abandon" && (
        <Sheet
          title="Abandonar o torneio?"
          confirmLabel="Abandonar"
          danger
          onConfirm={abandon}
          onCancel={() => setDialog(null)}
        >
          As rodadas já jogadas ficam no seu histórico.
        </Sheet>
      )}
    </>
  );
}

function Player({ id }: { id: TournamentPlayer }) {
  const { user } = useAuth();
  const legend = legendById(id);
  return legend ? (
    <>
      <img className="avatar" src={legend.image} alt="" width={48} height={48} />
      <strong className="grow">{legend.name}</strong>
    </>
  ) : (
    <>
      <MyAvatar />
      <strong className="grow">{user?.full_name}</strong>
    </>
  );
}

function MyAvatar() {
  const { user } = useAuth();
  const profile = useRemote(getProfile);
  return <Avatar name={user?.full_name ?? ""} src={profile.data?.avatar ?? null} size={48} />;
}

function Results({ number, round }: { number: number; round: TournamentRound }) {
  const [first, second] = round.others.players.map((id) => legendById(id)!.name);
  const other = round.others.result;
  return (
    <div className="card stack">
      <div className="row">
        <span className="grow">
          <span className="small muted">Rodada {number}</span>
          <strong>{legendById(round.opponent)!.name}</strong>
        </span>
        <span className={`chip tournament-${round.result}`}>{RESULT_LABEL[round.result!]}</span>
      </div>
      <p className="small muted">
        {other === "draw"
          ? `${first} e ${second} empataram`
          : other === "win"
            ? `${first} venceu ${second}`
            : `${second} venceu ${first}`}
      </p>
    </div>
  );
}
