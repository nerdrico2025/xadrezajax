import { createContext, useCallback, useContext, useEffect, useMemo, useReducer, useRef } from "react";
import type { ReactNode } from "react";
import { io } from "socket.io-client";
import type { Socket } from "socket.io-client";
import { initialOnline, onlineReducer } from "@/lib/onlineGame";
import type { GamePayload, MovePayload, OnlinePlayer, OnlineState } from "@/lib/onlineGame";
import { playSound } from "@/lib/sound";
import { getItem, removeItem, setItem } from "@/lib/storage";
import { NODE_URL, errorText } from "@/services/api";
import type { UciMove } from "@/services/engine";
import { getAccessToken, renewSession } from "@/services/session";
import { useAuth } from "./AuthContext";

/** Id da partida em andamento. Ao recarregar a página, reconecta sozinho: sem
 *  conexão, o servidor dá a derrota por abandono em até um minuto. */
const ACTIVE_KEY = "onlineGame";
/** O servidor descarta a proposta em 60 s; a tela desiste antes. */
const DRAW_OFFER_MS = 30_000;
const OFFLINE_NOTE = "Sem conexão. O lance não foi enviado.";

export interface SearchRequest extends Omit<OnlinePlayer, "id"> {
  time_control: number;
}

interface OnlineGameValue {
  state: OnlineState;
  connect: () => void;
  /** Desconecta, a não ser que haja uma partida em andamento. */
  release: () => void;
  search: (request: SearchRequest) => void;
  cancelSearch: () => void;
  play: (move: UciMove) => void;
  resign: () => void;
  offerDraw: () => void;
  answerDraw: (accept: boolean) => void;
}

const OnlineGameContext = createContext<OnlineGameValue | null>(null);

interface RatedPayload {
  game_id: string;
  players: Record<string, { rating: number; delta: number; provisional: boolean }>;
}

export function OnlineGameProvider({ children }: { children: ReactNode }) {
  const myId = String(useAuth().user?.id);
  const [state, dispatch] = useReducer(onlineReducer, initialOnline);
  const socketRef = useRef<Socket | null>(null);
  const searchRef = useRef<SearchRequest | null>(null);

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
      setItem(ACTIVE_KEY, payload.game_id);
      dispatch({ type: "start", payload, myId, now: Date.now() });
    };
    socket.on("game_start", (payload: GamePayload) => {
      playSound("start");
      start(payload);
    });
    socket.on("game_rejoined", start);
    socket.on("no_active_game", () => {
      removeItem(ACTIVE_KEY);
      dispatch({ type: "noGame" });
      // A queda da conexão tirou o jogador da fila.
      if (searchRef.current) socket.emit("join_queue", searchRef.current);
    });

    const stopSearch = ({ message, code }: { message: string; code?: string }) => {
      if (searchRef.current) {
        searchRef.current = null;
        dispatch({ type: "stop", reason: { message, code: code ?? null } });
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
        removeItem(ACTIVE_KEY);
        playSound(data.reason === "checkmate" ? "mate" : "end");
        dispatch({
          type: "over",
          gameId: data.game_id,
          winnerId: data.winner_id,
          reason: data.reason,
        });
      }
    );
    socket.on("game_rated", ({ game_id, players }: RatedPayload) => {
      const { rating, delta, provisional } = players[myId];
      dispatch({ type: "rated", gameId: game_id, rating: { value: rating, delta, provisional } });
    });
    socket.on("opponent_disconnected", () => dispatch({ type: "opponentAway", away: true }));
    socket.on("opponent_reconnected", () => dispatch({ type: "opponentAway", away: false }));
    socket.on("draw_offered", () => dispatch({ type: "draw", draw: "received" }));
    socket.on("draw_declined", () =>
      dispatch({ type: "draw", draw: null, note: "O adversário recusou o empate." })
    );
  }, [myId, disconnect]);

  useEffect(() => {
    if (getItem(ACTIVE_KEY)) connect();
    return disconnect;
  }, [connect, disconnect]);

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
      release: () => {
        if (getItem(ACTIVE_KEY)) return;
        disconnect();
        dispatch({ type: "disconnect" });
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
    };
  }, [state, gameId, connect, disconnect]);

  return <OnlineGameContext.Provider value={value}>{children}</OnlineGameContext.Provider>;
}

export function useOnlineGame(): OnlineGameValue {
  const value = useContext(OnlineGameContext);
  if (!value) throw new Error("useOnlineGame fora do OnlineGameProvider");
  return value;
}
