import type { Difficulty, PlayerColor } from "@/lib/aiLevels";
import { modalityFor } from "@/lib/onlineGame";
import type { OnlinePlayer } from "@/lib/onlineGame";
import { API_URL, toApiError } from "./api";
import type { AuthUser } from "./auth";
import { authGet, authPatch, authPost } from "./session";

export type RatingModality = "bullet" | "blitz" | "rapid";

/** Partidas com rating até a modalidade sair da calibração (PROVISIONAL_GAMES no backend). */
export const PROVISIONAL_GAMES = 20;

export interface ModalityRating {
  rating: number;
  games_played: number;
  /** Ainda em calibração (primeiras partidas na modalidade). */
  provisional: boolean;
}

export interface StatsBlock {
  wins: number;
  losses: number;
  draws: number;
  total: number;
}

export interface UserProfile {
  full_name: string;
  username: string | null;
  avatar: string | null;
  ratings: Record<RatingModality, ModalityRating>;
  stats_ranked: StatsBlock;
  stats_casual: StatsBlock;
}

export const getProfile = () =>
  authGet<UserProfile>("/api/v1/auth/profile/", "Falha ao carregar o perfil");

/** O rating depois de uma partida. */
export interface RatingPoint {
  rating: number;
  played_at: string;
}

/** Últimas partidas de cada modalidade, da mais antiga para a mais nova. */
export const getRatingHistory = () =>
  authGet<Record<RatingModality, RatingPoint[]>>(
    "/api/v1/auth/rating-history/",
    "Falha ao carregar o gráfico de rating"
  );

export const saveUsername = (username: string) =>
  authPatch<UserProfile>(
    "/api/v1/auth/profile/",
    { username },
    "Falha ao salvar o nome de usuário"
  );

export interface ProfileChanges {
  full_name?: string;
  username?: string;
  /** Imagem nova, ou null para ficar sem foto. */
  avatar?: File | null;
}

export function saveProfile({ avatar, ...fields }: ProfileChanges): Promise<UserProfile> {
  let body: FormData | ProfileChanges = { ...fields, avatar };
  if (avatar) {
    body = new FormData();
    for (const [key, value] of Object.entries(fields)) body.append(key, value);
    body.append("avatar", avatar);
  }
  return authPatch("/api/v1/auth/profile/", body, "Falha ao salvar o perfil");
}

/** Aceita o nome de usuário colado com "@". */
export const cleanUsername = (value: string): string => value.trim().replace(/^@/, "");

export function avatarUrl(path: string | null): string | null {
  if (!path) return null;
  if (!path.startsWith("http")) return `${API_URL}${path}`;
  // Atrás do proxy o backend pode montar a URL em http://, que o navegador
  // bloqueia numa página https.
  return API_URL.startsWith("https://") ? path.replace(/^http:/, "https:") : path;
}

/** Como este jogador aparece para o adversário numa partida ao vivo. */
export const playerCard = (
  user: AuthUser,
  profile: UserProfile | null,
  seconds: number
): Omit<OnlinePlayer, "id"> => ({
  full_name: user.full_name,
  username: user.username,
  rating: profile?.ratings[modalityFor(seconds)].rating ?? user.rating,
  avatar: avatarUrl(profile?.avatar ?? null),
});

/** Foto anunciada por outro jogador: só vale se estiver no nosso servidor. */
export const ownAvatar = (url: string | null | undefined): string | null =>
  url?.startsWith(`${API_URL}/`) ? url : null;

export interface CampaignLevelProgress {
  nivel: Difficulty;
  desbloqueado: boolean;
  vitorias: number;
  vitorias_para_desbloquear: number;
  selo_concedido: boolean;
}

export const getCampaignProgress = () =>
  authGet<CampaignLevelProgress[]>("/api/v1/auth/campaign/", "Falha ao carregar a Campanha");

export interface Achievement {
  code: string;
  nome: string;
  descricao: string;
  conquistada: boolean;
  progresso?: { atual: number; alvo: number };
}

export type NewAchievement = Pick<Achievement, "code" | "nome" | "descricao">;

export const getAchievements = () =>
  authGet<Achievement[]>("/api/v1/auth/achievements/", "Falha ao carregar as conquistas");

export const markAchievementsSeen = (codes: string[]) =>
  authPost("/api/v1/auth/achievements/seen/", { codes }, "Falha ao marcar as conquistas");

export interface LeaderboardEntry {
  rank: number;
  user_id: number;
  username: string;
  full_name: string;
  avatar: string | null;
  rating: number;
  provisional: boolean;
}

export async function getLeaderboard(): Promise<LeaderboardEntry[]> {
  const res = await fetch(`${API_URL}/api/v1/auth/leaderboard/?limit=50`);
  if (!res.ok) throw await toApiError(res, "Falha ao carregar o ranking");
  return res.json();
}

export interface CanPlayState {
  can_play: boolean;
  /** null no plano pago (sem limite). */
  remaining_games_today: number | null;
}

export const getCanPlay = () =>
  authGet<CanPlayState>("/api/v1/payments/can-play/", "Falha ao verificar o limite de partidas");

export interface AiGameReport {
  result: "win" | "loss" | "draw";
  difficulty: Difficulty;
  /** Lenda enfrentada; não conta na Campanha. */
  legend?: string;
  tournament?: number;
  /** Segundos do relógio; null = sem tempo. */
  timeControl: number | null;
  moves: string[];
  playerColor: PlayerColor;
  termination: string;
  finalFen: string;
  /** O jogador usou Dica, Ameaças ou Voltar: a vitória não conta na Campanha. */
  assisted: boolean;
}

export const reportAiResult = (game: AiGameReport) =>
  authPost<{
    conquistas_novas?: NewAchievement[];
    xp?: number;
    game_public_id?: string | null;
  }>(
    "/api/v1/auth/game/ai-result/",
    {
      result: game.result,
      difficulty: game.difficulty,
      legend: game.legend,
      tournament: game.tournament,
      time_control: game.timeControl,
      moves: game.moves,
      player_color: game.playerColor,
      termination: game.termination,
      final_fen: game.finalFen,
      assisted: game.assisted,
    },
    "Falha ao salvar a partida"
  );
