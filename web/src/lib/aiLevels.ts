import type { CampaignLevelProgress } from "@/services/player";

export type Difficulty = "beginner" | "easy" | "medium" | "hard" | "master";
export type PlayerColor = "w" | "b";
export type ColorChoice = PlayerColor | "random";

export interface AiLevel {
  id: Difficulty;
  label: string;
  /** Força aproximada; a calibragem real vive no node-api. */
  strength: number;
}

export const AI_LEVELS: AiLevel[] = [
  { id: "beginner", label: "Iniciante", strength: 800 },
  { id: "easy", label: "Fácil", strength: 1100 },
  { id: "medium", label: "Médio", strength: 1400 },
  { id: "hard", label: "Difícil", strength: 1700 },
  { id: "master", label: "Mestre", strength: 2000 },
];

export const levelById = (id: Difficulty): AiLevel => AI_LEVELS.find((l) => l.id === id)!;

export const TIME_OPTIONS: { label: string; seconds: number | null }[] = [
  { label: "1 min", seconds: 60 },
  { label: "3 min", seconds: 180 },
  { label: "5 min", seconds: 300 },
  { label: "10 min", seconds: 600 },
  { label: "15 min", seconds: 900 },
  { label: "Sem tempo", seconds: null },
];

/** Nível em disputa: desbloqueado e ainda sem selo. Com tudo dominado, o último. */
export function currentCampaignLevel(progress: CampaignLevelProgress[]): Difficulty {
  const open = progress.find((p) => p.desbloqueado && !p.selo_concedido);
  return open?.nivel ?? progress.findLast((p) => p.desbloqueado)?.nivel ?? "beginner";
}
