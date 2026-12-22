import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter } from "react-router";
import { describe, expect, it, vi } from "vitest";
import { DailyPuzzle } from "./DailyPuzzle";
import { PuzzleTraining } from "./PuzzleTraining";

const json = (body: unknown, status = 200) => new Response(JSON.stringify(body), { status });

const BACK_RANK = {
  id: 7,
  fen: "6k1/5ppp/8/8/8/8/8/R5K1 w - - 0 1",
  category: "mate_in_1",
  already_solved: false,
};

/** Responde por final de URL; cada valor é o corpo ou uma função que o devolve. */
function stubBackend(routes: Record<string, () => Response>) {
  const bodies: { url: string; body: unknown }[] = [];
  vi.stubGlobal(
    "fetch",
    vi.fn(async (url: string, init?: RequestInit) => {
      if (init?.body) bodies.push({ url, body: JSON.parse(init.body as string) });
      const path = Object.keys(routes).find((p) => url.includes(p));
      return path ? routes[path]() : json({}, 404);
    })
  );
  return (path: string) => bodies.filter((b) => b.url.includes(path)).map((b) => b.body);
}

const show = (node: React.ReactNode) => render(<MemoryRouter>{node}</MemoryRouter>);

const play = async (from: string, to: string) => {
  await userEvent.click(await screen.findByRole("button", { name: new RegExp(`^${from}, `) }));
  await userEvent.click(screen.getByRole("button", { name: new RegExp(`^${to}`) }));
};

const daily = (extra = {}) => json({ ...BACK_RANK, exhausted: false, attempts_left: 4, ...extra });
const wrong = () => json({ correct: false, next_index: 0, solved: false, reply: null });

describe("Problema do dia", () => {
  it("resolve, salva e mostra a solução", async () => {
    const sent = stubBackend({
      "/daily/": daily,
      "/check-move/": () => json({ correct: true, next_index: null, solved: true, reply: null }),
      "/progress/": () => json({ solution: ["a1a8"] }),
    });
    show(<DailyPuzzle />);
    await play("a1", "a8");
    expect(await screen.findByText("Solução: Ta8#")).toBeTruthy();
    expect(sent("/check-move/")).toEqual([{ move: "a1a8", index: 0 }]);
    expect(sent("/progress/")).toEqual([{ solved: true, attempts: 1 }]);
  });

  it("desconta a tentativa e volta a posição ao tentar de novo", async () => {
    stubBackend({
      "/daily/": daily,
      "/check-move/": wrong,
      "/progress/": () => json({ attempts_left: 3, exhausted: false }),
    });
    show(<DailyPuzzle />);
    await play("a1", "a7");
    expect(await screen.findByText("3 tentativas")).toBeTruthy();
    expect(screen.getByRole("button", { name: /^a7, torre/ })).toBeTruthy();
    await userEvent.click(screen.getByRole("button", { name: "Tentar de novo" }));
    expect(screen.getByRole("button", { name: /^a1, torre/ })).toBeTruthy();
  });

  it("na última tentativa revela a solução", async () => {
    stubBackend({
      "/daily/": () => daily({ attempts_left: 1 }),
      "/check-move/": wrong,
      "/progress/": () => json({ attempts_left: 0, exhausted: true, solution: ["a1a8"] }),
    });
    show(<DailyPuzzle />);
    await play("a1", "a7");
    expect(await screen.findByText("Acabaram as tentativas de hoje")).toBeTruthy();
    expect(screen.getByText("Solução: Ta8#")).toBeTruthy();
  });

  it("sem resposta do servidor, não gasta tentativa e devolve a peça", async () => {
    const sent = stubBackend({ "/daily/": daily, "/check-move/": () => json({}, 503) });
    show(<DailyPuzzle />);
    await play("a1", "a8");
    expect(await screen.findByText(/Falha ao conferir o lance/)).toBeTruthy();
    expect(screen.getByRole("button", { name: /^a1, torre/ })).toBeTruthy();
    expect(sent("/progress/")).toEqual([]);
  });
});

describe("Treino", () => {
  const profile = () => json({ ratings: { blitz: { rating: 900 } } });

  it("joga a resposta do adversário e segue a sequência", async () => {
    const verdicts = [
      { correct: true, next_index: 2, solved: false, reply: "g8f8" },
      { correct: true, next_index: null, solved: true, reply: null },
    ];
    const sent = stubBackend({
      "/profile/": profile,
      "/next/": () => json({ ...BACK_RANK, fen: "6k1/8/6K1/8/8/8/8/R7 w - - 0 1" }),
      "/check-move/": () => json(verdicts.shift()),
      "/progress/": () => json({ solution: ["a1b1", "g8f8", "b1b8"] }),
    });
    show(<PuzzleTraining />);
    await play("a1", "b1");
    await waitFor(() => expect(screen.getByText(/Continue a sequência/)).toBeTruthy());
    await play("b1", "b8");
    expect(await screen.findByRole("button", { name: "Próximo problema" })).toBeTruthy();
    expect(sent("/check-move/")).toEqual([
      { move: "a1b1", index: 0 },
      { move: "b1b8", index: 2 },
    ]);
  });

  it("explica que é do plano Premium", async () => {
    stubBackend({
      "/profile/": profile,
      "/next/": () => json({ detail: "x", code: "training_requires_premium" }, 403),
    });
    show(<PuzzleTraining />);
    expect(await screen.findByText("Treino é do plano Premium")).toBeTruthy();
  });
});
