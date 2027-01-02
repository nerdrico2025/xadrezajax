import type { UciMove } from "@/services/engine";
import type { RatingModality } from "@/services/player";
import type { PlayerColor } from "./aiLevels";
import { replay } from "./aiGame";

/** Tempos que o servidor aceita entre humanos: sempre com relógio. */
export const ONLINE_TIMES = [60, 180, 300, 600, 900];

/** Mesma divisão do servidor. */
export function modalityFor(seconds: number): RatingModality {
  if (seconds < 180) return "bullet";
  return seconds <= 600 ? "blitz" : "rapid";
}

export const END_TITLES = { win: "Vitória!", loss: "Derrota", draw: "Empate" };

/** Motivos de fim que o servidor grava. */
export const END_REASONS: Record<string, string> = {
  checkmate: "Por xeque-mate",
  stalemate: "Rei afogado",
  repetition: "Posição repetida três vezes",
  insufficient: "Sem material para dar mate",
  draw: "50 lances sem captura nem peão",
  timeout: "No tempo",
  resign: "Por desistência",
  abandon: "Por abandono",
  agreement: "De comum acordo",
  aborted: "Um dos jogadores não fez o primeiro lance a tempo",
};

export interface OnlinePlayer {
  id: string;
  full_name?: string | null;
  username?: string | null;
  rating?: number | null;
  avatar?: string | null;
}

export const playerName = (player: OnlinePlayer): string =>
  player.full_name || player.username || "Adversário";

export interface OnlineResult {
  /** null = terminou enquanto este jogador estava sem conexão. */
  outcome: "win" | "loss" | "draw" | null;
  reason: string;
}

export interface OnlineGame {
  id: string;
  me: OnlinePlayer;
  opponent: OnlinePlayer;
  myColor: PlayerColor;
  timeControl: number;
  /** Arena do clube a que a partida pertence. */
  arenaId: number | null;
  moves: string[];
  /** Tempo de cada lado no momento `since`. */
  clock: Record<PlayerColor, number>;
  /** Desde quando corre o relógio de quem está na vez; null antes do 1º lance. */
  since: number | null;
  /** Lance enviado, à espera da confirmação do servidor. */
  pending: UciMove | null;
  result: OnlineResult | null;
  rating: {
    value: number;
    delta: number;
    provisional: boolean;
    xp?: number;
    /** Endereço da partida para a análise. */
    publicId?: string | null;
  } | null;
}

/** Convite para uma partida ao vivo entre amigos. */
export type Invite =
  /** `code` chega do servidor logo depois do envio. */
  | { kind: "sent"; name: string; code: string | null }
  | {
      kind: "received";
      code: string;
      fromId: number;
      seconds: number;
      myColor: PlayerColor | null;
    };

export interface OnlineState {
  phase: "off" | "connecting" | "ready" | "searching" | "playing";
  /** Há conexão com o servidor agora. */
  online: boolean;
  game: OnlineGame | null;
  opponentAway: boolean;
  draw: "sent" | "received" | null;
  /** Aviso curto durante a partida. */
  note: string | null;
  /** Por que a busca (ou a conexão) parou. */
  stopped: { message: string; code: string | null } | null;
  invite: Invite | null;
  /** Como terminou o último convite que não virou partida. */
  inviteNote: string | null;
}

/** Formato de `game_start` e `game_rejoined`. */
export interface GamePayload {
  game_id: string;
  white: OnlinePlayer;
  black: OnlinePlayer;
  time_control: number;
  arena_id?: number | null;
  white_time_ms: number;
  black_time_ms: number;
  moves: string[];
}

export interface MovePayload {
  game_id: string;
  move: { san: string };
  white_time_ms: number;
  black_time_ms: number;
}

export type OnlineAction =
  | { type: "connect" }
  | { type: "disconnect" }
  | { type: "leave" }
  | { type: "invite"; invite: Invite | null; note?: string }
  | { type: "online" }
  | { type: "offline" }
  | { type: "noGame" }
  | { type: "search" }
  | { type: "stop"; reason?: OnlineState["stopped"] }
  | { type: "start"; payload: GamePayload; myId: string; now: number }
  | { type: "send"; move: UciMove }
  | { type: "moved"; payload: MovePayload; now: number }
  | { type: "moveFailed"; message: string }
  | { type: "over"; gameId: string; winnerId: string | null; reason: string }
  | { type: "rated"; gameId: string; rating: OnlineGame["rating"] }
  | { type: "opponentAway"; away: boolean }
  | { type: "draw"; draw: OnlineState["draw"]; note?: string }
  | { type: "note"; note: string };

