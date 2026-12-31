import { useState } from "react";
import { useNavigate } from "react-router";
import { BrandHero } from "@/components/Brand";
import { PieceBox } from "@/components/PieceArt";
import { useAuth } from "@/context/AuthContext";
import type { OnboardingExperience } from "@/lib/onboarding";
import { pieceImage } from "@/lib/pieces";
import { errorText } from "@/services/api";
import { submitOnboarding } from "@/services/auth";
import "./Onboarding.css";

const SECTIONS = [
  { piece: "n", title: "Jogar", note: "Ao vivo, por correspondência ou contra a IA" },
  { piece: "b", title: "Treinar", note: "Lições, problemas e o estilo das lendas" },
  { piece: "r", title: "Clube", note: "Amigos, liga, equipes e torneios" },
] as const;

const EXPERIENCES: { value: OnboardingExperience; label: string; image: string }[] = [
  { value: "never", label: "Nunca joguei", image: pieceImage("w", "p") },
  { value: "casual", label: "Às vezes", image: pieceImage("w", "n") },
  { value: "frequent", label: "Sempre", image: pieceImage("w", "k") },
];

/** Primeiro contato: apresenta o app e leva ao Início. Não começa partida. */
export function Onboarding() {
  const { user, updateUser } = useAuth();
  const navigate = useNavigate();
  const [experience, setExperience] = useState<OnboardingExperience | null>(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const finish = async () => {
    setBusy(true);
    setError(null);
    try {
      // Sem resposta, começa no nível do meio.
      const result = await submitOnboarding(experience ?? "casual");
      updateUser({ onboarding_completed: true, rating: result.rating });
      navigate("/", { replace: true });
    } catch (e) {
      setError(errorText(e));
      setBusy(false);
    }
  };

  const name = user?.full_name.split(" ")[0];
  return (
    <main className="entry">
      <BrandHero compact title={name ? `Boas-vindas ao clube, ${name}!` : "Boas-vindas ao clube!"} />
      <div className="page">
        <ul className="sections">
          {SECTIONS.map(({ piece, title, note }) => (
            <li key={title} className="row">
              <PieceBox piece={piece} />
              <span className="grow">
                <strong>{title}</strong>
                <span className="muted">{note}</span>
              </span>
            </li>
          ))}
        </ul>

        <section className="stack">
          <div>
            <h2>Você já joga?</h2>
            <p className="small muted">Opcional. Define o seu rating inicial.</p>
          </div>
          <div className="choices">
            {EXPERIENCES.map((o) => (
              <button
                key={o.value}
                type="button"
                className="choice"
                aria-pressed={experience === o.value}
                onClick={() => setExperience(experience === o.value ? null : o.value)}
              >
                <img src={o.image} alt="" width={52} height={52} />
                {o.label}
              </button>
            ))}
          </div>
        </section>

        <div className="spacer" />
        {error && (
          <p className="error" role="alert">
            {error}
          </p>
        )}
        <button type="button" className="btn btn--accent" disabled={busy} onClick={finish}>
          {busy ? "Aguarde…" : experience ? "Conhecer o app" : "Pular e conhecer o app"}
        </button>
      </div>
    </main>
  );
}
