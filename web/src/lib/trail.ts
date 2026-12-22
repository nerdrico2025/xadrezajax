import type { TrailUnit } from "@/services/trail";

/** A primeira lição ainda não feita que o jogador pode abrir. */
export function nextLesson(units: TrailUnit[]): { unit: TrailUnit; lesson: number } | null {
  const unit = units.find((u) => u.unlocked && u.done < u.lessons);
  return unit ? { unit, lesson: unit.done + 1 } : null;
}

export const lessonPath = (unit: string, lesson: number) => `/treinar/trilha/${unit}/${lesson}`;
