import { ChatCircleTextIcon } from "@phosphor-icons/react";
import { useCallback, useEffect, useState } from "react";
import { useRemote } from "@/hooks/useRemote";
import { errorText } from "@/services/api";
import { getFeedback, requestFeedback } from "@/services/games";

const POLL_MS = 3000;

const SECTIONS = [
  { key: "resumo", title: "Resumo" },
  { key: "abertura", title: "Abertura" },
  { key: "erro_decisivo", title: "Erro decisivo" },
  { key: "recomendacao", title: "O que treinar" },
] as const;

/** Comentário escrito da partida. Some se o servidor não oferece. */
export function Coach({ gameId }: { gameId: string }) {
  const load = useCallback(() => getFeedback(gameId), [gameId]);
  const { data, reload } = useRemote(load);
  const [asking, setAsking] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const generating = data?.status === "gerando";
  useEffect(() => {
    if (!generating) return;
    const timer = setTimeout(reload, POLL_MS);
    return () => clearTimeout(timer);
  }, [generating, data, reload]);

  if (!data || !["inexistente", "gerando", "pronto", "erro"].includes(data.status)) return null;

  const ask = async () => {
    setAsking(true);
    setError(null);
    try {
      await requestFeedback(gameId);
      reload();
    } catch (e) {
      setError(errorText(e));
    } finally {
      setAsking(false);
    }
  };

  return (
    <section className="card stack">
      <h2>Comentário do treinador</h2>
      {data.status === "pronto" &&
        SECTIONS.map(({ key, title }) => (
          <div key={key}>
            <strong>{title}</strong>
            <p className="muted">{data.sections?.[key]}</p>
          </div>
        ))}
      {generating && (
        <p className="muted" role="status">
          Escrevendo o comentário…
        </p>
      )}
      {(error || data.status === "erro") && (
        <p className="error" role="alert">
          {error ?? "O comentário não saiu."}
        </p>
      )}
      {(data.status === "inexistente" || (data.status === "erro" && data.can_retry)) && (
        <button type="button" className="btn btn--ghost" disabled={asking} onClick={ask}>
          <ChatCircleTextIcon size={20} weight="duotone" />
          {data.status === "erro" ? "Tentar de novo" : "Pedir comentário"}
        </button>
      )}
    </section>
  );
}
