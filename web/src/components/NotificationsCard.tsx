import { BellRingingIcon } from "@phosphor-icons/react";
import { useState } from "react";
import { useRemote } from "@/hooks/useRemote";
import { errorText } from "@/services/api";
import {
  disableNotifications,
  enableNotifications,
  getNotificationState,
} from "@/services/notifications";

const HELP = {
  on: "Ligados neste aparelho",
  off: "Saiba quando for a sua vez, chegar um desafio ou começar a rodada",
  blocked: "Bloqueados. Libere as notificações nos ajustes do navegador",
  install: "No iPhone, toque em Compartilhar e em Adicionar à Tela de Início para receber avisos",
};

/** Liga e desliga os avisos. Com `offer`, some quando não há o que ligar. */
export function NotificationsCard({ offer = false }: { offer?: boolean }) {
  const { data: state, reload } = useRemote(getNotificationState);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  // Confirmação do último toque; mantém o cartão na tela mesmo com `offer`.
  const [done, setDone] = useState<string | null>(null);

  if (!state || state === "unsupported" || (offer && state !== "off" && !done)) return null;

  const toggle = async () => {
    const turningOff = state === "on";
    setBusy(true);
    setError(null);
    setDone(null);
    try {
      if (turningOff) {
        await disableNotifications();
        setDone("Avisos desligados neste aparelho.");
      } else if (await enableNotifications()) {
        setDone("Pronto, avisos ligados. Você vai saber quando for a sua vez ou chegar um desafio.");
      }
    } catch (e) {
      setError(errorText(e));
    }
    setBusy(false);
    reload();
  };

  return (
    <section className="card stack">
      <div className="row">
        <span className="icon-box">
          <BellRingingIcon size={28} weight="duotone" />
        </span>
        <span className="grow">
          <strong>Avisos</strong>
          <span className="small muted">{HELP[state]}</span>
        </span>
        {(state === "on" || state === "off") && (
          <button
            type="button"
            className="btn btn--ghost btn--small"
            disabled={busy}
            onClick={toggle}
          >
            {busy ? "Aguarde…" : state === "on" ? "Desligar" : "Ligar"}
          </button>
        )}
      </div>
      {done && !error && (
        <p className="small" role="status">
          {done}
        </p>
      )}
      {error && (
        <p className="error" role="alert">
          {error}
        </p>
      )}
    </section>
  );
}
