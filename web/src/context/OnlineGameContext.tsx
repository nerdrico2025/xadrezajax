import { createContext, useCallback, useContext, useEffect, useMemo, useReducer, useRef } from "react";
import type { ReactNode } from "react";
import { useNavigate } from "react-router";
import { io } from "socket.io-client";
import type { Socket } from "socket.io-client";
import { initialOnline, onlineReducer } from "@/lib/onlineGame";
import type { GamePayload, Invite, MovePayload, OnlinePlayer, OnlineState } from "@/lib/onlineGame";
import { playSound } from "@/lib/sound";
import { NODE_URL, errorText } from "@/services/api";
import type { UciMove } from "@/services/engine";
import { getAccessToken, renewSession } from "@/services/session";
import type { PlayerColor } from "@/lib/aiLevels";
import { useAuth } from "./AuthContext";

/** O servidor descarta a proposta em 60 s; a tela desiste antes. */
const DRAW_OFFER_MS = 30_000;
const MATCH_PATH = "/jogar/online";
/** Depois disso, um convite sem resposta é desfeito. */
const INVITE_MS = 60_000;
const OFFLINE_NOTE = "Sem conexão. O lance não foi enviado.";

export interface SearchRequest extends Omit<OnlinePlayer, "id"> {
  time_control: number;
  /** Só parear com quem está nesta arena. */
  arena_id?: number;
}

export interface InviteRequest extends SearchRequest {
  color: PlayerColor;
}

interface OnlineGameValue {
  state: OnlineState;
  connect: () => void;
  /** Ao sair da tela: desiste da busca e esquece a partida terminada. */
  leave: () => void;
  search: (request: SearchRequest) => void;
  cancelSearch: () => void;
  play: (move: UciMove) => void;
  resign: () => void;
  offerDraw: () => void;
  answerDraw: (accept: boolean) => void;
  invite: (friend: { id: number; name: string }, request: InviteRequest) => void;
  acceptInvite: (me: Omit<OnlinePlayer, "id">) => void;
  /** Cancela o convite enviado ou recusa o recebido. */
  closeInvite: () => void;
  dismissInviteNote: () => void;
}

const OnlineGameContext = createContext<OnlineGameValue | null>(null);

interface InvitationPayload {
  from_id: number | string;
  room_code: string;
  time_control: number;
  your_color: PlayerColor | null;
}

interface RatedPayload {
  game_id: string;
  game_public_id?: string | null;
  players: Record<string, { rating: number; delta: number; provisional: boolean; xp?: number }>;
}

