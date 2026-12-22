import { authGet, authPost } from "./session";

export type PaidPlan = "monthly" | "annual";

export interface SubscriptionState {
  plan: PaidPlan | "free";
  /** null para quem nunca assinou. */
  status: "trialing" | "active" | "past_due" | "canceled" | null;
  current_period_end: string | null;
  trial_end: string | null;
  /** Há uma assinatura no Stripe para trocar cartão ou cancelar. */
  can_manage: boolean;
}

export const isPremium = ({ status }: SubscriptionState): boolean =>
  status === "active" || status === "trialing";

export const getSubscription = () =>
  authGet<SubscriptionState>("/api/v1/payments/subscription/", "Falha ao carregar a assinatura");

/** Endereço da página de pagamento do Stripe. */
export const startCheckout = async (plan: PaidPlan): Promise<string> =>
  (
    await authPost<{ checkout_url: string }>(
      "/api/v1/payments/stripe/checkout/",
      { plan, client: "web" },
      "Falha ao abrir o pagamento"
    )
  ).checkout_url;

/** Endereço do portal do Stripe: cartão, faturas e cancelamento. */
export const openPortal = async (): Promise<string> =>
  (
    await authPost<{ portal_url: string }>(
      "/api/v1/payments/stripe/portal/",
      {},
      "Falha ao abrir a assinatura"
    )
  ).portal_url;
