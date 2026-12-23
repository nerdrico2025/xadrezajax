import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter, Route, Routes } from "react-router";
import { beforeEach, expect, it, vi } from "vitest";
import { AuthProvider } from "@/context/AuthContext";
import { arenaStatus } from "@/lib/arena";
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
  const item = { id: 1, name: "", starts_at: at(0), ends_at: at(60), time_control: 300 };
  const start = Date.parse(item.starts_at);
  expect(arenaStatus(item, start - 1)).toBe("upcoming");
  expect(arenaStatus(item, start)).toBe("live");
  expect(arenaStatus(item, Date.parse(item.ends_at))).toBe("over");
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
  const link = await screen.findByRole("link", { name: /Arenas no Premium/ });
  expect(link.getAttribute("href")).toBe("/assinatura");
});
