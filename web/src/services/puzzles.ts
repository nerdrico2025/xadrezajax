import { authGet, authPost } from "./session";

export type PuzzleDifficulty = "easy" | "medium" | "hard";

export interface Puzzle {
  id: number;
  fen: string;
  category: string;
  title?: string;
  description?: string;
  /** Lances em UCI, alternando jogador e adversário. Só vem com o problema
   *  resolvido ou esgotado: enquanto dá para jogar, quem confere é o servidor.
   *  As linhas de abertura são a exceção. */
  solution?: string[];
  already_solved: boolean;
}

export interface DailyPuzzle extends Puzzle {
  exhausted: boolean;
  attempts_left: number;
}

export interface PuzzleStats {
  solved: number;
  daily_solved: boolean;
  daily_exhausted: boolean;
  /** Treino liberado: só no plano pago. */
  training_unlocked: boolean;
}

export interface MoveVerdict {
  correct: boolean;
  /** Posição do próximo lance do jogador na sequência; null quando acabou. */
  next_index: number | null;
  solved: boolean;
  /** Resposta do adversário em UCI. */
  reply: string | null;
}

export interface ProgressResult {
  attempts_left?: number;
  exhausted?: boolean;
  solution?: string[];
  xp?: number;
}

export const getPuzzleStats = () =>
  authGet<PuzzleStats>("/api/v1/puzzles/stats/", "Falha ao carregar os problemas");

export const getDailyPuzzle = () =>
  authGet<DailyPuzzle>("/api/v1/puzzles/daily/", "Falha ao carregar o problema do dia");

export const getNextPuzzle = (difficulty: PuzzleDifficulty) =>
  authGet<Puzzle>(
    `/api/v1/puzzles/next/?difficulty=${difficulty}`,
    "Falha ao carregar o próximo problema"
  );

export const checkMove = (puzzleId: number, move: string, index: number) =>
  authPost<MoveVerdict>(
    `/api/v1/puzzles/${puzzleId}/check-move/`,
    { move, index },
    "Falha ao conferir o lance"
  );

/** `attempts` são as tentativas feitas desde o último registro. */
export const reportProgress = (puzzleId: number, solved: boolean, attempts: number) =>
  authPost<ProgressResult>(
    `/api/v1/puzzles/${puzzleId}/progress/`,
    { solved, attempts },
    "Falha ao salvar o problema"
  );

/** Dificuldade do Treino conforme o rating blitz. */
export function difficultyForRating(rating: number): PuzzleDifficulty {
  if (rating < 1000) return "easy";
  return rating <= 1400 ? "medium" : "hard";
}
