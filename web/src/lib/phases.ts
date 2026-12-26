import type { MoveVerdict, Puzzle } from "@/services/puzzles";
import type { PhaseId } from "@/services/trail";

export const PHASES: { id: PhaseId; name: string }[] = [
  { id: "abertura", name: "Abertura" },
  { id: "meio-jogo", name: "Meio-jogo" },
  { id: "finais", name: "Finais" },
];

export const phasePath = (id: string) => `/treinar/fases/${id}`;
export const phaseLessonPath = (phase: string, unit: string, lesson: number) =>
  `${phasePath(phase)}/${unit}/${lesson}`;

/** Juiz das linhas de abertura, que vêm com a solução. */
export function checkLine(puzzle: Puzzle, move: string, index: number): MoveVerdict {
  const line = puzzle.solution ?? [];
  if (move !== line[index]) {
    return { correct: false, next_index: null, solved: false, reply: null };
  }
  const solved = index + 1 >= line.length;
  return {
    correct: true,
    solved,
    next_index: solved ? null : index + 2,
    reply: line[index + 1] ?? null,
  };
}
