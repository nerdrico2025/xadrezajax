import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router";
import { beforeEach, expect, it, vi } from "vitest";
import { AuthProvider } from "@/context/AuthContext";
import { LeaguePage } from "./LeaguePage";

const LEAGUE = {
  division: "prata",
  divisions: [
    { id: "bronze", name: "Bronze", min_rating: 0 },
    { id: "prata", name: "Prata", min_rating: 1400 },
    { id: "ouro", name: "Ouro", min_rating: 1600 },
  ],
  points_to_next: 150,
  rating: 1450,
  change: -15,
  games: 2,
  position: 1,
  ends_at: new Date(Date.now() + 5 * 86_400_000).toISOString(),
  requires_premium: false,
  players: [{ user_id: 1, name: "Ana", avatar: null, rank: 1, rating: 1450, change: -15 }],
};

const show = (changes = {}) => {
  vi.stubGlobal("fetch", async () => Response.json({ ...LEAGUE, ...changes }));
  render(
    <MemoryRouter>
      <AuthProvider>
        <LeaguePage />
      </AuthProvider>
    </MemoryRouter>
  );
};

beforeEach(() => localStorage.setItem("authUser", JSON.stringify({ id: 1, full_name: "Ana" })));

it("mostra a divisão, o que falta e a tabela", async () => {
  show();
  await screen.findByText("Divisão Prata");
  screen.getByText("Faltam 150 pontos para Ouro");
  screen.getByText("−15");
  expect(screen.queryByRole("link", { name: /Premium|Jogar/ })).toBeNull();
});

it("sem partida no mês, chama para jogar", async () => {
  show({ games: 0, position: null, players: [] });
  const link = await screen.findByRole("link", { name: "Jogar para entrar na tabela" });
  expect(link.getAttribute("href")).toBe("/jogar/online");
});

it("no plano grátis oferece o Premium", async () => {
  show({ requires_premium: true, position: null });
  await screen.findByRole("link", { name: /Premium/ });
});
