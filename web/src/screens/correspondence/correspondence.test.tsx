import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter, Route, Routes } from "react-router";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { AuthProvider } from "@/context/AuthContext";
import { timeLeft } from "@/lib/correspondence";
import { CorrespondenceGame } from "./CorrespondenceGame";
import { CorrespondenceList } from "./CorrespondenceList";

const game = (extra = {}) => ({
  id: 5,
  status: "active",
  time_control_days: 3,
  fen: "",
  moves: [] as string[],
  my_color: "w",
  is_my_turn: true,
  is_challenger: false,
  opponent: { id: 2, username: "beto", full_name: "Beto", avatar: null, rating: 1200 },
  result: "",
  termination: "",
  current_deadline: new Date(Date.now() + 50 * 3_600_000 + 60_000).toISOString(),
  ...extra,
});

let respond: (method: string, url: string, body: unknown) => [number, unknown];
const sent: unknown[][] = [];

beforeEach(() => {
  sent.length = 0;
  localStorage.setItem("accessToken", "t");
  localStorage.setItem("authUser", JSON.stringify({ id: 1, full_name: "Ana" }));
  vi.stubGlobal(
    "fetch",
    vi.fn(async (url: string, init?: RequestInit) => {
      const method = init?.method ?? "GET";
      const body = init?.body ? JSON.parse(init.body as string) : null;
      if (method !== "GET") sent.push([method, new URL(url).pathname, body]);
      const [status, data] = respond(method, url, body);
      return new Response(status === 204 ? null : JSON.stringify(data), { status });
    })
  );
});

const show = (path: string) =>
  render(
    <MemoryRouter initialEntries={[path]}>
      <AuthProvider>
        <Routes>
          <Route path="/lista" element={<CorrespondenceList />} />
          <Route path="/partida/:id" element={<CorrespondenceGame />} />
        </Routes>
      </AuthProvider>
    </MemoryRouter>
  );

const square = (name: string) => screen.getByRole("button", { name: new RegExp(`^${name}`) });
const play = async (from: string, to: string) => {
  await screen.findByText(/Sua vez/);
  await userEvent.click(square(from));
  await userEvent.click(square(to));
};

describe("partida por correspondência", () => {
  it("só envia o lance depois de confirmado", async () => {
    respond = (method) => [
      200,
      method === "POST" ? game({ moves: ["e4"], is_my_turn: false }) : game(),
    ];
    show("/partida/5");
    await play("e2", "e4");
    await userEvent.click(screen.getByRole("button", { name: "Desfazer" }));
    expect(square("e2, peão")).toBeTruthy();
    expect(sent).toEqual([]);

    await play("d2", "d4");
    await userEvent.click(screen.getByRole("button", { name: "Desfazer" }));
    await play("e2", "e4");
    await userEvent.click(screen.getByRole("button", { name: "Enviar lance" }));
    expect(await screen.findByText(/Ainda tem 2 dias e 2 h/)).toBeTruthy();
    expect(sent).toEqual([["POST", "/api/v1/auth/correspondence/5/move/", { move: "e2e4" }]]);
  });

  it("se o servidor recusa, mostra o motivo e devolve a peça", async () => {
    respond = (method) =>
      method === "POST" ? [400, { detail: "Não é sua vez.", code: "x" }] : [200, game()];
    show("/partida/5");
    await play("e2", "e4");
    await userEvent.click(screen.getByRole("button", { name: "Enviar lance" }));
    expect(await screen.findByText("Não é sua vez.")).toBeTruthy();
    expect(square("e2, peão")).toBeTruthy();
  });
});

describe("lista de partidas", () => {
  it("separa por situação e aceita um desafio", async () => {
    const pending = { status: "pending", my_color: null, is_my_turn: null, current_deadline: null };
    respond = (method, url) =>
      url.includes("matchmaking")
        ? [200, { waiting_days: [7] }]
        : method === "POST"
          ? [200, game()]
          : [
              200,
              [
                game({ id: 1, ...pending }),
                game({ id: 2, ...pending, is_challenger: true }),
                game({ id: 3 }),
                game({ id: 4, status: "finished", result: "black", termination: "timeout" }),
              ],
            ];
    show("/lista");
    expect(await screen.findByText("Você tem 2 dias e 2 h")).toBeTruthy();
    expect(screen.getByText("Ainda não respondeu")).toBeTruthy();
    expect(screen.getByText("7 dias por lance")).toBeTruthy();
    expect(screen.getByText("Derrota · No tempo")).toBeTruthy();
    await userEvent.click(screen.getByRole("button", { name: "Aceitar" }));
    expect(sent).toEqual([
      ["POST", "/api/v1/auth/correspondence/1/respond/", { accept: true }],
    ]);
  });
});

it("escreve o prazo que falta", () => {
  const inMinutes = (min: number) => timeLeft(new Date(min * 60_000).toISOString(), 0);
  expect([0, 40, 300, 1440, 4560].map(inMinutes)).toEqual([
    "menos de 1 min",
    "40 min",
    "5 h",
    "1 dia",
    "3 dias e 4 h",
  ]);
});
