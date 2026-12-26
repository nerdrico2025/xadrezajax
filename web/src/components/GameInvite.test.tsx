import { act, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter, Route, Routes } from "react-router";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { AuthProvider } from "@/context/AuthContext";
import { OnlineGameProvider } from "@/context/OnlineGameContext";
import { Friends } from "@/screens/Friends";
import { GameInvite } from "./GameInvite";

const fake = vi.hoisted(() => {
  const listeners = new Map<string, (data?: unknown) => void>();
  const socket = {
    connected: true,
    active: true,
    on: (event: string, fn: (data?: unknown) => void) => listeners.set(event, fn),
    emit: vi.fn(),
    disconnect: vi.fn(),
  };
  return { listeners, socket };
});
vi.mock("socket.io-client", () => ({ io: () => fake.socket }));

const receive = (event: string, data?: unknown) =>
  act(async () => fake.listeners.get(event)!(data));
const click = async (name: string | RegExp) =>
  userEvent.click(await screen.findByRole("button", { name }));

const INVITATION = {
  from_id: 2,
  from_name: "Nome falso",
  room_code: "ABC",
  time_control: 300,
  your_color: "b",
};

beforeEach(async () => {
  localStorage.setItem("accessToken", "t");
  localStorage.setItem("authUser", JSON.stringify({ id: 1, full_name: "Ana", username: "ana" }));
  fake.socket.emit.mockClear();
  vi.stubGlobal(
    "fetch",
    vi.fn(async (url: string) => {
      if (url.endsWith("/friends/requests/")) return Response.json([]);
      if (url.endsWith("/friends/")) {
        return Response.json([
          { id: 2, friendship_id: 9, full_name: "Beto", username: "beto", is_online: true },
        ]);
      }
      return new Response("{}", { status: 500 });
    })
  );
  render(
    <MemoryRouter>
      <AuthProvider>
        <OnlineGameProvider>
          <Routes>
            <Route path="/" element={<Friends />} />
            <Route path="/jogar/online" element={<p>Tabuleiro</p>} />
          </Routes>
          <GameInvite />
        </OnlineGameProvider>
      </AuthProvider>
    </MemoryRouter>
  );
  await receive("connect");
  await receive("no_active_game");
});

describe("convite enviado", () => {
  beforeEach(async () => {
    await click(/Beto/);
    await click("3 min");
    await click("Pretas");
    await click("Desafiar agora");
  });

  it("leva tempo e cor, e avisa quando o amigo recusa", async () => {
    expect(fake.socket.emit).toHaveBeenLastCalledWith(
      "invite_friend",
      expect.objectContaining({
        to_user_id: 2,
        meta: expect.objectContaining({ time_control: 180, color: "b", full_name: "Ana" }),
      })
    );
    await receive("room_created", { code: "ABC" });
    await receive("room_closed", { code: "ABC", reason: "declined" });
    screen.getByText("Beto não pode jogar agora.");
  });

  it("cancelado antes de a sala existir, desfaz a sala", async () => {
    await click("Cancelar convite");
    await receive("room_created", { code: "ABC" });
    expect(fake.socket.emit).toHaveBeenLastCalledWith("close_room", { code: "ABC" });
  });
});

describe("convite recebido", () => {
  it("mostra o amigo, e o aceite abre o tabuleiro", async () => {
    await receive("friend_invitation", INVITATION);
    await screen.findByText("Beto chamou você para jogar");
    await click("Jogar");
    expect(fake.socket.emit).toHaveBeenLastCalledWith(
      "join_room",
      expect.objectContaining({ code: "ABC" })
    );
    await receive("game_start", {
      game_id: "G1",
      white: { id: 2 },
      black: { id: 1 },
      time_control: 300,
      white_time_ms: 300_000,
      black_time_ms: 300_000,
      moves: [],
    });
    screen.getByText("Tabuleiro");
    expect(screen.queryByText("Beto chamou você para jogar")).toBeNull();
  });

  it("recusa sozinho o convite de quem não é amigo", async () => {
    await receive("friend_invitation", { ...INVITATION, from_id: 7 });
    await vi.waitFor(() =>
      expect(fake.socket.emit).toHaveBeenLastCalledWith("close_room", expect.objectContaining({ code: "ABC" }))
    );
    expect(screen.queryByRole("dialog")).toBeNull();
  });
});
