import { ArrowLeftIcon } from "@phosphor-icons/react";
import { useState } from "react";
import { Link, useNavigate } from "react-router";
import { LoadError } from "@/components/LoadError";
import { useRemote } from "@/hooks/useRemote";
import { errorText } from "@/services/api";
import { getXp, saveGoal } from "@/services/xp";

/** As metas que o servidor aceita. */
const GOALS = [
  { xp: 20, name: "Leve", example: "1 vitória ou o Problema do dia" },
  { xp: 50, name: "Regular", example: "2 vitórias e o Problema do dia" },
  { xp: 100, name: "Sério", example: "O Problema do dia e 4 vitórias" },
  { xp: 150, name: "Intenso", example: "Para quem treina todo dia" },
];

export function Goal() {
  const navigate = useNavigate();
  const { data, error, reload } = useRemote(getXp);
  const [busy, setBusy] = useState(false);
  const [saveError, setSaveError] = useState<string | null>(null);

  const choose = async (goal: number) => {
    setBusy(true);
    setSaveError(null);
    try {
      await saveGoal(goal);
      navigate("/", { replace: true });
    } catch (e) {
      setSaveError(errorText(e));
      setBusy(false);
    }
  };

  return (
    <main className="page page--full">
      <div className="page-head">
        <Link className="icon-btn" to="/" aria-label="Voltar">
          <ArrowLeftIcon size={22} />
        </Link>
        <h1>Meta do dia</h1>
      </div>
      {error && <LoadError message={error} onRetry={reload} />}
      {saveError && (
        <p className="error" role="alert">
          {saveError}
        </p>
      )}
      {data &&
        GOALS.map(({ xp, name, example }) => (
          <button
            key={xp}
            type="button"
            className="choice choice--row"
            aria-pressed={data.goal === xp}
            disabled={busy}
            onClick={() => choose(xp)}
          >
            <span className="grow">
              <strong>{name}</strong>
              <span className="small muted">{example}</span>
            </span>
            <span className="chip">{xp} XP</span>
          </button>
        ))}
      <p className="small muted">
        Cada dia com a meta cumprida aumenta a sua Constância. Você pode folgar um dia por semana
        sem perder a contagem. No Premium, dois.
      </p>
    </main>
  );
}
