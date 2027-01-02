import { ArrowsClockwiseIcon, CrownSimpleIcon } from "@phosphor-icons/react";
import { useCallback, useRef, useState } from "react";
import { Link } from "react-router";
import { LoadError } from "@/components/LoadError";
import { useRemote } from "@/hooks/useRemote";
import { localSan } from "@/lib/pieces";
import { checkMistake, finishMistake, getMistakeHint, getMistakes } from "@/services/mistakes";
import type { MistakeExercise, MistakeQueue } from "@/services/mistakes";
import { PuzzleBoard } from "./PuzzleBoard";
import { PuzzlePage } from "./PuzzlePage";

export function Mistakes() {
  // Cada rodada busca a fila de novo.
  const [round, setRound] = useState(0);
  const nextRound = useCallback(() => setRound((n) => n + 1), []);
  return (
    <PuzzlePage title="Meus erros">
      <Round key={round} onNext={nextRound} />
    </PuzzlePage>
  );
}

function Round({ onNext }: { onNext: () => void }) {
  const { data, error, reload } = useRemote(getMistakes);
  if (error) return <LoadError message={error} onRetry={reload} />;
  if (!data) return null;
  if (!data.next) return <NothingNow queue={data} />;
  return <Exercise key={data.next.id} exercise={data.next} onNext={onNext} />;
}

const day = (iso: string) =>
  new Date(`${iso}T12:00:00`).toLocaleDateString("pt-BR", { day: "numeric", month: "long" });

function Exercise({ exercise, onNext }: { exercise: MistakeExercise; onNext: () => void }) {
  const usedHint = useRef(false);
  const { id, fen, played_san, opponent, played_on } = exercise;
  return (
    <>
      <p className="muted">
        {opponent && `Contra ${opponent}, em ${day(played_on)}. `}
        Você jogou <strong>{localSan(played_san)}</strong>. Havia um lance bem melhor.
      </p>
      <PuzzleBoard
        puzzle={{ id, fen, category: "mistake", already_solved: false }}
        attemptsLeft={null}
        check={(move) => checkMistake(id, move)}
        onSolved={(attempts) => finishMistake(id, attempts === 1 && !usedHint.current)}
        loadHint={() => {
          usedHint.current = true;
          return getMistakeHint(id);
        }}
        next={
          <button type="button" className="btn verdict-btn" onClick={onNext}>
            Continuar
          </button>
        }
      />
    </>
  );
}

function NothingNow({ queue }: { queue: MistakeQueue }) {
  const limited = queue.due > 0;
  const started = queue.scheduled + queue.mastered > 0;
  return (
    <>
      <section className="card card--highlight stack">
        <div className="row">
          <span className="icon-box">
            {limited ? (
              <CrownSimpleIcon size={28} weight="duotone" />
            ) : (
              <ArrowsClockwiseIcon size={28} weight="duotone" />
            )}
          </span>
          <div className="grow">
            <h2>
              {limited
                ? "Você fez as 3 revisões de hoje"
                : started
                  ? "Tudo revisado por hoje"
                  : "Nenhum erro para revisar"}
            </h2>
            <p className="small muted">
              {limited
                ? queue.due === 1
                  ? "Falta 1 posição. No Premium não há limite."
                  : `Faltam ${queue.due} posições. No Premium não há limite.`
                : started
                  ? "Cada posição volta em 1, 3 e 7 dias, até você dominar."
                  : "Jogue uma partida. Os erros em que só um lance salvava aparecem aqui alguns minutos depois."}
            </p>
          </div>
        </div>
        <Link className="btn btn--accent" to={limited ? "/assinatura" : "/jogar"}>
          {limited ? "Conhecer o Premium" : "Jogar"}
        </Link>
      </section>
      {started && (
        <div className="choices choices--two">
          <Stat value={queue.scheduled} label="Em revisão" />
          <Stat value={queue.mastered} label="Dominados" />
        </div>
      )}
    </>
  );
}

function Stat({ value, label }: { value: number; label: string }) {
  return (
    <div className="card mistake-stat">
      <strong>{value}</strong>
      <span className="small muted">{label}</span>
    </div>
  );
}
