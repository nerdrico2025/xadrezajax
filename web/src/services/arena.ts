import { authDelete, authGet, authPost } from "./session";

export interface Arena {
  id: number;
  name: string;
  starts_at: string;
  ends_at: string;
  /** Segundos por jogador. */
  time_control: number;
  format: "arena" | "swiss";
  /** Só no Suíço. */
  rounds: number;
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
  /** Falso para quem saiu do Suíço ou faltou a uma partida. */
  active: boolean;
  /** Rodada do Suíço em andamento; 0 antes da primeira. */
  round: number;
  /** A partida do jogador nessa rodada. */
  pairing: {
    /** null na folga. */
    opponent: ArenaPlayer | null;
    color: "w" | "b";
    /** Até quando entrar. */
    deadline: string;
    started: boolean;
    over: boolean;
  } | null;
  standings: (ArenaPlayer & { rank: number; points: number; games: number })[];
}

const URL = "/api/v1/auth/arenas/";

export const getArenas = () => authGet<ArenaList>(URL, "Falha ao carregar os torneios");

export const getArena = (id: number) =>
  authGet<ArenaDetails>(`${URL}${id}/`, "Falha ao carregar o torneio");

export const joinArena = (id: number) =>
  authPost<ArenaDetails>(`${URL}${id}/`, {}, "Falha ao fazer a inscrição");

export const leaveArena = (id: number) =>
  authDelete(`${URL}${id}/`, "Falha ao sair do torneio");
