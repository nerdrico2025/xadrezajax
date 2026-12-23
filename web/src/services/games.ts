import type { Difficulty, PlayerColor } from "@/lib/aiLevels";
import type { MoveClass } from "@/lib/analysis";
import type { RatingModality } from "./player";
import { authGet, authPost } from "./session";

export type HistoryFilter = "all" | "ranked" | "ai";

export interface HistoryEntry {
  id: number;
  /** null em partidas antigas, de que não restaram os lances. */
  game_public_id: string | null;
  opponent_name: string;
  opponent_avatar: string | null;
  ai_difficulty: Difficulty | null;
  result: "win" | "loss" | "draw";
  modality: RatingModality;
  rated: boolean;
  rating_delta: number;
  played_at: string;
}

export const HISTORY_PAGE = 20;

export const getHistory = (filter: HistoryFilter, offset: number) =>
  authGet<HistoryEntry[]>(
    `/api/v1/auth/game/history/?filter=${filter}&limit=${HISTORY_PAGE}&offset=${offset}`,
    "Falha ao carregar as partidas"
  );

export interface GameDetail {
  public_id: string;
  white_name: string;
  black_name: string;
  player_color: PlayerColor;
  ai_difficulty: Difficulty | null;
  /** SAN, na ordem jogada. */
  moves: string[];
  moves_truncated: boolean;
  result: "white" | "black" | "draw";
  termination: string;
  ended_at: string | null;
}

export interface AnalyzedMove {
  ply: number;
  san: string;
  cp_loss: number | null;
  classification: MoveClass | null;
  best_move_san: string;
}

export type Analysis =
  | { status: "pendente" | "analisando" | "falhou" | "indisponivel" | "inexistente" }
  | {
      status: "pronta";
      white: { accuracy: number | null };
      black: { accuracy: number | null };
      turning_point_ply: number | null;
      moves: AnalyzedMove[];
    };

/** Comentário escrito da partida, gerado a pedido. */
export interface Feedback {
  status:
    | "gerando"
    | "pronto"
    | "erro"
    | "inexistente"
    | "bloqueado"
    | "desligado"
    | "indisponivel";
  sections?: Record<"resumo" | "abertura" | "erro_decisivo" | "recomendacao", string>;
  can_retry?: boolean;
}

const gameUrl = (id: string) => `/api/v1/auth/games/${id}/`;

export const getGame = (id: string) =>
  authGet<GameDetail>(gameUrl(id), "Falha ao carregar a partida");

export const getAnalysis = (id: string) =>
  authGet<Analysis>(`${gameUrl(id)}analysis/`, "Falha ao carregar a análise");

export const getFeedback = (id: string) =>
  authGet<Feedback>(`${gameUrl(id)}analysis/feedback/`, "Falha ao carregar o comentário");

export const requestFeedback = (id: string) =>
  authPost<Feedback>(`${gameUrl(id)}analysis/feedback/`, {}, "Falha ao pedir o comentário");
