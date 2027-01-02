import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, beforeEach, expect, it, vi } from "vitest";
import { NotificationsCard } from "./NotificationsCard";

let subscription: object | null;
let permission: NotificationPermission;
const sent: [string, unknown][] = [];

beforeEach(() => {
  subscription = null;
  permission = "default";
  sent.length = 0;
  localStorage.setItem("accessToken", "t");
  const made = {
    endpoint: "https://push/1",
    toJSON: () => ({ endpoint: "https://push/1", keys: { p256dh: "p", auth: "a" } }),
    unsubscribe: async () => (subscription = null),
  };
  const registration = {
    pushManager: {
      getSubscription: async () => subscription,
      subscribe: async () => (subscription = made),
    },
  };
  vi.stubGlobal("PushManager", class {});
  vi.stubGlobal("Notification", {
    get permission() {
      return permission;
    },
    requestPermission: async () => permission,
  });
  Object.defineProperty(navigator, "serviceWorker", {
    configurable: true,
    value: {
      getRegistration: async () => registration,
      register: async () => registration,
      ready: Promise.resolve(registration),
    },
  });
  vi.stubGlobal(
    "fetch",
    vi.fn(async (_url: string, init?: RequestInit) => {
      if (!init?.method) return Response.json({ public_key: "k" });
      sent.push([init.method, JSON.parse(init.body as string)]);
      return new Response(null, { status: 204 });
    })
  );
});

afterEach(() => {
  Reflect.deleteProperty(navigator, "serviceWorker");
  vi.unstubAllGlobals();
});

it("liga, registra o aparelho e desliga", async () => {
  permission = "granted";
  render(<NotificationsCard />);
  await userEvent.click(await screen.findByRole("button", { name: "Ligar" }));
  await userEvent.click(await screen.findByRole("button", { name: "Desligar" }));
  await screen.findByRole("button", { name: "Ligar" });
  expect(sent).toEqual([
    ["POST", { endpoint: "https://push/1", keys: { p256dh: "p", auth: "a" } }],
    ["DELETE", { endpoint: "https://push/1" }],
  ]);
});

it("confirma na tela quando liga", async () => {
  permission = "granted";
  render(<NotificationsCard offer />);
  await userEvent.click(await screen.findByRole("button", { name: "Ligar" }));
  expect((await screen.findByRole("status")).textContent).toMatch(/avisos ligados/);
});

it("permissão negada explica como liberar", async () => {
  render(<NotificationsCard />);
  const button = await screen.findByRole("button", { name: "Ligar" });
  permission = "denied";
  await userEvent.click(button);
  await screen.findByText(/Bloqueados/);
  expect(screen.queryByRole("button")).toBeNull();
  expect(sent).toEqual([]);
});

it("no iPhone fora da Tela de Início, ensina a instalar", async () => {
  Reflect.deleteProperty(navigator, "serviceWorker");
  vi.spyOn(navigator, "userAgent", "get").mockReturnValue("Mozilla/5.0 (iPhone)");
  render(<NotificationsCard />);
  await screen.findByText(/Adicionar à Tela de Início/);
});
