import crown from "@/assets/badges/crown.webp";
import knight from "@/assets/badges/knight.webp";
import lightning from "@/assets/badges/lightning.webp";
import shield from "@/assets/badges/shield.webp";
import star from "@/assets/badges/star.webp";
import trophy from "@/assets/badges/trophy.webp";

const BY_CODE: Record<string, string> = {
  first_win: knight,
  first_rated_win: crown,
  games_10: shield,
  games_50: trophy,
  win_streak_3: star,
  fast_mate_10: lightning,
  puzzle_streak_7: crown,
};

/** Selo de uma conquista. Código novo no servidor cai na estrela. */
export const badgeImage = (code: string): string => BY_CODE[code] ?? star;
