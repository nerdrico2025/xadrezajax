import { CheckCircleIcon, LightbulbIcon, XCircleIcon } from "@phosphor-icons/react";
import { useState } from "react";
import type { ReactNode } from "react";
import { Board } from "@/components/Board";
import { XpGain } from "@/components/XpGain";
import { usePuzzle } from "@/hooks/usePuzzle";
import type { PuzzleStatus } from "@/hooks/usePuzzle";
import { categoryLabel, readSolution } from "@/lib/puzzle";
import { errorText } from "@/services/api";
import { parseLegalMove } from "@/services/engine";
import type { UciMove } from "@/services/engine";
import type { MoveVerdict, ProgressResult, Puzzle } from "@/services/puzzles";
import "./PuzzleBoard.css";

interface PuzzleBoardProps {
  puzzle: Puzzle;
  initialStatus?: PuzzleStatus;
  /** null = ilimitadas. */
  attemptsLeft: number | null;
  /** O que oferecer quando o problema acaba. Só aparece com o resultado salvo. */
  next: ReactNode;
  /** Saída enquanto o problema está aberto. */
  skip?: ReactNode;
  /** Ver `usePuzzle`. */
  onSolved?: (attempts: number) => Promise<ProgressResult>;
  /** Ver `usePuzzle`. */
  check?: (move: string, index: number) => Promise<MoveVerdict>;
  /** Liga a dica: devolve em UCI o lance certo daquele ponto da sequência. */
  loadHint?: (index: number) => Promise<string>;
  /** Linha de abertura: o que ela busca. O erro é só sair da linha. */
  idea?: string;
}

/** Use com `key={puzzle.id}`: o estado é de um problema só. */
export function PuzzleBoard({
  puzzle,
  initialStatus = "playing",
  attemptsLeft: initialAttempts,
  next,
  skip,
  onSolved,
  check,
  loadHint,
  idea,
}: PuzzleBoardProps) {
  const { state, playerColor, play, retry, save } = usePuzzle(
    puzzle,
    initialStatus,
    initialAttempts,
    onSolved,
    check
  );
  // Dica em dois passos: primeiro a peça, depois o lance.
  const [hint, setHint] = useState<{ fen: string; move: UciMove; full: boolean } | null>(null);
  const [hintError, setHintError] = useState<string | null>(null);
  const { status, attemptsLeft, error } = state;
  const finished = status === "solved" || status === "exhausted";
  const solution = finished && state.solution ? readSolution(puzzle.fen, state.solution) : null;

  const shownHint = hint?.fen === state.shownFen ? hint : null;
  const showHint = async () => {
    if (shownHint) {
      setHint({ ...shownHint, full: true });
      return;
    }
    setHintError(null);
    try {
      const move = parseLegalMove(state.fen, await loadHint!(state.index));
      if (move) setHint({ fen: state.fen, move, full: false });
    } catch (e) {
      setHintError(errorText(e));
    }
  };

  return (
    <>
      <div className="row">
        <h2 className="grow">{playerColor === "w" ? "Brancas jogam" : "Pretas jogam"}</h2>
        <span className="chip">{categoryLabel(puzzle.category)}</span>
        {attemptsLeft !== null && !finished && (
          <span className="chip">
            {attemptsLeft === 1 ? "1 tentativa" : `${attemptsLeft} tentativas`}
          </span>
        )}
      </div>

      <div className="puzzle-board">
        <Board
          fen={state.shownFen}
          orientation={playerColor}
          lastMove={state.lastMove}
          hint={
            status === "exhausted" || initialStatus === "solved"
              ? solution?.first
              : shownHint &&
                (shownHint.full
                  ? shownHint.move
                  : { from: shownHint.move.from, to: shownHint.move.from })
          }
          onMove={play}
          disabled={status !== "playing"}
        />
      </div>

      <div className="puzzle-feedback" aria-live="polite">
        {status === "playing" && (
          <div className="stack">
            <p className={error || hintError ? "error" : "muted"}>
              {error ??
                hintError ??
                (state.index > 0 ? "Boa! Continue a sequência." : (idea ?? "Encontre o melhor lance."))}
            </p>
            {loadHint && !shownHint?.full && (
              <button type="button" className="btn btn--ghost" onClick={showHint}>
                <LightbulbIcon size={20} weight="duotone" />
                {shownHint ? "Mostrar o lance" : "Dica"}
              </button>
            )}
            {skip}
          </div>
        )}
        {status === "wrong" && (
          <div className="verdict verdict--bad rise">
            <p>
              <XCircleIcon size={36} weight="fill" /> {idea ? "Fora desta linha" : "Não é esse lance"}
            </p>
            <button type="button" className="btn verdict-btn" onClick={retry}>
              Tentar de novo
            </button>
          </div>
        )}
        {finished && (
          <div className={`verdict rise verdict--${status === "solved" ? "good" : "bad"}`}>
            <p>
              {status === "solved" ? (
                <>
                  <CheckCircleIcon size={36} weight="fill" /> Isso!
                </>
              ) : (
                "Acabaram as tentativas de hoje"
              )}
            </p>
            <XpGain xp={state.xp} />
            {solution?.line && <span>{idea ? "Linha" : "Solução"}: {solution.line}</span>}
            {error && <span role="alert">O resultado não foi salvo. {error}</span>}
            {state.saved
              ? next
              : error && (
                  <button type="button" className="btn verdict-btn" onClick={save}>
                    Salvar de novo
                  </button>
                )}
          </div>
        )}
      </div>
    </>
  );
}
