import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter, Route, Routes } from "react-router";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { AuthProvider } from "@/context/AuthContext";
import { arenaSettling, arenaStatus } from "@/lib/arena";
import type { Arena } from "@/services/arena";
import { ArenaPage } from "./ArenaPage";

const at = (minutes: number) => new Date(Date.now() + minutes * 60_000).toISOString();
const row = (user_id: number, name: string, rank: number, points: number) => ({
  user_id,
  name,
  avatar: null,
  rank,
  points,
  games: 1,
});
let arena: Record<string, unknown>;

beforeEach(() => {
  localStorage.setItem("authUser", JSON.stringify({ id: 1, full_name: "Ana" }));
  arena = {
    id: 7,
    name: "Arena de Quarta",
    starts_at: at(-10),
    ends_at: at(50),
    time_control: 300,
    format: "arena",
    rounds: 4,
    round: 0,
    pairing: null,
    active: true,
    requires_premium: false,
    joined: false,
    standings: [row(2, "Beto", 1, 2)],
  };
  vi.stubGlobal(
    "fetch",
    vi.fn(async (_url: string, init?: RequestInit) => {
      if (init?.method === "POST") {
        arena = { ...arena, joined: true, standings: [row(2, "Beto", 1, 2), row(1, "Ana", 2, 0)] };
      }
      return Response.json(arena);
    })
  );
});

const show = () =>
  render(
    <MemoryRouter initialEntries={["/clube/arenas/7"]}>
      <AuthProvider>
        <Routes>
          <Route path="/clube/arenas/:id" element={<ArenaPage />} />
        </Routes>
      </AuthProvider>
    </MemoryRouter>
  );

it("a situação vem do horário", () => {
  const item: Arena = {
    id: 1,
    name: "",
    starts_at: at(0),
    ends_at: at(60),
    time_control: 300,
    format: "arena",
    rounds: 4,
  };
  const start = Date.parse(item.starts_at);
  expect(arenaStatus(item, start - 1)).toBe("upcoming");
  expect(arenaStatus(item, start)).toBe("live");
  expect(arenaStatus(item, Date.parse(item.ends_at))).toBe("over");
});

it("depois do fim, espera as últimas partidas terminarem", () => {
  const item: Arena = {
    id: 1,
    name: "",
    starts_at: at(-10),
    ends_at: at(0),
    time_control: 60,
    format: "arena",
    rounds: 4,
  };
  const end = Date.parse(item.ends_at);
  expect(arenaSettling(item, end - 1)).toBe(false);
  expect(arenaSettling(item, end)).toBe(true);
  // 2 relógios de 60 s e a folga de 30 s.
  expect(arenaSettling(item, end + 149_999)).toBe(true);
  expect(arenaSettling(item, end + 150_000)).toBe(false);
});

it("logo depois do fim, avisa e atualiza a classificação sozinha", async () => {
  vi.useFakeTimers({ shouldAdvanceTime: true });
  try {
    arena = { ...arena, starts_at: at(-10), ends_at: at(0), time_control: 60 };
    show();
    expect(await screen.findByText("Encerrada")).toBeInTheDocument();
    expect(screen.getByText(/últimas partidas ainda estão terminando/)).toBeInTheDocument();
    arena = { ...arena, standings: [row(3, "Caio", 1, 4), row(2, "Beto", 2, 2)] };
    await vi.advanceTimersByTimeAsync(5_000);
    expect(await screen.findByText("Caio")).toBeInTheDocument();
  } finally {
    vi.useRealTimers();
  }
});

it("inscreve e libera a partida na arena aberta", async () => {
  show();
  await userEvent.click(await screen.findByRole("button", { name: "Participar" }));
  const play = await screen.findByRole("link", { name: "Jogar" });
  expect(play.getAttribute("href")).toBe("/jogar/online?arena=7");
  screen.getByText("Ana");
});

it("antes da hora mostra os inscritos, sem jogar", async () => {
  arena = { ...arena, starts_at: at(90), ends_at: at(150), joined: true };
  show();
  await screen.findByText("Você está inscrito");
  screen.getByText("Inscritos");
  expect(screen.queryByRole("link", { name: "Jogar" })).toBeNull();
});

it("no plano grátis oferece o Premium", async () => {
  arena = { ...arena, requires_premium: true };
  show();
  const link = await screen.findByRole("link", { name: /Torneios no Premium/ });
  expect(link.getAttribute("href")).toBe("/assinatura");
});

describe("Suíço", () => {
  const beto = { user_id: 2, name: "Beto", avatar: null };
  const pairing = { opponent: beto, color: "w", deadline: at(2.5), started: false, over: false };

  beforeEach(() => {
    arena = { ...arena, format: "swiss", rounds: 4, round: 2, joined: true, pairing };
  });

  it("mostra o adversário, a cor e o prazo da rodada", async () => {
    show();
    await screen.findByText("Rodada 2 de 4");
    screen.getByText("Você joga de brancas");
    screen.getByText("Entre em 2 min para não perder por ausência.");
    expect(screen.getByRole("link", { name: "Jogar" }).getAttribute("href")).toBe(
      "/jogar/online?arena=7"
    );
  });

  it.each([
    [{ ...pairing, over: true }, /Sua partida acabou/],
    [{ ...pairing, opponent: null, over: true }, /Você folga nesta rodada/],
    [null, /Sua próxima partida/],
  ])("sem partida para jogar, explica por quê", async (current, text) => {
    arena = { ...arena, pairing: current };
    show();
    await screen.findByText(text);
    expect(screen.queryByRole("link", { name: "Jogar" })).toBeNull();
  });

  it("quem ficou de fora pode voltar; quem não se inscreveu, não entra", async () => {
    arena = { ...arena, active: false };
    const { unmount } = show();
    await screen.findByRole("button", { name: "Voltar ao torneio" });
    unmount();
    arena = { ...arena, joined: false };
    show();
    await screen.findByText("As inscrições já encerraram.");
    expect(screen.queryByRole("button", { name: "Participar" })).toBeNull();
  });
});