export const initialOnline: OnlineState = {
  phase: "off",
  online: false,
  game: null,
  opponentAway: false,
  draw: null,
  note: null,
  stopped: null,
  invite: null,
  inviteNote: null,
};

function startGame({ payload, myId, now }: Extract<OnlineAction, { type: "start" }>): OnlineGame {
  const isWhite = String(payload.white.id) === myId;
  return {
    id: payload.game_id,
    me: isWhite ? payload.white : payload.black,
    opponent: isWhite ? payload.black : payload.white,
    myColor: isWhite ? "w" : "b",
    timeControl: payload.time_control,
    arenaId: payload.arena_id ?? null,
    moves: payload.moves,
    clock: { w: payload.white_time_ms, b: payload.black_time_ms },
    since: payload.moves.length > 0 ? now : null,
    pending: null,
    result: null,
    rating: null,
  };
}

/** Encerra a partida, com o relógio parado no tempo que restava. */
function finish(state: OnlineState, result: OnlineResult): OnlineState {
  const game = state.game!;
  return {
    ...state,
    phase: "ready",
    game: { ...game, result, since: null, pending: null },
    draw: null,
    note: null,
    opponentAway: false,
  };
}

export function onlineReducer(state: OnlineState, action: OnlineAction): OnlineState {
  const { game } = state;
  switch (action.type) {
    case "connect":
      return { ...initialOnline, phase: "connecting" };
    case "disconnect":
      return initialOnline;
    case "leave":
      // Saiu da tela: a busca e o resultado ficam para trás, a partida não.
      if (state.phase === "playing" || state.phase === "connecting") return state;
      return { ...state, phase: "ready", game: null, stopped: null };
    case "invite":
      return { ...state, invite: action.invite, inviteNote: action.note ?? null };
    case "online":
      return { ...state, online: true };
    case "offline":
      return { ...state, online: false };
    case "noGame":
      if (state.phase === "playing") return finish(state, { outcome: null, reason: "missed" });
      return state.phase === "connecting" ? { ...state, phase: "ready" } : state;
    case "search":
      return { ...state, phase: "searching", game: null, stopped: null };
    case "stop":
      return {
        ...state,
        phase: "ready",
        stopped: action.reason ?? null,
      };
    case "start":
      return { ...initialOnline, phase: "playing", online: true, game: startGame(action) };
    case "draw":
      return state.phase === "playing"
        ? { ...state, draw: action.draw, note: action.note ?? state.note }
        : state;
    case "note":
      return { ...state, note: action.note };
    case "opponentAway":
      return { ...state, opponentAway: action.away };
  }

  // Daqui em diante, eventos de uma partida: os atrasados, de outra, não valem.
  if (!game) return state;
  switch (action.type) {
    case "send":
      return { ...state, game: { ...game, pending: action.move }, note: null };
    case "moveFailed":
      return { ...state, game: { ...game, pending: null }, note: action.message };
    case "moved": {
      const { payload } = action;
      if (payload.game_id !== game.id) return state;
      return {
        ...state,
        note: null,
        game: {
          ...game,
          moves: [...game.moves, payload.move.san],
          clock: { w: payload.white_time_ms, b: payload.black_time_ms },
          since: action.now,
          pending: null,
        },
      };
    }
    case "over": {
      if (action.gameId !== game.id || game.result) return state;
      const outcome =
        action.winnerId === null
          ? "draw"
          : String(action.winnerId) === String(game.me.id)
            ? "win"
            : "loss";
      return finish(state, { outcome, reason: action.reason });
    }
    case "rated":
      return action.gameId === game.id
        ? { ...state, game: { ...game, rating: action.rating } }
        : state;
  }
}

/** Posição na tela: a confirmada, mais o lance que está a caminho. */
export function onlineBoard(game: OnlineGame) {
  const chess = replay(game.moves);
  const turn = chess.turn();
  if (game.pending) chess.move(game.pending);
  return { chess, turn, history: chess.history({ verbose: true }) };
}
