import { InfoIcon } from "@phosphor-icons/react";
import { useState } from "react";
import { useNavigate } from "react-router";
import { Board } from "@/components/Board";
import { LoadError } from "@/components/LoadError";
import { useAuth } from "@/context/AuthContext";
import { FIRST_GAME_DIFFICULTY, MATE_DIAGRAMS } from "@/lib/onboarding";
import type { OnboardingExperience, OnboardingFrequency } from "@/lib/onboarding";
import { pieceImage } from "@/lib/pieces";
import { createGame, saveGame } from "@/lib/savedGame";
import { errorText } from "@/services/api";
import { submitOnboarding } from "@/services/auth";

const EXPERIENCES: { value: OnboardingExperience; label: string; image: string }[] = [
  { value: "never", label: "Nunca joguei", image: pieceImage("w", "p") },
  { value: "casual", label: "Às vezes", image: pieceImage("w", "n") },
  { value: "frequent", label: "Sempre", image: pieceImage("w", "k") },
];

const FREQUENCIES: { value: OnboardingFrequency; label: string }[] = [
  { value: "casual", label: "De vez em quando" },
  { value: "weekly", label: "Algumas vezes por semana" },
  { value: "daily", label: "Todo dia" },
];

const TITLES = ["Você já joga?", "Onde as brancas dão mate em 1?", "Quanto você quer jogar?"];

export function Onboarding() {
  const { updateUser } = useAuth();
  const navigate = useNavigate();
  const [experience, setExperience] = useState<OnboardingExperience | null>(null);
  const [foundMate, setFoundMate] = useState<boolean | null>(null);
  const [frequency, setFrequency] = useState<OnboardingFrequency | null>(null);
  const [error, setError] = useState<string | null>(null);

  const step = experience === null ? 0 : foundMate === null ? 1 : 2;

  const finish = async (chosen: OnboardingFrequency) => {
    if (!experience || foundMate === null) return;
    setFrequency(chosen);
    setError(null);
    try {
      const result = await submitOnboarding(experience, foundMate, chosen);
      updateUser({ onboarding_completed: true, rating: result.rating });
      if (result.level) {
        // A estreia é de brancas e sem relógio, sem pressão de tempo.
        saveGame(createGame(FIRST_GAME_DIFFICULTY[result.level], "w", null));
        navigate("/jogar/ia/partida", { replace: true });
      } else {
        navigate("/", { replace: true });
      }
    } catch (e) {
      setError(errorText(e));
    }
  };

  return (
    <main className="page page--full">
      <div className="progress" role="img" aria-label={`Passo ${step + 1} de 3`}>
        <div style={{ width: `${((step + 1) / 3) * 100}%` }} />
      </div>
      <h1>{TITLES[step]}</h1>

      {step === 0 && (
        <div className="choices">
          {EXPERIENCES.map((o) => (
            <button
              key={o.value}
              type="button"
              className="choice"
              onClick={() => setExperience(o.value)}
            >
              <img src={o.image} alt="" width={64} height={64} />
              {o.label}
            </button>
          ))}
        </div>
      )}

      {step === 1 && (
        <div className="stack">
          {MATE_DIAGRAMS.map((d, i) => (
            <button
              key={d.fen}
              type="button"
              className="choice"
              aria-label={`Diagrama ${i + 1}`}
              onClick={() => setFoundMate(d.isMate)}
            >
              <div style={{ width: 150 }}>
                <Board fen={d.fen} />
              </div>
            </button>
          ))}
          <button type="button" className="btn btn--ghost" onClick={() => setFoundMate(false)}>
            Não sei
          </button>
        </div>
      )}

      {step === 2 && (
        <div className="stack">
          {FREQUENCIES.map((o) => (
            <button
              key={o.value}
              type="button"
              className="choice"
              aria-pressed={frequency === o.value}
              disabled={frequency !== null && !error}
              onClick={() => finish(o.value)}
            >
              {o.label}
            </button>
          ))}
          {error && <LoadError message={error} onRetry={() => frequency && finish(frequency)} />}
        </div>
      )}

      <div className="spacer" />
      <p className="row small muted">
        <InfoIcon size={16} weight="duotone" /> Primeira partida: treino contra a IA, sem rating
      </p>
    </main>
  );
}
