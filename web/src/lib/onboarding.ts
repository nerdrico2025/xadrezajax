import type { Difficulty } from "./aiLevels";

export type OnboardingExperience = "never" | "casual" | "frequent";
export type OnboardingFrequency = "casual" | "weekly" | "daily";
export type OnboardingLevel = "beginner" | "intermediate" | "advanced";

/** Dificuldade da primeira partida, conforme o nível calculado no backend. */
export const FIRST_GAME_DIFFICULTY: Record<OnboardingLevel, Difficulty> = {
  beginner: "easy",
  intermediate: "medium",
  advanced: "hard",
};

// Só um dos diagramas tem mate em 1 para as brancas (coberto por teste).
export const MATE_DIAGRAMS: { fen: string; isMate: boolean }[] = [
  { fen: "7k/8/8/8/8/1R6/8/6K1 w - - 0 1", isMate: false },
  { fen: "6k1/5ppp/8/8/8/8/8/R5K1 w - - 0 1", isMate: true },
  { fen: "6k1/5ppp/8/8/8/2B5/8/6K1 w - - 0 1", isMate: false },
];