export function OnlineGameProvider({ children }: { children: ReactNode }) {
  const myId = String(useAuth().user?.id);
  const [state, dispatch] = useReducer(onlineReducer, initialOnline);
  const socketRef = useRef<Socket | null>(null);
  const searchRef = useRef<SearchRequest | null>(null);
  // Espelho de `state.invite` para os eventos da conexão.
  const inviteRef = useRef<Invite | null>(null);
  const navigate = useNavigate();
  const navigateRef = useRef(navigate);
  useEffect(() => {
    navigateRef.current = navigate;
  }, [navigate]);

  const setInvite = useCallback((invite: Invite | null, note?: string) => {
    inviteRef.current = invite;
    dispatch({ type: "invite", invite, note });
  }, []);

  const disconnect = useCallback(() => {
    socketRef.current?.disconnect();
    socketRef.current = null;
    searchRef.current = null;
  }, []);

  const connect = useCallback(() => {
    if (socketRef.current) return;
    dispatch({ type: "connect" });
    const socket = io(NODE_URL, {
      transports: ["websocket", "polling"],
      // Função, para cada reconexão usar o token atual.
      auth: (send) => send({ token: getAccessToken() }),
      forceNew: true,
    });
    socketRef.current = socket;
    let renewed = false;

    socket.on("connect", () => {
      renewed = false;
      dispatch({ type: "online" });
    });
    socket.on("disconnect", () => dispatch({ type: "offline" }));
    socket.on("connect_error", async () => {
      dispatch({ type: "offline" });
      // `active` = falha de rede, o socket.io tenta de novo sozinho. Senão, o
      // servidor recusou o token.
      if (socket.active) return;
      try {
        if (renewed) throw new Error("token recusado depois de renovado");
        renewed = true;
        await renewSession();
        if (socketRef.current === socket) socket.connect();
      } catch (e) {
        if (socketRef.current !== socket) return;
        disconnect();
        dispatch({ type: "disconnect" });
        dispatch({ type: "stop", reason: { message: errorText(e), code: "connection" } });
      }
    });

    const start = (payload: GamePayload) => {
      searchRef.current = null;
      inviteRef.current = null;
      dispatch({ type: "start", payload, myId, now: Date.now() });
    };
    socket.on("game_start", (payload: GamePayload) => {
      playSound("start");
      start(payload);
      // Um convite aceito começa a partida em qualquer tela do app.
      if (window.location.pathname !== MATCH_PATH) navigateRef.current(MATCH_PATH);
    });
    socket.on("game_rejoined", start);
    socket.on("no_active_game", () => {
      dispatch({ type: "noGame" });
      // A queda da conexão tirou o jogador da fila.
      if (searchRef.current) socket.emit("join_queue", searchRef.current);
    });

    const stopSearch = ({ message, code }: { message: string; code?: string }) => {
      if (searchRef.current) {
        searchRef.current = null;
        dispatch({ type: "stop", reason: { message, code: code ?? null } });
      } else if (inviteRef.current) {
        setInvite(null, message);
      } else {
        dispatch({ type: "note", note: message });
      }
    };
    socket.on("queue_expired", () => stopSearch({ message: "", code: "nobody" }));
    socket.on("error", stopSearch);

    socket.on("move_made", (payload: MovePayload & { check: boolean; gameOver: unknown }) => {
      if (!payload.gameOver) {
        const captured = payload.move.san.includes("x");
        playSound(payload.check ? "check" : captured ? "capture" : "move");
      }
      dispatch({ type: "moved", payload, now: Date.now() });
    });
    socket.on("move_error", ({ message }: { message: string }) =>
      dispatch({ type: "moveFailed", message })
    );
    socket.on(
      "game_over",
      (data: { game_id: string; winner_id: string | null; reason: string }) => {
        playSound(data.reason === "checkmate" ? "mate" : "end");
        dispatch({
          type: "over",
          gameId: data.game_id,
          winnerId: data.winner_id,
          reason: data.reason,
        });
      }
    );
    socket.on("game_rated", ({ game_id, game_public_id, players }: RatedPayload) => {
      const { rating, delta, provisional, xp } = players[myId];
      dispatch({
        type: "rated",
        gameId: game_id,
        rating: { value: rating, delta, provisional, xp, publicId: game_public_id },
      });
    });
    socket.on("opponent_disconnected", () => dispatch({ type: "opponentAway", away: true }));
    socket.on("opponent_reconnected", () => dispatch({ type: "opponentAway", away: false }));
    socket.on("draw_offered", () => dispatch({ type: "draw", draw: "received" }));
    socket.on("draw_declined", () =>
      dispatch({ type: "draw", draw: null, note: "O adversário recusou o empate." })
    );

    const closeRoom = (code: string) => socket.emit("close_room", { code });
    socket.on("room_created", ({ code }: { code: string }) => {
      const invite = inviteRef.current;
      if (invite?.kind === "sent") setInvite({ ...invite, code });
      else closeRoom(code); // Cancelado antes de o código chegar.
    });
    socket.on("invite_error", ({ message }: { message: string }) => setInvite(null, message));
    socket.on("friend_invitation", (data: InvitationPayload) => {
      // Um convite por vez.
      if (inviteRef.current) return closeRoom(data.room_code);
      playSound("start");
      setInvite({
        kind: "received",
        code: data.room_code,
        fromId: Number(data.from_id),
        seconds: data.time_control,
        myColor: data.your_color,
      });
    });
    socket.on("room_closed", ({ code, reason }: { code: string; reason: string }) => {
      const invite = inviteRef.current;
      if (invite?.code !== code) return;
      if (reason === "declined" && invite.kind === "sent") {
        setInvite(null, `${invite.name} não pode jogar agora.`);
      } else {
        setInvite(null, reason === "cancelled" ? "O convite foi cancelado." : undefined);
      }
    });
  }, [myId, disconnect, setInvite]);

  // Sempre conectado: é assim que os amigos veem quem está online e que um
  // convite chega em qualquer tela.
  useEffect(() => {
    connect();
    return disconnect;
  }, [connect, disconnect]);

  const inviteOpen = state.invite !== null;
  useEffect(() => {
    if (!inviteOpen) return;
    const timer = setTimeout(() => {
      const invite = inviteRef.current;
      if (!invite) return;
      if (invite.code) socketRef.current?.emit("close_room", { code: invite.code });
      setInvite(null, invite.kind === "sent" ? `${invite.name} não respondeu.` : undefined);
    }, INVITE_MS);
    return () => clearTimeout(timer);
  }, [inviteOpen, setInvite]);

  useEffect(() => {
    if (!state.draw) return;
    const timer = setTimeout(() => dispatch({ type: "draw", draw: null }), DRAW_OFFER_MS);
    return () => clearTimeout(timer);
  }, [state.draw]);

  const gameId = state.game?.id;
  const value = useMemo<OnlineGameValue>(() => {
    /** Só com conexão: offline, o socket.io guardaria a mensagem para depois. */
    const send = (event: string, data: object = {}): boolean => {
      const socket = socketRef.current;
      if (!socket?.connected) return false;
      socket.emit(event, { game_id: gameId, ...data });
      return true;
    };
    return {
      state,
      connect,
      leave: () => {
        if (searchRef.current) send("leave_queue");
        searchRef.current = null;
        dispatch({ type: "leave" });
      },
      search: (request) => {
        searchRef.current = request;
        dispatch({ type: "search" });
        // Sem conexão, entra na fila assim que ela voltar.
        if (socketRef.current?.connected) socketRef.current.emit("join_queue", request);
      },
      cancelSearch: () => {
        searchRef.current = null;
        send("leave_queue");
        dispatch({ type: "stop" });
      },
      play: (move) => {
        if (send("make_move", move)) dispatch({ type: "send", move });
        else dispatch({ type: "note", note: OFFLINE_NOTE });
      },
      resign: () => {
        if (!send("resign")) dispatch({ type: "note", note: "Sem conexão. Tente de novo." });
      },
      offerDraw: () => {
        if (send("offer_draw")) dispatch({ type: "draw", draw: "sent" });
      },
      answerDraw: (accept) => {
        send(accept ? "accept_draw" : "decline_draw");
        dispatch({ type: "draw", draw: null });
      },
      invite: (friend, request) => {
        if (send("invite_friend", { to_user_id: friend.id, meta: request })) {
          setInvite({ kind: "sent", name: friend.name, code: null });
        } else {
          setInvite(null, "Sem conexão. Tente de novo.");
        }
      },
      acceptInvite: (me) => {
        const code = inviteRef.current?.code;
        if (!send("join_room", { code, meta: me })) setInvite(null, "Sem conexão. Tente de novo.");
      },
      closeInvite: () => {
        const code = inviteRef.current?.code;
        if (code) send("close_room", { code });
        setInvite(null);
      },
      dismissInviteNote: () => setInvite(null),
    };
  }, [state, gameId, connect, setInvite]);

  return <OnlineGameContext.Provider value={value}>{children}</OnlineGameContext.Provider>;
}

export function useOnlineGame(): OnlineGameValue {
  const value = useContext(OnlineGameContext);
  if (!value) throw new Error("useOnlineGame fora do OnlineGameProvider");
  return value;
}
