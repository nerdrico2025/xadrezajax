import type { PieceSymbol } from "chess.js";
import { authDelete, authGet, authPost } from "./session";

export interface TeamSummary {
  id: number;
  name: string;
  piece: PieceSymbol;
  rank: number;
  /** XP dos membros no mês. */
  points: number;
  members: number;
  /** Rating médio; null sem membros. */
  rating: number | null;
}

export interface TeamBoard {
  /** A equipe do jogador. */
  mine: number | null;
  ends_at: string;
  teams: TeamSummary[];
}

export interface TeamDetails {
  id: number;
  name: string;
  piece: PieceSymbol;
  joined: boolean;
  has_other_team: boolean;
  members: {
    user_id: number;
    name: string;
    avatar: string | null;
    points: number;
    rating: number;
  }[];
}

const URL = "/api/v1/auth/teams/";

export const getTeams = () => authGet<TeamBoard>(URL, "Falha ao carregar as equipes");
export const getTeam = (id: number) =>
  authGet<TeamDetails>(`${URL}${id}/`, "Falha ao carregar a equipe");
export const joinTeam = (id: number) =>
  authPost<TeamDetails>(`${URL}${id}/`, {}, "Falha ao entrar na equipe");
export const leaveTeam = (id: number) => authDelete(`${URL}${id}/`, "Falha ao sair da equipe");
