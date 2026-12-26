import type { Difficulty, PlayerColor } from "./aiLevels";
import type { LegendId } from "./legends";
import { getJson, removeItem, setJson } from "./storage";

const KEY = "aiGame";

/** Partida contra a IA em andamento. Guardada a cada lance, para a partida
 *  sobreviver a um recarregamento da página. */
export interface SavedAiGame {
  difficulty: Difficulty;
  /** Lenda que dá o estilo à IA. */
  legend?: LegendId;
  /** Torneio de treino a que a partida pertence: sem ajuda, sem revanche. */
  tournament?: number;
  /** Treino a partir de uma posição, fora do histórico. */
  practice?: {
    /** Para onde voltar no fim. */
    back: string;
    /** Lances já feitos quando o treino começa. */
    moves: string[];
    /** Posição inicial, quando não é a do xadrez. */
    fen?: string;
    /** Final das Fases: a vitória conclui a lição. */
    endgame?: string;
  };
  playerColor: PlayerColor;
  timeControl: number | null;
  /** Lances em SAN, desde a posição inicial (ou a de `practice.fen`). */
  moves: string[];
  /** Tempo restante de cada lado em ms; null = sem tempo. */
  clock: { w: number; b: number } | null;
  assisted: boolean;
}

export function createGame(
  difficulty: Difficulty,
  playerColor: PlayerColor,
  timeControl: number | null,
  extra: Pick<SavedAiGame, "legend" | "tournament" | "practice"> = {}
): SavedAiGame {
  const ms = timeControl === null ? null : timeControl * 1000;
  return {
    difficulty,
    ...extra,
    playerColor,
    timeControl,
    moves: extra.practice?.moves ?? [],
    clock: ms === null ? null : { w: ms, b: ms },
    assisted: false,
  };
}

export const loadGame = () => getJson<SavedAiGame>(KEY);
export const saveGame = (game: SavedAiGame) => setJson(KEY, game);
export const clearGame = () => removeItem(KEY);
