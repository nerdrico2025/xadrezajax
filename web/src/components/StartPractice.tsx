import { PlayIcon } from "@phosphor-icons/react";
import { useState } from "react";
import { useNavigate } from "react-router";
import { Sheet } from "@/components/Sheet";
import { loadGame, saveGame } from "@/lib/savedGame";
import type { SavedAiGame } from "@/lib/savedGame";

interface StartPracticeProps {
  label: string;
  className: string;
  game: () => SavedAiGame;
}

/** Botão que começa um treino contra a IA. Só cabe uma partida em andamento,
 *  então confirma antes de descartar a que existir. */
export function StartPractice({ label, className, game }: StartPracticeProps) {
  const navigate = useNavigate();
  const [replacing, setReplacing] = useState(false);
  const start = () => {
    saveGame(game());
    navigate("/jogar/ia/partida");
  };
  return (
    <>
      <button
        type="button"
        className={`btn ${className}`}
        onClick={() => (loadGame() ? setReplacing(true) : start())}
      >
        <PlayIcon size={20} weight="duotone" /> {label}
      </button>
      {replacing && (
        <Sheet
          title="Começar este treino?"
          confirmLabel="Começar"
          onConfirm={start}
          onCancel={() => setReplacing(false)}
        >
          Você tem uma partida contra a IA em andamento. Ela será descartada.
        </Sheet>
      )}
    </>
  );
}
