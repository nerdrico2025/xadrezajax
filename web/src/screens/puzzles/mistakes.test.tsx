import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter } from "react-router";
import { expect, it, vi } from "vitest";
import type { MistakeQueue } from "@/services/mistakes";
import { Mistakes } from "./Mistakes";

const exercise = {
  id: 9,
  fen: "6k1/5ppp/8/8/8/8/8/R5K1 w - - 0 1",
  played_san: "Ra7",
  opponent: "IA Fácil",
  played_on: "2026-12-22",
};
const empty: MistakeQueue = {
  due: 0,
  remaining_today: 3,
  scheduled: 0,
  mastered: 0,
  next: null,
};

function show(...queues: MistakeQueue[]) {
  const finished: unknown[] = [];
  vi.stubGlobal(
    "fetch",
    vi.fn(async (url: string, init?: RequestInit) => {
      if (url.endsWith("/check/")) {
        const correct = JSON.parse(init!.body as string).move === "a1a8";
        return Response.json({ correct, solved: correct, next_index: null, reply: null });
      }
      if (url.endsWith("/hint/")) return Response.json({ move: "a1a8" });
      if (url.endsWith("/finish/")) {
        finished.push(JSON.parse(init!.body as string));
        return Response.json({ xp: 10 });
      }
      return Response.json(queues.length > 1 ? queues.shift() : queues[0]);
    })
  );
  render(
    <MemoryRouter>
      <Mistakes />
    </MemoryRouter>
  );
  return finished;
}
const click = async (name: RegExp) =>
  userEvent.click(await screen.findByRole("button", { name }));

it("mostra o lance jogado, confere e segue a fila", async () => {
  const finished = show(
    { ...empty, due: 1, next: exercise },
    { ...empty, scheduled: 1, remaining_today: 2 }
  );
  await screen.findByText("Ta7");
  await click(/^a1/);
  await click(/^a8/);
  await screen.findByText("+10 XP");
  expect(finished).toEqual([{ clean: true }]);
  await click(/^Continuar/);
  await screen.findByText("Tudo revisado por hoje");
});

it("com dica, a posição volta amanhã", async () => {
  const finished = show({ ...empty, due: 1, next: exercise });
  await click(/^Dica/);
  await screen.findByRole("button", { name: "Mostrar o lance" });
  await click(/^a1/);
  await click(/^a8/);
  await screen.findByText("+10 XP");
  expect(finished).toEqual([{ clean: false }]);
});

it("no limite grátis oferece o Premium", async () => {
  show({ ...empty, due: 2, remaining_today: 0, scheduled: 3 });
  await screen.findByText("Você fez as 3 revisões de hoje");
  await screen.findByRole("link", { name: "Conhecer o Premium" });
});
