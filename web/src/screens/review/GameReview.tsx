import {
  CaretDoubleLeftIcon,
  CaretDoubleRightIcon,
  CaretLeftIcon,
  CaretRightIcon,
  CrownSimpleIcon,
  PlayIcon,
  SparkleIcon,
  TrophyIcon,
  WarningCircleIcon,
} from "@phosphor-icons/react";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { Link, useNavigate, useParams } from "react-router";
import { Board } from "@/components/Board";
import { LoadError } from "@/components/LoadError";
import { Sheet } from "@/components/Sheet";
import { useRemote } from "@/hooks/useRemote";
import { replay } from "@/lib/aiGame";
import { MOVE_LABELS, keyMoments, moveNumber } from "@/lib/analysis";
import type { KeyMoment } from "@/lib/analysis";
import { END_REASONS, END_TITLES } from "@/lib/onlineGame";
import { localSan } from "@/lib/pieces";
import { createGame, loadGame, saveGame } from "@/lib/savedGame";
import { PuzzlePage } from "@/screens/puzzles/PuzzlePage";
import { ApiError } from "@/services/api";
import { getAnalysis, getGame } from "@/services/games";
import type { Analysis, GameDetail } from "@/services/games";
import { Coach } from "./Coach";
import "./Review.css";

const BACK = "/perfil/partidas";
const POLL_MS = 4000;

/** A partida, ou "locked" para quem não tem o plano pago. */
async function loadGameDetail(id: string): Promise<GameDetail | "locked"> {
  try {
    return await getGame(id);
  } catch (e) {
    if (e instanceof ApiError && e.status === 403) return "locked";
    throw e;
  }
}

export function GameReview() {
  const { id = "" } = useParams();
  const load = useCallback(() => loadGameDetail(id), [id]);
  const { data, error, reload } = useRemote(load);
  return (
    <PuzzlePage title="Análise" back={BACK}>
      {error && <LoadError message={error} onRetry={reload} />}
      {data === "locked" && <Locked />}
      {data && data !== "locked" && <Review key={id} game={data} />}
    </PuzzlePage>
  );
}

function Locked() {
  return (
    <section className="card card--highlight stack">
      <div className="row">
        <span className="icon-box icon-box--accent">
          <CrownSimpleIcon size={28} weight="duotone" />
        </span>
        <div className="grow">
          <h2>A análise é do plano Premium</h2>
          <p className="small muted">
            Reveja cada lance e os momentos que decidiram a partida.
          </p>
        </div>
      </div>
      <Link className="btn btn--accent" to="/assinatura">
        Conhecer o Premium
      </Link>
      <Link className="btn btn--ghost" to="/treinar/erros">
        Treinar meus erros
      </Link>
    </section>
  );
}

