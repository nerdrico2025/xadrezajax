import { ArrowLeftIcon, CheckCircleIcon, LockSimpleIcon } from "@phosphor-icons/react";
import { useState } from "react";
import { Link, useLocation, useNavigate, useSearchParams } from "react-router";
import { LoadError } from "@/components/LoadError";
import { Sheet } from "@/components/Sheet";
import { useRemote } from "@/hooks/useRemote";
import { AI_LEVELS, TIME_OPTIONS, currentCampaignLevel } from "@/lib/aiLevels";
import type { ColorChoice, Difficulty, PlayerColor } from "@/lib/aiLevels";
import { reachedDailyLimit } from "@/lib/dailyLimit";
import { legendById } from "@/lib/legends";
import { levelImage, pieceImage } from "@/lib/pieces";
import { createGame, loadGame, saveGame } from "@/lib/savedGame";
import { legendPath } from "@/lib/trail";
import { getJson, setJson } from "@/lib/storage";
import { getCampaignProgress } from "@/services/player";
import "./AiSetup.css";

const PREFS_KEY = "aiSetup";

interface Prefs {
  color: ColorChoice;
  seconds: number | null;
}

const COLORS: { id: ColorChoice; label: string }[] = [
  { id: "w", label: "Brancas" },
  { id: "random", label: "Aleatória" },
  { id: "b", label: "Pretas" },
];

const drawColor = (choice: ColorChoice): PlayerColor =>
  choice === "random" ? (Math.random() < 0.5 ? "w" : "b") : choice;

export function AiSetup() {
  const navigate = useNavigate();
  const state = useLocation().state as { level?: Difficulty; limitReached?: boolean } | null;
  const legend = legendById(useSearchParams()[0].get("lenda"));
  const campaign = useRemote(getCampaignProgress);
  const [picked, setPicked] = useState<Difficulty | null>(state?.level ?? null);
  const [prefs, setPrefs] = useState<Prefs>(
    () => getJson<Prefs>(PREFS_KEY) ?? { color: "w", seconds: 600 }
  );
  const [starting, setStarting] = useState(false);
  const [limitReached, setLimitReached] = useState(state?.limitReached ?? false);
  const [replacing, setReplacing] = useState(false);

  const progress = campaign.data;
  const current = progress && currentCampaignLevel(progress);
  const level = picked ?? current;

  const start = async () => {
    if (!level) return;
    setReplacing(false);
    setStarting(true);
    setJson(PREFS_KEY, prefs);
    if (await reachedDailyLimit(prefs.seconds)) {
      setStarting(false);
      setLimitReached(true);
      return;
    }
    saveGame(
      createGame(level, drawColor(prefs.color), prefs.seconds, { legend: legend?.id })
    );
    navigate("/jogar/ia/partida");
  };

  return (
    <main className="page page--full">
      <div className="page-head">
        <Link className="icon-btn" to={legend ? legendPath(legend.id) : "/jogar"} aria-label="Voltar">
          <ArrowLeftIcon size={22} />
        </Link>
        <h1>{legend ? legend.name : "Contra a IA"}</h1>
      </div>

      {campaign.error && <LoadError message={campaign.error} onRetry={campaign.reload} />}
      {legend && (
        <div className="row">
          <img className="avatar" src={legend.image} alt="" width={84} height={84} />
          <p className="muted grow">{legend.style}. Escolha a força do bot.</p>
        </div>
      )}
      {legend && progress && (
        <section className="choices" aria-label="Força">
          {AI_LEVELS.map(({ id, label, strength }) => (
            <button
              key={id}
              type="button"
              className="choice"
              aria-pressed={level === id}
              onClick={() => setPicked(id)}
            >
              {label}
              <span className="small muted">{strength}</span>
            </button>
          ))}
        </section>
      )}
      {!legend && progress && (
        <section className="stack" aria-label="Nível">
          {AI_LEVELS.map(({ id, label, strength }) => {
            const row = progress.find((p) => p.nivel === id);
            const unlocked = row?.desbloqueado ?? false;
            return (
              <button
                key={id}
                type="button"
                className="choice level"
                aria-pressed={level === id}
                disabled={!unlocked}
                onClick={() => setPicked(id)}
              >
                <img className="piece-tile" src={levelImage(id)} alt="" width={52} height={52} />
                <span className="grow">
                  <strong>{label}</strong>
                  <span className="small muted">Força aproximada {strength}</span>
                </span>
                {!unlocked && <LockSimpleIcon size={22} weight="duotone" aria-label="Bloqueado" />}
                {row?.selo_concedido && (
                  <CheckCircleIcon
                    className="level-done"
                    size={24}
                    weight="fill"
                    aria-label="Dominado"
                  />
                )}
                {unlocked && row && !row.selo_concedido && (
                  <span className="chip">
                    {row.vitorias} de {row.vitorias_para_desbloquear}
                  </span>
                )}
              </button>
            );
          })}
        </section>
      )}

      <section className="stack">
        <h2>Suas peças</h2>
        <div className="choices">
          {COLORS.map(({ id, label }) => (
            <button
              key={id}
              type="button"
              className="choice"
              aria-pressed={prefs.color === id}
              onClick={() => setPrefs({ ...prefs, color: id })}
            >
              <span className="color-pieces">
                {id !== "b" && <img src={pieceImage("w", "k")} alt="" width={40} height={40} />}
                {id !== "w" && <img src={pieceImage("b", "k")} alt="" width={40} height={40} />}
              </span>
              {label}
            </button>
          ))}
        </div>
      </section>

      <section className="stack">
        <h2>Tempo</h2>
        <div className="choices">
          {TIME_OPTIONS.map(({ label, seconds }) => (
            <button
              key={label}
              type="button"
              className="choice"
              aria-pressed={prefs.seconds === seconds}
              onClick={() => setPrefs({ ...prefs, seconds })}
            >
              {label}
            </button>
          ))}
        </div>
      </section>

      <button
        type="button"
        className="btn btn--accent setup-start"
        disabled={!level || starting}
        onClick={() => (loadGame() ? setReplacing(true) : start())}
      >
        {starting ? "Aguarde…" : "Jogar"}
      </button>

      {replacing && (
        <Sheet
          title="Começar outra partida?"
          confirmLabel="Começar outra"
          onConfirm={start}
          cancelLabel="Continuar a atual"
          onCancel={() => navigate("/jogar/ia/partida")}
        >
          Você tem uma partida em andamento. Ela será descartada.
        </Sheet>
      )}
      {limitReached && (
        <Sheet
          title="Limite de hoje atingido"
          confirmLabel="Mudar para sem tempo"
          onConfirm={() => {
            setPrefs({ ...prefs, seconds: null });
            setLimitReached(false);
          }}
          onCancel={() => setLimitReached(false)}
        >
          Você já usou as partidas com relógio do plano grátis de hoje. Partidas sem tempo
          continuam liberadas. <Link to="/assinatura">Conhecer o Premium</Link>
        </Sheet>
      )}
    </main>
  );
}
