import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter, Route, Routes } from "react-router";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { Lesson } from "./Lesson";
import { Trail } from "./Trail";

const unit = (id: string, extra = {}) => ({
  id,
  name: id,
  tip: `dica de ${id}`,
  lessons: 5,
  done: 0,
  requires_premium: false,
  unlocked: true,
  ...extra,
});
const UNITS = [
  unit("Mate", { done: 5 }),
  unit("Garfo", { done: 2 }),
  unit("Cravada", { unlocked: false }),
  unit("Espeto", { unlocked: false, requires_premium: true }),
  unit("Final", { unlocked: false, requires_premium: true }),
];
const puzzle = (id: number) => ({
  id,
  fen: "6k1/5ppp/8/8/8/8/8/R5K1 w - - 0 1",
  category: "mate_in_1",
  already_solved: false,
});

const posts: string[] = [];

beforeEach(() => {
  posts.length = 0;
  window.scrollTo = () => {};
  vi.stubGlobal(
    "fetch",
    vi.fn(async (url: string, init?: RequestInit) => {
      const path = new URL(url).pathname;
      if (init?.method === "POST") posts.push(path);
      if (path.endsWith("/check-move/")) {
        const correct = JSON.parse(init!.body as string).move === "a1a8";
        return Response.json({ correct, solved: correct, next_index: null, reply: null });
      }
      if (path.endsWith("/hint/")) return Response.json({ move: "a1a8" });
      if (path.endsWith("/trail/")) return Response.json(UNITS);
      if (path.includes("/trail/")) {
        return Response.json(
          init?.method === "POST"
            ? { xp: 20 }
            : { unit: "Mate", tip: "dica", puzzles: [puzzle(1), puzzle(2)] }
        );
      }
      return Response.json({}, { status: 500 });
    })
  );
});

const show = (path: string) =>
  render(
    <MemoryRouter initialEntries={[path]}>
      <Routes>
        <Route path="/treinar/trilha" element={<Trail />} />
        <Route path="/treinar/trilha/:unit/:lesson" element={<Lesson />} />
      </Routes>
    </MemoryRouter>
  );

const square = (name: string) => screen.findByRole("button", { name: new RegExp(`^${name}`) });
const play = async (to: string) => {
  await userEvent.click(await square("a1"));
  await userEvent.click(await square(to));
};
const click = async (name: string) =>
  userEvent.click(await screen.findByRole("button", { name }));

it("a trilha leva à próxima lição e oferece o Premium uma vez só", async () => {
  show("/treinar/trilha");
  const next = await screen.findByRole("link", { name: "Continuar · lição 3" });
  expect(next.getAttribute("href")).toBe("/treinar/trilha/Garfo/3");
  expect(screen.getAllByText("Conhecer o Premium")).toHaveLength(1);
});

describe("lição", () => {
  it("conta os erros e só salva no fim", async () => {
    show("/treinar/trilha/Mate/1");
    await play("a7");
    await click("Tentar de novo");
    await play("a8");
    await click("Continuar");
    expect(posts.some((p) => p.includes("/trail/"))).toBe(false);
    await play("a8");
    await click("Continuar");
    await screen.findByText("+20 XP");
    screen.getByText(/1 erro$/);
    expect(posts.filter((p) => !p.endsWith("/check-move/"))).toEqual([
      "/api/v1/puzzles/trail/Mate/1/",
    ]);
  });

  it("a dica mostra a peça e depois o lance", async () => {
    show("/treinar/trilha/Mate/1");
    await click("Dica");
    await screen.findByRole("button", { name: "Mostrar o lance" });
    expect((await square("a1")).className).toContain("square--hint");
    expect((await square("a8")).className).not.toContain("square--hint");
    await click("Mostrar o lance");
    expect((await square("a8")).className).toContain("square--hint");
  });
});
