import type { DivisionId } from "@/lib/league";
import { authGet } from "./session";

export interface League {
  division: DivisionId;
  /** Da mais baixa à mais alta. */
  divisions: { id: DivisionId; name: string; min_rating: number }[];
  /** null na divisão mais alta. */
  points_to_next: number | null;
  rating: number;
  /** Variação do rating na temporada. */
  change: number;
  games: number;
  /** null fora da tabela. */
  position: number | null;
  ends_at: string;
  requires_premium: boolean;
  players: {
    user_id: number;
    name: string;
    avatar: string | null;
    rank: number;
    rating: number;
    change: number;
  }[];
}

export const getLeague = () => authGet<League>("/api/v1/auth/league/", "Falha ao carregar a Liga");
