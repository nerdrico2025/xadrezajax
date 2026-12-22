import { act, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter } from "react-router";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { AuthProvider } from "@/context/AuthContext";
import { OnlineGameProvider } from "@/context/OnlineGameContext";
import { Online } from "./Online";

const fake = vi.hoisted(() => {
  const listeners = new Map<string, (data?: unknown) => void>();
  const socket = {
    connected: false,
    active: true,
    on: (event: string, fn: (data?: unknown) => void) => listeners.set(event, fn),
    emit: vi.fn(),
    connect: vi.fn(),
    disconnect: vi.fn(),
  };
  return { listeners, socket };
});
vi.mock("socket.io-client", () => ({ io: () => fake.socket }));

const receive = (event: string, data?: unknown) =>
  act(async () => fake.listeners.get(event)!(data));

const goOnline = async () => {
  fake.socket.connected = true;
  await receive("connect");
};

const GAME = {
  game_id: "G1",
  white: { id: "1", full_name: "Ana" },
  black: { id: "2", full_name: "Beto", rating: 1300 },
  time_control: 600,
  white_time_ms: 600_000,
  black_time_ms: 600_000,
  moves: [] as string[],
};

const square = (name: string) => screen.getByRole("button", { name: new RegExp(`^${name}`) });
const play = async (from: string, to: string) => {
  await userEvent.click(square(from));
  await userEvent.click(square(to));
};

beforeEach(async () => {
  localStorage.clear();
  localStorage.setItem("accessToken", "t");
  localStorage.setItem("authUser", JSON.stringify({ id: 1, full_name: "Ana" }));
  fake.socket.connected = false;
  fake.socket.active = true;
  fake.socket.emit.mockClear();
  vi.stubGlobal("fetch", vi.fn(async () => new Response("{}", { status: 500 })));
  render(
    <MemoryRouter>
      <AuthProvider>
        <OnlineGameProvider>
          <Online />
        </OnlineGameProvider>
      </AuthProvider>
    </MemoryRouter>
  );
});

describe("busca de adversário", () => {
  beforeEach(async () => {
    await goOnline();
    await receive("no_active_game");
    await userEvent.click(screen.getByRole("button", { name: "Procurar adversário" }));
  });

  it("volta para a fila se a conexão cair durante a busca", async () => {
    expect(fake.socket.emit).toHaveBeenCalledTimes(1);
    await receive("disconnect");
    expect(screen.getByText(/Tentando de novo/)).toBeTruthy();
    await goOnline();
    await receive("no_active_game");
    expect(fake.socket.emit).toHaveBeenCalledTimes(2);
    expect(fake.socket.emit).toHaveBeenLastCalledWith(
      "join_queue",
      expect.objectContaining({ time_control: 600, full_name: "Ana" })
    );
  });

  it("sugere a IA quando ninguém aparece", async () => {
    await receive("queue_expired", { message: "x" });
    expect(screen.getByText("Ninguém apareceu agora")).toBeTruthy();
  });

  it("explica o limite diário", async () => {
    await receive("error", { message: "x", code: "daily_limit_reached" });
    expect(screen.getByText("Limite de hoje atingido")).toBeTruthy();
  });
});

describe("partida", () => {
  beforeEach(async () => {
    await goOnline();
    await receive("game_start", GAME);
  });

  it("mostra o lance na hora e devolve a peça se o servidor recusar", async () => {
    await play("e2", "e4");
    expect(fake.socket.emit).toHaveBeenCalledWith("make_move", {
      game_id: "G1",
      from: "e2",
      to: "e4",
    });
    expect(square("e4, peão")).toBeTruthy();
    await receive("move_error", { message: "Movimento inválido" });
    expect(square("e2, peão")).toBeTruthy();
    expect(screen.getByText("Movimento inválido")).toBeTruthy();
  });

  it("sem conexão, não envia o lance", async () => {
    fake.socket.connected = false;
    await play("e2", "e4");
    expect(fake.socket.emit).not.toHaveBeenCalled();
    expect(square("e2, peão")).toBeTruthy();
  });

  it("ao reconectar, retoma os lances que perdeu", async () => {
    await receive("disconnect");
    expect(screen.getByText(/Reconectando/)).toBeTruthy();
    await goOnline();
    await receive("game_rejoined", { ...GAME, moves: ["e4", "e5"] });
    expect(square("e5, peão")).toBeTruthy();
    expect(screen.queryByText(/Reconectando/)).toBeNull();
  });

  it("avisa se a partida acabou durante a queda", async () => {
    await receive("disconnect");
    await goOnline();
    await receive("no_active_game");
    expect(screen.getByText("A partida terminou")).toBeTruthy();
  });

  it("mostra o resultado e completa com o rating", async () => {
    await receive("game_over", { game_id: "G1", winner_id: "1", reason: "resign" });
    expect(screen.getByText("Vitória!")).toBeTruthy();
    await receive("game_rated", {
      game_id: "G1",
      players: { 1: { rating: 1218, delta: 18, provisional: true } },
    });
    expect(screen.getByText("+18")).toBeTruthy();
    expect(localStorage.getItem("onlineGame")).toBeNull();
  });
});
