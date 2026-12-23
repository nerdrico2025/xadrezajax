import { useCallback, useEffect, useState } from "react";
import { Link, useParams } from "react-router";
import king from "@/assets/characters/rei_festa.webp";
import { GoalCard } from "@/components/GoalCard";
import { LoadError } from "@/components/LoadError";
import { XpGain } from "@/components/XpGain";
import { useRemote } from "@/hooks/useRemote";
import { PuzzleBoard } from "@/screens/puzzles/PuzzleBoard";
import { PuzzlePage } from "@/screens/puzzles/PuzzlePage";
import { legendById } from "@/lib/legends";
import { checkLine, phasePath } from "@/lib/phases";
import { Endgame } from "@/screens/phases/Endgame";
import { TRAIL_PATH, legendPath } from "@/lib/trail";
import { finishLesson, getHint, getLesson } from "@/services/trail";
import { getXp } from "@/services/xp";
import "@/screens/game/GameOver.css";
import "./Trail.css";

/** Lição de um tema da trilha, de uma lenda ou de uma fase. */
export function Lesson() {
  const { phase, unit = "", lesson = "" } = useParams();
  const number = Number(lesson);
  const legend = legendById(unit);
  const back = phase ? phasePath(phase) : legend ? legendPath(legend.id) : TRAIL_PATH;
  const load = useCallback(() => getLesson(unit, number), [unit, number]);
  const { data, error, reload } = useRemote(load);
  const [index, setIndex] = useState(0);
  const [mistakes, setMistakes] = useState(0);

  if (!data) {
    return (
      <PuzzlePage title="Lição" back={back}>
        {error && <LoadError message={error} onRetry={reload} />}
      </PuzzlePage>
    );
  }

  if (data.endgame) return <Endgame unit={unit} data={data} fen={data.endgame} back={back} />;

  const title = data.lessons > 1 ? `${data.unit} · lição ${number}` : data.unit;
  const total = data.puzzles.length;
  if (index >= total) {
    return (
      <Finished unit={unit} lesson={number} title={title} mistakes={mistakes} back={back} />
    );
  }

  const puzzle = data.puzzles[index];
  const line = puzzle.category === "opening" ? puzzle.solution : undefined;
  return (
    <PuzzlePage title={title} back={back}>
      <div
        className="progress"
        role="progressbar"
        aria-label="Problemas resolvidos"
        aria-valuenow={index}
        aria-valuemax={total}
      >
        <div style={{ width: `${(index / total) * 100}%` }} />
      </div>
      {line ? (
        <h2>{puzzle.title}</h2>
      ) : (
        index === 0 && <p className="small muted">{data.tip}</p>
      )}
      <PuzzleBoard
        key={puzzle.id}
        puzzle={puzzle}
        attemptsLeft={null}
        onSolved={async (attempts) => {
          setMistakes((n) => n + attempts - 1);
          return { solution: line };
        }}
        idea={line && puzzle.description}
        check={line && (async (move, at) => checkLine(puzzle, move, at))}
        loadHint={async (at) => line?.[at] ?? getHint(puzzle.id, at)}
        next={
          <button type="button" className="btn verdict-btn" onClick={() => setIndex(index + 1)}>
            Continuar
          </button>
        }
      />
    </PuzzlePage>
  );
}

interface FinishedProps {
  unit: string;
  lesson: number;
  title: string;
  mistakes: number;
  back: string;
}

function Finished({ unit, lesson, title, mistakes, back }: FinishedProps) {
  const save = useCallback(async () => {
    const { xp } = await finishLesson(unit, lesson);
    // Sem a meta, a conclusão aparece do mesmo jeito.
    return { xp, goal: await getXp().catch(() => null) };
  }, [unit, lesson]);
  const { data: saved, error, reload } = useRemote(save);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <main className="page page--full game-over">
      <img className="pop game-over-king" src={king} alt="" />
      <h1 className="pop game-over-win">Lição concluída!</h1>
      <p className="muted">
        {title} ·{" "}
        {mistakes === 0 ? "sem erros" : mistakes === 1 ? "1 erro" : `${mistakes} erros`}
      </p>
      <XpGain xp={saved?.xp} />
      {saved?.goal && (
        <div className="lesson-goal">
          <GoalCard xp={saved.goal} />
        </div>
      )}
      {error && <LoadError message={`A lição não foi salva. ${error}`} onRetry={reload} />}
      <div className="spacer" />
      {saved && (
        <Link className="btn btn--accent" to={back} replace>
          Continuar
        </Link>
      )}
      <Link className="btn btn--ghost" to="/">
        Início
      </Link>
    </main>
  );
}
