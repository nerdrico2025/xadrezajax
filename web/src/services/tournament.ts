import type { Difficulty, PlayerColor } from "@/lib/aiLevels";
import type { LegendId } from "@/lib/legends";
import { authDelete, authGet, authPost } from "./session";

export type RoundResult = "win" | "draw" | "loss";
/** "me" é o próprio jogador. */
export type TournamentPlayer = "me" | LegendId;

export interface TournamentRound {
  opponent: LegendId;
  color: PlayerColor;
  result: RoundResult | null;
  /** O outro jogo da rodada; resultado do ponto de vista do primeiro. */
  others: { players: [LegendId, LegendId]; result: RoundResult | null };
}

export interface Tournament {
  id: number;
  difficulty: Difficulty;
  time_control: number | null;
  /** Contada a partir de 1; null com o torneio encerrado. */
  current_round: number | null;
  rounds: TournamentRound[];
  standings: { player: TournamentPlayer; points: number; rank: number }[];
  won: boolean;
}

export interface TournamentState {
  tournament: Tournament | null;
  titles: number;
}

const URL = "/api/v1/auth/training-tournament/";

export const getTournament = () =>
  authGet<TournamentState>(URL, "Falha ao carregar o torneio");

export const startTournament = (difficulty: Difficulty, timeControl: number | null) =>
  authPost<TournamentState>(
    URL,
    { difficulty, time_control: timeControl },
    "Falha ao criar o torneio"
  );

export const abandonTournament = () => authDelete(URL, "Falha ao abandonar o torneio");
