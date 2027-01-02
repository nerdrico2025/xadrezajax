import { getAccessToken, authDelete, authGet, authPost } from "./session";

const URL = "/api/v1/auth/web-push/";

/** `install`: no iPhone, os avisos só existem com o app na Tela de Início. */
export type NotificationState = "on" | "off" | "blocked" | "install" | "unsupported";

const isIos = () =>
  /iPhone|iPad|iPod/.test(navigator.userAgent) ||
  // O iPad se apresenta como Mac.
  (navigator.userAgent.includes("Macintosh") && navigator.maxTouchPoints > 1);

const isSupported = () =>
  "serviceWorker" in navigator && "PushManager" in window && "Notification" in window;

async function currentSubscription(): Promise<PushSubscription | null> {
  const registration = await navigator.serviceWorker.getRegistration();
  return (await registration?.pushManager.getSubscription()) ?? null;
}

const save = (subscription: PushSubscription) =>
  authPost<void>(URL, subscription.toJSON(), "Falha ao ligar os avisos");

export async function getNotificationState(): Promise<NotificationState> {
  if (!isSupported()) return isIos() ? "install" : "unsupported";
  if (Notification.permission === "denied") return "blocked";
  return (await currentSubscription()) ? "on" : "off";
}

/**
 * Chamar no toque do jogador: o navegador só pergunta a permissão assim.
 * Devolve false quando o jogador não deu a permissão.
 */
export async function enableNotifications(): Promise<boolean> {
  if ((await Notification.requestPermission()) !== "granted") return false;
  await navigator.serviceWorker.register("/sw.js");
  const { pushManager } = await navigator.serviceWorker.ready;
  const { public_key } = await authGet<{ public_key: string }>(URL, "Falha ao ligar os avisos");
  // Uma inscrição feita com outra chave impede a nova.
  await (await pushManager.getSubscription())?.unsubscribe();
  const subscription = await pushManager.subscribe({
    userVisibleOnly: true,
    applicationServerKey: public_key,
  });
  try {
    await save(subscription);
  } catch (e) {
    await subscription.unsubscribe();
    throw e;
  }
  return true;
}

export async function disableNotifications(): Promise<void> {
  const subscription = await currentSubscription();
  if (!subscription) return;
  const { endpoint } = subscription;
  await subscription.unsubscribe();
  if (getAccessToken()) await authDelete(URL, "Falha ao desligar os avisos", { endpoint });
}

/** Ao abrir o app: se a chave do servidor mudou, refaz a inscrição. */
export async function refreshNotifications(): Promise<void> {
  if ((await getNotificationState()) !== "on") return;
  const subscription = (await currentSubscription())!;
  const { public_key } = await authGet<{ public_key: string }>(URL, "Falha ao ligar os avisos");
  const key = new Uint8Array(subscription.options.applicationServerKey ?? new ArrayBuffer(0));
  const current = btoa(String.fromCharCode(...key))
    .replace(/\+/g, "-")
    .replace(/\//g, "_")
    .replace(/=+$/, "");
  if (current === public_key) await save(subscription);
  else await enableNotifications();
}
