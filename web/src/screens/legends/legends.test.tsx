import { render, screen } from "@testing-library/react";
import { MemoryRouter, Route, Routes } from "react-router";
import { expect, it, vi } from "vitest";
import { LegendPage } from "./LegendPage";

const show = (done: number, requires_premium: boolean) => {
  vi.stubGlobal(
    "fetch",
    vi.fn(async () =>
      Response.json([
        { id: "tal", name: "Tal", tip: "", lessons: 5, done, requires_premium, unlocked: true },
      ])
    )
  );
  render(
    <MemoryRouter initialEntries={["/treinar/lendas/tal"]}>
      <Routes>
        <Route path="/treinar/lendas/:id" element={<LegendPage />} />
      </Routes>
    </MemoryRouter>
  );
};
const target = async (name: string) =>
  (await screen.findByRole("link", { name })).getAttribute("href");

it("leva à próxima lição e ao bot no estilo da lenda", async () => {
  show(0, false);
  expect(await target("Fazer as lições")).toBe("/treinar/lendas/tal/1");
  expect(await target("Jogar contra o bot")).toBe("/jogar/ia?lenda=tal");
});

it("depois da lição grátis oferece o Premium e deixa repetir", async () => {
  show(1, true);
  expect(await target("Mais lições no Premium")).toBe("/assinatura");
  expect(await target("Repetir a lição 1")).toBe("/treinar/lendas/tal/1");
});

it("com tudo feito, só repete", async () => {
  show(5, false);
  await screen.findByText(/Lições concluídas/);
  expect(screen.queryByRole("link", { name: /Continuar|Fazer/ })).toBeNull();
});
