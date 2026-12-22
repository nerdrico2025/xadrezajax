import capture from "@/assets/sounds/Capture.mp3";
import mate from "@/assets/sounds/Checkmate.mp3";
import start from "@/assets/sounds/Confirmation.mp3";
import check from "@/assets/sounds/GenericNotify.mp3";
import move from "@/assets/sounds/Move.mp3";
import end from "@/assets/sounds/SocialNotify.mp3";

const SOUNDS = { capture, mate, start, check, move, end };

const cache = new Map<string, HTMLAudioElement>();

export function playSound(name: keyof typeof SOUNDS): void {
  let audio = cache.get(name);
  if (!audio) {
    audio = new Audio(SOUNDS[name]);
    cache.set(name, audio);
  }
  audio.currentTime = 0;
  // O navegador recusa som antes do primeiro toque na página: segue sem som.
  audio.play().catch(() => {});
}
