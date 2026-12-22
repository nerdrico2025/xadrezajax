import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter, Route, Routes } from "react-router";
import { beforeEach, expect, it, vi } from "vitest";
import { AuthProvider } from "@/context/AuthContext";
import { createGame, loadGame, saveGame } from "@/lib/savedGame";
import type { Tournament } from "@/services/tournament";
import { TournamentPage } from "./TournamentPage";

const base: Tournament = {
  id: 7,
  difficulty: "easy",
  time_control: null,
  current_round: 2,
  rounds: [
    {
      opponent: "tal",
      color: "w",
      result: "win",
      others: { players: ["morphy", "petrosian"], result: "loss" },
    },
    {
      opponent: "morphy",
      color: "b",
      result: null,
      others: { players: ["petrosian", "tal"], result: null },
    },
    {
      opponent: "petrosian",
      color: "w",
      result: null,
      others: { players: ["tal", "morphy"], result: null },
    },
  ],
  standings: [
    { player: "me", points: 1, rank: 1 },
    { player: "petrosian", points: 1, rank: 1 },
    { player: "tal", points: 0, rank: 3 },
    { player: "morphy", points: 0, rank: 3 },
  ],
  won: false,
};

const show = (tournament: Tournament | null) => {
  vi.stubGlobal(
    "fetch",
    vi.fn(async (url: string, init?: RequestInit) => {
      if (init?.method === "DELETE") return new Response(null, { status: 204 });
      return url.endsWith("/training-tournament/")
        ? Response.json({ tournament, titles: 0 })
        : Response.json([], { status: 500 });
    })
  );
  render(
    <MemoryRouter initialEntries={["/clube/torneio"]}>
      <AuthProvider>
        <Routes>
          <Route path="/clube/torneio" element={<TournamentPage />} />
          <Route path="/jogar/ia/partida" element={<p>tabuleiro</p>} />
        </Routes>
      </AuthProvider>
    </MemoryRouter>
  );
};
const click = async (name: string) =>
  userEvent.click(await screen.findByRole("button", { name }));

beforeEach(() => {
  localStorage.clear();
  HTMLDialogElement.prototype.showModal = function () {
    this.open = true;
  };
  HTMLDialogElement.prototype.close = function () {
    this.open = false;
  };
});

it("joga a rodada atual com a cor e a lenda dela", async () => {
  show(base);
  await screen.findByText("Tigran Petrosian venceu Paul Morphy");
  await click("Jogar a rodada 2");
  await screen.findByText("tabuleiro");
  expect(loadGame()).toMatchObject({
    difficulty: "easy",
    legend: "morphy",
    tournament: 7,
    playerColor: "b",
    timeControl: null,
  });
});

it("continua a partida guardada da rodada", async () => {
  saveGame({ ...createGame("easy", "b", null, { legend: "morphy", tournament: 7 }), moves: ["e4"] });
  show(base);
  await click("Continuar a partida");
  await screen.findByText("tabuleiro");
  expect(loadGame()?.moves).toEqual(["e4"]);
});

it("abandonar descarta a partida do torneio e abre um novo", async () => {
  saveGame(createGame("easy", "b", null, { legend: "morphy", tournament: 7 }));
  show(base);
  await click("Abandonar o torneio");
  await click("Abandonar");
  await screen.findByRole("button", { name: "Começar torneio" });
  expect(loadGame()).toBeNull();
});

it("no fim mostra a colocação", async () => {
  show({ ...base, current_round: null, won: true });
  await screen.findByText("Você é o campeão!");
  await click("Novo torneio");
  await screen.findByText("Força dos bots");
});
