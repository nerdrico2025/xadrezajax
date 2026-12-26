import {
  ArrowLeftIcon,
  BarbellIcon,
  CrownSimpleIcon,
  EnvelopeSimpleIcon,
  TimerIcon,
} from "@phosphor-icons/react";
import { useEffect, useState } from "react";
import { Link, useSearchParams } from "react-router";
import { LoadError } from "@/components/LoadError";
import { useRemote } from "@/hooks/useRemote";
import { ApiError, errorText } from "@/services/api";
import { getSubscription, isPremium, openPortal, startCheckout } from "@/services/subscription";
import type { PaidPlan, SubscriptionState } from "@/services/subscription";
import "./Profile.css";

const PLANS: { id: PaidPlan; name: string; price: string; note: string }[] = [
  { id: "annual", name: "Anual", price: "R$ 359", note: "por ano, R$ 29,92 por mês" },
  { id: "monthly", name: "Mensal", price: "R$ 39,90", note: "por mês" },
];

const BENEFITS = [
  { label: "Partidas com relógio sem limite", Icon: TimerIcon },
  { label: "Treino de problemas sem limite", Icon: BarbellIcon },
  { label: "Correspondência sem limite", Icon: EnvelopeSimpleIcon },
];

// O aviso do Stripe ao servidor pode chegar depois do usuário.
const CONFIRM_EVERY_MS = 3000;
const CONFIRM_TRIES = 10;

const shortDate = (iso: string) => new Date(iso).toLocaleDateString("pt-BR");

export function Subscription() {
  const { data, error, reload } = useRemote(getSubscription);
  const [params] = useSearchParams();
  const [tries, setTries] = useState(0);
  const paidNow = params.get("outcome") === "success";
  const confirming = paidNow && data !== null && !isPremium(data);

  useEffect(() => {
    if (!confirming || tries >= CONFIRM_TRIES) return;
    const timer = setTimeout(() => {
      setTries((n) => n + 1);
      reload();
    }, CONFIRM_EVERY_MS);
    return () => clearTimeout(timer);
  }, [confirming, tries, reload]);

  return (
    <main className="page page--full">
      <div className="page-head">
        <Link className="icon-btn" to="/perfil" aria-label="Voltar">
          <ArrowLeftIcon size={22} />
        </Link>
        <h1>Assinatura</h1>
      </div>
      {error && <LoadError message={error} onRetry={reload} />}
      {confirming ? (
        <p className="card" role="status">
          {tries < CONFIRM_TRIES
            ? "Confirmando a sua assinatura…"
            : "A confirmação está demorando. Volte aqui em alguns minutos."}
        </p>
      ) : (
        data && <Plans subscription={data} />
      )}
    </main>
  );
}

function Plans({ subscription }: { subscription: SubscriptionState }) {
  const [plan, setPlan] = useState<PaidPlan>("annual");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const leaveTo = async (address: () => Promise<string>) => {
    setBusy(true);
    setError(null);
    try {
      window.location.assign(await address());
    } catch (e) {
      setError(
        e instanceof ApiError && e.status === 503
          ? "O pagamento ainda não está disponível."
          : errorText(e)
      );
      setBusy(false);
    }
  };

  const premium = isPremium(subscription);
  const pastDue = subscription.status === "past_due";
  return (
    <>
      <section className="card card--highlight stack">
        <div className="row">
          <span className="icon-box icon-box--accent">
            <CrownSimpleIcon size={28} weight="duotone" />
          </span>
          <div className="grow">
            <h2>Premium</h2>
            <p className="small muted">{statusText(subscription)}</p>
          </div>
        </div>
        <ul className="benefits">
          {BENEFITS.map(({ label, Icon }) => (
            <li key={label}>
              <Icon size={22} weight="duotone" />
              {label}
            </li>
          ))}
        </ul>
      </section>

      {!premium && !pastDue && (
        <div className="choices plans">
          {PLANS.map((option) => (
            <button
              key={option.id}
              type="button"
              className="choice"
              aria-pressed={plan === option.id}
              onClick={() => setPlan(option.id)}
            >
              <span>{option.name}</span>
              <strong>{option.price}</strong>
              <span className="muted">{option.note}</span>
            </button>
          ))}
        </div>
      )}

      {error && (
        <p className="error" role="alert">
          {error}
        </p>
      )}

      {!premium && !pastDue && (
        <>
          <button
            type="button"
            className="btn btn--accent"
            disabled={busy}
            onClick={() => leaveTo(() => startCheckout(plan))}
          >
            Testar 7 dias grátis
          </button>
          <p className="small muted centered">
            A cobrança só começa depois do teste. O pagamento é feito no Stripe.
          </p>
        </>
      )}
      {(premium || pastDue) && subscription.can_manage && (
        <button
          type="button"
          className="btn btn--ghost"
          disabled={busy}
          onClick={() => leaveTo(openPortal)}
        >
          {pastDue ? "Atualizar o pagamento" : "Trocar cartão ou cancelar"}
        </button>
      )}
    </>
  );
}

function statusText({ plan, status, trial_end, current_period_end }: SubscriptionState): string {
  const name = plan === "annual" ? "Plano anual" : "Plano mensal";
  switch (status) {
    case "trialing":
      return trial_end ? `${name} · teste grátis até ${shortDate(trial_end)}` : name;
    case "active":
      return current_period_end ? `${name} · pago até ${shortDate(current_period_end)}` : name;
    case "past_due":
      return "O último pagamento não passou.";
    default:
      return "Você está no plano grátis.";
  }
}
