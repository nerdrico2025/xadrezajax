import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter, Route, Routes } from "react-router";
import { beforeEach, expect, it, vi } from "vitest";
import { AuthProvider } from "@/context/AuthContext";
import { TeamPage } from "./TeamPage";
import { Teams } from "./Teams";

let mine: number | null;
const calls: string[] = [];

beforeEach(() => {
  calls.length = 0;
  localStorage.setItem("authUser", JSON.stringify({ id: 1, full_name: "Ana" }));
  vi.stubGlobal(
    "fetch",
    vi.fn(async (url: string, init?: RequestInit) => {
      if (init?.method === "POST") mine = 2;
      if (init?.method === "DELETE") mine = null;
      if (init?.method) calls.push(init.method);
      if (url.endsWith("/teams/")) {
        const team = { rank: 1, points: 0, members: 0, rating: null };
        return Response.json({
          mine,
          ends_at: new Date().toISOString(),
          teams: [
            { ...team, id: 1, name: "Cavalos", piece: "n" },
            { ...team, id: 2, name: "Torres", piece: "r", members: 1, rating: 1300 },
          ],
        });
      }
      const me = { user_id: 1, name: "Ana", avatar: null, points: 20, rating: 1300 };
      return Response.json({
        id: 2,
        name: "Torres",
        piece: "r",
        joined: mine === 2,
        has_other_team: mine === 1,
        members: mine === 2 ? [me] : [],
      });
    })
  );
});

const show = (path: string) =>
  render(
    <MemoryRouter initialEntries={[path]}>
      <AuthProvider>
        <Routes>
          <Route path="/clube/equipes" element={<Teams />} />
          <Route path="/clube/equipes/:id" element={<TeamPage />} />
        </Routes>
      </AuthProvider>
    </MemoryRouter>
  );
const click = async (name: string) =>
  userEvent.click(await screen.findByRole("button", { name }));

it("marca a equipe do jogador no placar", async () => {
  mine = 2;
  show("/clube/equipes");
  const link = await screen.findByRole("link", { name: /Torres/ });
  expect(link.textContent).toContain("Sua equipe");
  expect(link.textContent).toContain("1 membro · rating médio 1300");
});

it("sem equipe, entra direto e pode sair depois de confirmar", async () => {
  mine = null;
  show("/clube/equipes/2");
  await click("Entrar na equipe");
  await screen.findByText("20 XP");
  await click("Sair da equipe");
  expect(calls).toEqual(["POST"]);
  await click("Sair");
  await screen.findByRole("button", { name: "Entrar na equipe" });
  expect(calls).toEqual(["POST", "DELETE"]);
});

it("trocar de equipe pede confirmação", async () => {
  mine = 1;
  show("/clube/equipes/2");
  await click("Entrar na equipe");
  expect(calls).toEqual([]);
  await click("Trocar");
  await screen.findByRole("button", { name: "Sair da equipe" });
});