function Review({ game }: { game: GameDetail }) {
  const navigate = useNavigate();
  const loadAnalysis = useCallback(() => getAnalysis(game.public_id), [game.public_id]);
  const { data: analysis, error, reload } = useRemote(loadAnalysis);
  const waiting = analysis?.status === "pendente" || analysis?.status === "analisando";
  useEffect(() => {
    if (!waiting) return;
    const timer = setTimeout(reload, POLL_MS);
    return () => clearTimeout(timer);
  }, [waiting, analysis, reload]);

  const { moves, player_color: me } = game;
  // Quantos lances já foram feitos na posição mostrada.
  const [ply, setPly] = useState(moves.length);
  const [replacing, setReplacing] = useState(false);
  const chess = useMemo(() => replay(moves.slice(0, ply)), [moves, ply]);

  const done = analysis?.status === "pronta" ? analysis : null;
  const moments = done ? keyMoments(done.moves, me, done.turning_point_ply) : [];
  // O momento mostra a posição ANTES do lance, com o melhor marcado.
  const [moment, setMoment] = useState<KeyMoment | null>(null);
  const best = useMemo(() => {
    if (!moment?.move.best_move_san || moment.kind !== "error") return null;
    try {
      const { from, to } = replay(moves.slice(0, moment.move.ply - 1)).move(
        moment.move.best_move_san
      );
      return { from, to };
    } catch {
      return null;
    }
  }, [moment, moves]);

  const goTo = (next: number) => {
    setMoment(null);
    setPly(Math.max(0, Math.min(moves.length, next)));
  };
  const board = useRef<HTMLDivElement>(null);
  const show = (next: KeyMoment) => {
    board.current?.scrollIntoView?.({ behavior: "smooth", block: "center" });
    setMoment(next);
    setPly(next.kind === "error" ? next.move.ply - 1 : next.move.ply);
  };

  const playFromHere = () => {
    const start = moves.slice(0, ply);
    saveGame({
      ...createGame(game.ai_difficulty ?? "medium", me, null, {
        practice: { gameId: game.public_id, moves: start },
      }),
      moves: start,
    });
    navigate("/jogar/ia/partida");
  };

  const outcome =
    game.result === "draw" ? "draw" : (game.result === "white") === (me === "w") ? "win" : "loss";
  const opponent = (me === "w" ? game.black_name : game.white_name) || "Adversário";
  const last = chess.history({ verbose: true }).at(-1);
  const verdict = done?.moves.find((m) => m.ply === ply)?.classification;

  return (
    <>
      <div>
        <h2>
          {END_TITLES[outcome]} <span className="muted">contra {opponent}</span>
        </h2>
        <p className="small muted">{END_REASONS[game.termination] ?? "Partida encerrada"}</p>
      </div>

      <div ref={board} className="review-board">
        <Board fen={chess.fen()} orientation={me} lastMove={last} hint={best} />
      </div>

      <div className="review-nav">
        <button type="button" onClick={() => goTo(0)} disabled={ply === 0} aria-label="Início">
          <CaretDoubleLeftIcon size={20} />
        </button>
        <button
          type="button"
          onClick={() => goTo(ply - 1)}
          disabled={ply === 0}
          aria-label="Lance anterior"
        >
          <CaretLeftIcon size={20} />
        </button>
        <span aria-live="polite">
          {last ? (
            <>
              <strong>
                {moveNumber(ply)} {localSan(last.san)}
              </strong>
              {verdict && <span className={`small move-${verdict}`}>{MOVE_LABELS[verdict]}</span>}
            </>
          ) : (
            "Posição inicial"
          )}
        </span>
        <button
          type="button"
          onClick={() => goTo(ply + 1)}
          disabled={ply === moves.length}
          aria-label="Próximo lance"
        >
          <CaretRightIcon size={20} />
        </button>
        <button
          type="button"
          onClick={() => goTo(moves.length)}
          disabled={ply === moves.length}
          aria-label="Fim"
        >
          <CaretDoubleRightIcon size={20} />
        </button>
      </div>

      {!chess.isGameOver() && (
        <button
          type="button"
          className="btn btn--ghost"
          onClick={() => (loadGame() ? setReplacing(true) : playFromHere())}
        >
          <PlayIcon size={20} weight="duotone" /> Jogar daqui contra a IA
        </button>
      )}

      {error && <LoadError message={error} onRetry={reload} />}
      {analysis && !done && <NoAnalysis status={analysis.status} />}
      {done && (
        <>
          <section className="card stack">
            <h2>Precisão</h2>
            <Accuracy label="Você" value={done[me === "w" ? "white" : "black"].accuracy} mine />
            <Accuracy label={opponent} value={done[me === "w" ? "black" : "white"].accuracy} />
          </section>

          <section className="stack">
            <h2>Momentos-chave</h2>
            {moments.length === 0 && (
              <p className="card muted">Nenhum erro grande seu nesta partida.</p>
            )}
            {moments.map((m) => (
              <Moment
                key={m.move.ply}
                moment={m}
                active={moment?.move.ply === m.move.ply}
                onShow={() => show(m)}
              />
            ))}
          </section>

          {moments.some((m) => m.kind === "error") && (
            <Link className="btn btn--accent" to="/treinar/erros">
              Treinar meus erros
            </Link>
          )}
          <Coach gameId={game.public_id} />
        </>
      )}

      {replacing && (
        <Sheet
          title="Jogar desta posição?"
          confirmLabel="Jogar daqui"
          onConfirm={playFromHere}
          onCancel={() => setReplacing(false)}
        >
          Você tem uma partida contra a IA em andamento. Ela será descartada.
        </Sheet>
      )}
    </>
  );
}

function NoAnalysis({ status }: { status: Analysis["status"] }) {
  return (
    <p className="card muted" role="status">
      {status === "pendente" || status === "analisando"
        ? "Analisando a partida… Leva alguns minutos."
        : status === "falhou"
          ? "Não foi possível analisar esta partida."
          : "Esta partida não foi analisada."}
    </p>
  );
}

function Accuracy({ label, value, mine }: { label: string; value: number | null; mine?: boolean }) {
  return (
    <div className="accuracy">
      <span>{label}</span>
      <strong>{value === null ? "–" : `${Math.round(value)}%`}</strong>
      <div className={mine ? "progress" : "progress progress--quiet"}>
        <div style={{ width: `${value ?? 0}%` }} />
      </div>
    </div>
  );
}

const ICONS = { error: WarningCircleIcon, strong: SparkleIcon, mate: TrophyIcon };

interface MomentProps {
  moment: KeyMoment;
  active: boolean;
  onShow: () => void;
}

function Moment({ moment: { move, kind, decisive }, active, onShow }: MomentProps) {
  const Icon = ICONS[kind];
  return (
    <button type="button" className="choice choice--row" aria-pressed={active} onClick={onShow}>
      <Icon size={28} weight="duotone" className={`moment-${kind}`} aria-hidden="true" />
      <span className="grow">
        <strong>
          {moveNumber(move.ply)} {localSan(move.san)}
          {decisive && <span className="chip moment-chip">Decisivo</span>}
        </strong>
        <span className="small muted">
          {kind === "mate"
            ? "Xeque-mate"
            : kind === "strong"
              ? "Lance brilhante"
              : `${MOVE_LABELS[move.classification!]}. Melhor era ${localSan(move.best_move_san)}`}
        </span>
      </span>
    </button>
  );
}
