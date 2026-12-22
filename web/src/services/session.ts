import { getItem, removeItem, setItem } from "@/lib/storage";
import { API_URL, ApiError, toApiError } from "./api";

// O access token do SimpleJWT vive 30 min e o refresh é ROTACIONADO: cada
// renovação põe o anterior na blacklist. Duas renovações com o mesmo refresh
// derrubariam a sessão, então só uma roda por vez, inclusive entre abas.

export const ACCESS_KEY = "accessToken";
const REFRESH_KEY = "refreshToken";

export class SessionExpiredError extends ApiError {
  constructor() {
    super("Sua sessão expirou. Entre novamente.", 401, "session_expired");
  }
}

let onExpired: () => void = () => {};
let refreshing: Promise<string> | null = null;

export function setSessionExpiredListener(listener: () => void): void {
  onExpired = listener;
}

export function getAccessToken(): string | null {
  return getItem(ACCESS_KEY);
}

export function storeTokens(access: string, refresh?: string): void {
  if (refresh) setItem(REFRESH_KEY, refresh);
  setItem(ACCESS_KEY, access);
}

export function clearTokens(): void {
  removeItem(ACCESS_KEY);
  removeItem(REFRESH_KEY);
}

function expire(): never {
  clearTokens();
  onExpired();
  throw new SessionExpiredError();
}

async function renew(rejected: string | null): Promise<string> {
  // Outra aba pode ter renovado enquanto esta esperava o lock.
  const current = getAccessToken();
  if (current && current !== rejected) return current;

  const refresh = getItem(REFRESH_KEY);
  if (!refresh) return expire();

  const res = await fetch(`${API_URL}/api/v1/auth/token/refresh/`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ refresh }),
  });
  if (res.status === 400 || res.status === 401) return expire();
  // 5xx ou limite de requisições não dizem nada sobre a sessão: não desloga.
  if (!res.ok) throw await toApiError(res, "Falha ao renovar a sessão");

  const data: { access: string; refresh?: string } = await res.json();
  storeTokens(data.access, data.refresh);
  return data.access;
}

function refreshAccessToken(rejected: string | null): Promise<string> {
  refreshing ??= (
    navigator.locks
      ? navigator.locks.request("ajax-token-refresh", () => renew(rejected))
      : renew(rejected)
  ).finally(() => {
    refreshing = null;
  });
  return refreshing;
}

/** Troca um token recusado fora do HTTP (conexão em tempo real). */
export const renewSession = () => refreshAccessToken(getAccessToken());

async function isTokenRejected(res: Response): Promise<boolean> {
  if (res.status !== 401) return false;
  const body = await res
    .clone()
    .json()
    .catch(() => null);
  return body?.code === "token_not_valid";
}

/** fetch autenticado, com renovação transparente e uma única repetição. */
export async function authFetch(url: string, init: RequestInit = {}): Promise<Response> {
  const send = (access: string | null) =>
    fetch(url, {
      ...init,
      headers: { ...init.headers, Authorization: `Bearer ${access}` },
    });

  const access = getAccessToken();
  const res = await send(access);
  if (!(await isTokenRejected(res))) return res;
  return send(await refreshAccessToken(access));
}

export async function authGet<T>(path: string, fallback: string): Promise<T> {
  const res = await authFetch(`${API_URL}${path}`);
  if (!res.ok) throw await toApiError(res, fallback);
  return res.json();
}

async function authSend<T>(
  method: string,
  path: string,
  body: unknown,
  fallback: string
): Promise<T> {
  // Num formulário com arquivo, quem define o Content-Type é o navegador.
  const res = await authFetch(
    `${API_URL}${path}`,
    body instanceof FormData
      ? { method, body }
      : { method, headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) }
  );
  if (!res.ok) throw await toApiError(res, fallback);
  return res.status === 204 ? (undefined as T) : res.json();
}

export const authPost = <T>(path: string, body: unknown, fallback: string) =>
  authSend<T>("POST", path, body, fallback);

export const authPatch = <T>(path: string, body: unknown, fallback: string) =>
  authSend<T>("PATCH", path, body, fallback);

export const authDelete = (path: string, fallback: string, body: unknown = {}) =>
  authSend<void>("DELETE", path, body, fallback);
