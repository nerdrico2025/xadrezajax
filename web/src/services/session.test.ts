import { beforeEach, describe, expect, it, vi } from "vitest";
import {
  SessionExpiredError,
  authFetch,
  getAccessToken,
  setSessionExpiredListener,
  storeTokens,
} from "./session";

const json = (body: unknown, status = 200) => new Response(JSON.stringify(body), { status });

/** Servidor que só aceita o token "new" e renova uma vez por refresh. */
function stubServer(refreshResponse: () => Response) {
  const fetchMock = vi.fn(async (url: string, init: RequestInit) => {
    if (url.endsWith("/token/refresh/")) return refreshResponse();
    const auth = (init.headers as Record<string, string>).Authorization;
    return auth === "Bearer new" ? json({ ok: true }) : json({ code: "token_not_valid" }, 401);
  });
  vi.stubGlobal("fetch", fetchMock);
  return {
    refreshes: () => fetchMock.mock.calls.filter(([url]) => url.endsWith("/token/refresh/")).length,
  };
}

describe("authFetch", () => {
  const onExpired = vi.fn();

  beforeEach(() => {
    onExpired.mockReset();
    setSessionExpiredListener(onExpired);
    storeTokens("old", "refresh-1");
  });

  it("renova uma vez só para pedidos simultâneos e guarda o refresh novo", async () => {
    const server = stubServer(() => json({ access: "new", refresh: "refresh-2" }));
    const responses = await Promise.all([authFetch("/a"), authFetch("/b")]);
    expect(responses.map((r) => r.status)).toEqual([200, 200]);
    expect(server.refreshes()).toBe(1);
    expect(localStorage.getItem("refreshToken")).toBe("refresh-2");
  });

  it("aproveita o token que outra aba já renovou", async () => {
    const server = stubServer(() => json({}, 401));
    const pending = authFetch("/a");
    storeTokens("new", "refresh-2");
    expect((await pending).status).toBe(200);
    expect(server.refreshes()).toBe(0);
  });

  it("encerra a sessão quando o refresh é recusado", async () => {
    stubServer(() => json({ code: "token_not_valid" }, 401));
    await expect(authFetch("/a")).rejects.toThrow(SessionExpiredError);
    expect(onExpired).toHaveBeenCalledOnce();
    expect(getAccessToken()).toBeNull();
  });

  it("mantém a sessão quando o servidor falha ao renovar", async () => {
    stubServer(() => json({}, 503));
    await expect(authFetch("/a")).rejects.toThrow();
    expect(onExpired).not.toHaveBeenCalled();
    expect(getAccessToken()).toBe("old");
  });
});
