import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { StrictMode } from "react";
import { MemoryRouter } from "react-router";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { AuthProvider } from "@/context/AuthContext";
import { createGame, loadGame, saveGame } from "@/lib/savedGame";
import { AiGame } from "./AiGame";

const json = (body: unknown, status = 200) => new Response(JSON.stringify(body), { status });

/** Backend de mentira: a IA responde `aiMoves`, na ordem. */
function stubBackend(aiMoves: string[]) {
  const reports: Record<string, unknown>[] = [];
  const replies = [...aiMoves];
  vi.stubGlobal(
    "fetch",
    vi.fn(async (url: string, init?: RequestInit) => {
      init?.signal?.throwIfAborted();
      if (url.endsWith("/game/move")) return json({ bestMove: replies.shift() });
      if (url.endsWith("/ai-result/")) {
        reports.push(JSON.parse(init!.body as string));
        return json({ conquistas_novas: [] });
      }
      if (url.endsWith("/campaign/")) {
        return json([
          {
            nivel: "beginner",
            desbloqueado: true,
            vitorias: 3,
            vitorias_para_desbloquear: 3,
            selo_concedido: true,
          },
        ]);
      }
      return json({}, 404);
    })
  );
  return reports;
}

const renderGame = () =>
  render(
    <StrictMode>
      <MemoryRouter>
        <AuthProvider>
          <AiGame />
        </AuthProvider>
      </MemoryRouter>
    </StrictMode>
  );

const play = async (from: string, to: string) => {
  await userEvent.click(await screen.findByRole("button", { name: new RegExp(`^${from}, `) }));
  await userEvent.click(screen.getByRole("button", { name: new RegExp(`^${to}`) }));
};

describe("AiGame", () => {
  beforeEach(() => {
    // Sem o piso de tempo, a IA responde na hora.
    vi.spyOn(Math, "random").mockReturnValue(0);
    HTMLDialogElement.prototype.showModal = function () {
      this.open = true;
    };
    HTMLDialogElement.prototype.close = function () {
      this.open = false;
    };
  });

  it("joga até o mate, registra uma única vez e comemora o nível", async () => {
    const reports = stubBackend([]);
    saveGame({
      ...createGame("beginner", "w", null),
      moves: ["e4", "e5", "Bc4", "Nc6", "Qh5", "Nf6"],
    });
    renderGame();
    await play("h5", "f7");

    expect(await screen.findByText("Vitória!")).toBeTruthy();
    expect(await screen.findByText("Iniciante dominado")).toBeTruthy();
    expect(reports).toHaveLength(1);
    expect(reports[0]).toMatchObject({
      result: "win",
      difficulty: "beginner",
      player_color: "w",
      termination: "checkmate",
      moves: ["e4", "e5", "Bc4", "Nc6", "Qh5", "Nf6", "Qxf7#"],
      assisted: false,
    });
    expect(loadGame()).toBeNull();
  });

  it("deixa sair antes do primeiro lance, sem registrar derrota", async () => {
    const reports = stubBackend([]);
    saveGame(createGame("beginner", "w", null));
    renderGame();
    expect(screen.queryByRole("button", { name: /Desistir/ })).toBeNull();
    await userEvent.click(screen.getByRole("button", { name: /Não quero jogar/ }));
    expect(loadGame()).toBeNull();
    expect(reports).toHaveLength(0);
  });

  it("recebe a resposta da IA e guarda a partida a cada lance", async () => {
    stubBackend(["e7e5", "e7e5"]);
    saveGame(createGame("beginner", "w", null));
    renderGame();
    await play("e2", "e4");
    await waitFor(() => expect(loadGame()?.moves).toEqual(["e4", "e5"]), { timeout: 3000 });
  });

  it("avisa antes da primeira ajuda e marca a partida", async () => {
    stubBackend([]);
    saveGame({ ...createGame("beginner", "w", null), moves: ["e4", "d5"] });
    renderGame();
    await userEvent.click(await screen.findByRole("button", { name: /Ameaças/ }));
    expect(loadGame()?.assisted).toBe(false);
    await userEvent.click(screen.getByRole("button", { name: "Usar ajuda" }));
    expect(await screen.findByText("1 peça sua está em perigo.")).toBeTruthy();
    expect(loadGame()?.assisted).toBe(true);
  });
});
