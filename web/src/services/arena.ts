import { authGet, authPost } from "./session";

export interface Arena {
  id: number;
  name: string;
  starts_at: string;
  ends_at: string;
  /** Segundos por jogador. */
  time_control: number;
}

export interface ArenaPlayer {
  user_id: number;
  name: string;
  avatar: string | null;
}

export interface ArenaList {
  upcoming: (Arena & { players: number; joined: boolean })[];
  past: (Arena & { champions: ArenaPlayer[] })[];
}

export interface ArenaDetails extends Arena {
  requires_premium: boolean;
  joined: boolean;
  standings: (ArenaPlayer & { rank: number; points: number; games: number })[];
}

const URL = "/api/v1/auth/arenas/";

export const getArenas = () => authGet<ArenaList>(URL, "Falha ao carregar as arenas");

export const getArena = (id: number) =>
  authGet<ArenaDetails>(`${URL}${id}/`, "Falha ao carregar a arena");

export const joinArena = (id: number) =>
  authPost<ArenaDetails>(`${URL}${id}/`, {}, "Falha ao fazer a inscrição");
