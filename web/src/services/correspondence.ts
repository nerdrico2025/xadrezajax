import type { PlayerColor } from "@/lib/aiLevels";
import { ApiError } from "./api";
import { authDelete, authGet, authPost } from "./session";

export type DaysPerMove = 1 | 3 | 7;

/** Sempre do ponto de vista de quem pediu. */
export interface CorrespondenceGame {
  id: number;
  status: "pending" | "active" | "finished";
  time_control_days: DaysPerMove;
  fen: string;
  moves: string[];
  /** null enquanto o desafio não foi aceito. */
  my_color: PlayerColor | null;
  is_my_turn: boolean | null;
  is_challenger: boolean;
  opponent: {
    id: number;
    username: string | null;
    full_name: string;
    avatar: string | null;
    rating: number;
  };
  result: "white" | "black" | "draw" | "";
  termination: string;
  current_deadline: string | null;
}

export interface Friend {
  id: number;
  username: string | null;
  full_name: string;
  avatar: string | null;
}

const BASE = "/api/v1/auth/correspondence/";
const QUEUE = `${BASE}matchmaking/`;

export const listCorrespondence = () =>
  authGet<CorrespondenceGame[]>(BASE, "Falha ao carregar as partidas");

export const getCorrespondence = (id: number) =>
  authGet<CorrespondenceGame>(`${BASE}${id}/`, "Falha ao carregar a partida");

export const sendMove = (id: number, move: string) =>
  authPost<CorrespondenceGame>(`${BASE}${id}/move/`, { move }, "Falha ao enviar o lance");

export const resignCorrespondence = (id: number) =>
  authPost<CorrespondenceGame>(`${BASE}${id}/resign/`, {}, "Falha ao desistir");

export const challenge = (username: string, days: DaysPerMove) =>
  authPost<CorrespondenceGame>(
    `${BASE}challenge/`,
    { username, time_control_days: days },
    "Falha ao desafiar"
  );

export const answerChallenge = (id: number, accept: boolean) =>
  authPost(`${BASE}${id}/respond/`, { accept }, "Falha ao responder ao desafio");

export const cancelChallenge = (id: number) =>
  authDelete(`${BASE}${id}/`, "Falha ao cancelar o desafio");

/** Prazos em que o jogador está na fila, à espera de um adversário. */
export const getWaitingDays = async () =>
  (await authGet<{ waiting_days: DaysPerMove[] }>(QUEUE, "Falha ao consultar a fila"))
    .waiting_days;

export const joinQueue = (days: DaysPerMove) =>
  authPost<{ queued: true } | ({ queued: false } & CorrespondenceGame)>(
    QUEUE,
    { time_control_days: days },
    "Falha ao procurar adversário"
  );

export const leaveQueue = (days: DaysPerMove) =>
  authDelete(QUEUE, "Falha ao sair da fila", { time_control_days: days });

export const getFriends = () =>
  authGet<Friend[]>("/api/v1/auth/friends/", "Falha ao carregar os amigos");

/** O jogador bateu no limite de partidas simultâneas do plano grátis. */
export const isGameLimit = (e: unknown): boolean => e instanceof ApiError && e.code === "limit";
