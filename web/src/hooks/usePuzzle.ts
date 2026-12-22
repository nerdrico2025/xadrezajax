import { Chess } from "chess.js";
import { useEffect, useRef, useState } from "react";
import { fenAfter, toUci } from "@/lib/puzzle";
import { playSound } from "@/lib/sound";
import { errorText } from "@/services/api";
import { parseLegalMove } from "@/services/engine";
import type { UciMove } from "@/services/engine";
import { checkMove, reportProgress } from "@/services/puzzles";
import type { MoveVerdict, ProgressResult, Puzzle } from "@/services/puzzles";

export type PuzzleStatus =
  | "playing"
  /** Esperando o servidor ou a resposta do adversário. */
  | "waiting"
  | "wrong"
  | "solved"
  | "exhausted";

interface PuzzleState {
  status: PuzzleStatus;
  /** Última posição confirmada, para onde o "Tentar de novo" volta. */
  fen: string;
  /** Posição na tela. Num erro, mostra o lance errado. */
  shownFen: string;
  lastMove: UciMove | null;
  /** Posição do próximo lance do jogador na sequência. */
  index: number;
  attemptsLeft: number | null;
  solution: string[] | null;
  /** Falha ao conferir um lance ou ao salvar o resultado. */
  error: string | null;
  saved: boolean;
  /** Creditado ao salvar a solução. */
  xp: number;
}

const REPLY_DELAY_MS = 450;

function initialState(puzzle: Puzzle, status: PuzzleStatus, attemptsLeft: number | null) {
  return {
    status,
    fen: puzzle.fen,
    shownFen: puzzle.fen,
    lastMove: null,
    index: 0,
    attemptsLeft,
    solution: puzzle.solution ?? null,
    error: null,
    saved: true,
    xp: 0,
  } satisfies PuzzleState;
}

/**
 * Resolve um problema lance a lance, com o servidor como juiz.
 *
 * `attemptsLeft` null = tentativas ilimitadas (Treino): o erro não é registrado
 * na hora e vai junto com a solução.
 *
 * `onSolved` substitui o registro da solução (as lições da trilha são salvas no
 * fim, de uma vez). Recebe as tentativas feitas. `check` substitui o juiz.
 */
export function usePuzzle(
  puzzle: Puzzle,
  initialStatus: PuzzleStatus,
  initialAttemptsLeft: number | null,
  onSolved = (attempts: number): Promise<ProgressResult> =>
    reportProgress(puzzle.id, true, attempts),
  check = (move: string, index: number): Promise<MoveVerdict> =>
    checkMove(puzzle.id, move, index)
) {
  const [state, setState] = useState<PuzzleState>(() =>
    initialState(puzzle, initialStatus, initialAttemptsLeft)
  );
  const alive = useRef(true);
  const unreportedMisses = useRef(0);
  const limited = initialAttemptsLeft !== null;

  useEffect(() => {
    alive.current = true;
    return () => {
      alive.current = false;
    };
  }, []);

  const update = (partial: Partial<PuzzleState>) => {
    if (alive.current) setState((prev) => ({ ...prev, ...partial }));
  };

  const save = async () => {
    update({ error: null });
    try {
      const result = await onSolved(unreportedMisses.current + 1);
      update({ saved: true, solution: result.solution ?? null, xp: result.xp ?? 0 });
    } catch (e) {
      update({ error: errorText(e) });
    }
  };

  const registerMiss = async () => {
    unreportedMisses.current += 1;
    if (!limited) {
      update({ status: "wrong" });
      return;
    }
    try {
      const result = await reportProgress(puzzle.id, false, 1);
      unreportedMisses.current = 0;
      update({
        status: result.exhausted ? "exhausted" : "wrong",
        attemptsLeft: result.attempts_left ?? null,
        solution: result.solution ?? null,
        ...(result.exhausted && { shownFen: puzzle.fen, lastMove: null }),
      });
    } catch {
      // Quem conta as tentativas é o servidor; sem resposta, segue o jogo.
      update({ status: "wrong" });
    }
  };

  const play = async (move: UciMove) => {
    const before = state;
    const shownFen = fenAfter(before.fen, move);
    update({ status: "waiting", shownFen, lastMove: move, error: null });

    let verdict;
    try {
      verdict = await check(toUci(move), before.index);
    } catch (e) {
      // Sem veredito não houve tentativa: devolve a peça.
      update({
        status: "playing",
        shownFen: before.fen,
        lastMove: before.lastMove,
        error: errorText(e),
      });
      return;
    }
    if (!alive.current) return;

    if (!verdict.correct) {
      playSound("check");
      await registerMiss();
      return;
    }

    playSound("move");
    let fen = shownFen;
    const reply = verdict.reply ? parseLegalMove(fen, verdict.reply) : null;
    if (reply) {
      await new Promise((resolve) => setTimeout(resolve, REPLY_DELAY_MS));
      if (!alive.current) return;
      fen = fenAfter(fen, reply);
      playSound("move");
      update({ shownFen: fen, lastMove: reply });
    }

    if (verdict.solved) {
      playSound("mate");
      update({ status: "solved", fen, saved: false });
      await save();
      return;
    }
    update({ status: "playing", fen, index: verdict.next_index ?? before.index });
  };

  return {
    state,
    playerColor: new Chess(puzzle.fen).turn(),
    play,
    save,
    retry: () => update({ status: "playing", shownFen: state.fen, lastMove: null }),
  };
}
