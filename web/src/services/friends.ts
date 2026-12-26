import { authDelete, authGet, authPost } from "./session";

export interface Friend {
  /** O jogador; a amizade tem o próprio id. */
  id: number;
  friendship_id: number;
  username: string | null;
  full_name: string;
  avatar: string | null;
  is_online: boolean;
}

export interface FriendRequest {
  id: number;
  username: string | null;
  full_name: string;
  avatar: string | null;
}

const BASE = "/api/v1/auth/friends/";

export const getFriends = () => authGet<Friend[]>(BASE, "Falha ao carregar os amigos");

export const getFriendRequests = () =>
  authGet<FriendRequest[]>(`${BASE}requests/`, "Falha ao carregar os pedidos");

export const requestFriend = (username: string) =>
  authPost(`${BASE}request/`, { username }, "Falha ao enviar o pedido");

export const acceptFriend = (requestId: number) =>
  authPost(`${BASE}${requestId}/`, {}, "Falha ao aceitar o pedido");

/** Recusa um pedido ou desfaz a amizade. */
export const removeFriend = (friendshipId: number) =>
  authDelete(`${BASE}${friendshipId}/`, "Falha ao remover");
