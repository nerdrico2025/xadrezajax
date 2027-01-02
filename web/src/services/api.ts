export const API_URL = import.meta.env.VITE_API_URL ?? "http://localhost:8000";
export const NODE_URL = import.meta.env.VITE_NODE_URL ?? "http://localhost:3000";

const FIELD_LABELS: Record<string, string> = {
  full_name: "Nome",
  username: "Nome de usuário",
  email: "E-mail",
  password: "Senha",
  password_confirm: "Confirmação da senha",
  new_password: "Nova senha",
  code: "Código",
  avatar: "Foto",
};

/** Erro com texto pronto para a tela. */
export class ApiError extends Error {
  readonly status: number;
  readonly code: string | null;

  constructor(message: string, status: number, code: string | null = null) {
    super(message);
    this.status = status;
    this.code = code;
  }
}

export const CONNECTION_ERROR =
  "Sem conexão com o servidor. Confira sua internet e tente de novo.";

/** O texto de um erro para mostrar ao usuário; falha de rede vira CONNECTION_ERROR. */
export function errorText(e: unknown): string {
  return e instanceof ApiError ? e.message : CONNECTION_ERROR;
}

function firstMessage(value: unknown): string | null {
  if (typeof value === "string") return value;
  if (Array.isArray(value) && typeof value[0] === "string") return value[0];
  return null;
}

/** Põe o nome do campo na frente, a menos que a mensagem já fale dele. */
function withLabel(field: string, msg: string): string {
  const label = FIELD_LABELS[field] ?? field;
  return msg.toLowerCase().includes(label.toLowerCase()) ? msg : `${label}: ${msg}`;
}

/** Cobre os formatos do DRF: {detail}, {campo: [msgs]} e {non_field_errors: [msgs]}. */
export async function toApiError(res: Response, fallback: string): Promise<ApiError> {
  const body: unknown = await res.json().catch(() => null);
  if (body && typeof body === "object") {
    const record = body as Record<string, unknown>;
    const code = typeof record.code === "string" ? record.code : null;
    const detail = firstMessage(record.detail) ?? firstMessage(record.non_field_errors);
    if (detail) return new ApiError(detail, res.status, code);
    for (const [field, value] of Object.entries(record)) {
      const msg = firstMessage(value);
      if (msg) return new ApiError(withLabel(field, msg), res.status, code);
    }
  }
  return new ApiError(`${fallback} (erro ${res.status})`, res.status);
}

export async function postPublic<T>(path: string, body: unknown, fallback: string): Promise<T> {
  const res = await fetch(`${API_URL}${path}`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });
  if (!res.ok) throw await toApiError(res, fallback);
  return res.json();
}
