import alekhine from "@/assets/avatars/alekhine.webp";
import botvinnik from "@/assets/avatars/botvinnik.webp";
import capablanca from "@/assets/avatars/capablanca.webp";
import fischer from "@/assets/avatars/fischer.webp";
import menchik from "@/assets/avatars/menchik.webp";
import morphy from "@/assets/avatars/morphy.webp";
import petrosian from "@/assets/avatars/petrosian.webp";
import tal from "@/assets/avatars/tal.webp";

export interface AjaxAvatar {
  name: string;
  image: string;
  /** Código da conquista que libera o avatar. */
  unlockedBy?: string;
}

/** Avatares AJAX: metade livre, metade por conquista. */
export const AJAX_AVATARS: AjaxAvatar[] = [
  { name: "Capablanca", image: capablanca },
  { name: "Menchik", image: menchik },
  { name: "Morphy", image: morphy },
  { name: "Alekhine", image: alekhine },
  { name: "Botvinnik", image: botvinnik, unlockedBy: "games_10" },
  { name: "Petrosian", image: petrosian, unlockedBy: "first_rated_win" },
  { name: "Fischer", image: fischer, unlockedBy: "win_streak_3" },
  { name: "Tal", image: tal, unlockedBy: "fast_mate_10" },
];
