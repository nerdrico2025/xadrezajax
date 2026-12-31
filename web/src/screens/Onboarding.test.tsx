import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter, Route, Routes } from "react-router";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { AuthProvider } from "@/context/AuthContext";
import { loadGame } from "@/lib/savedGame";
import { Onboarding } from "./Onboarding";

const sent: unknown[] = [];

describe("primeiro contato", () => {
  beforeEach(() => {
    sent.length = 0;
    vi.stubGlobal(
      "fetch",
      vi.fn(async (_url: string, init: RequestInit) => {
        sent.push(JSON.parse(init.body as string));
        return new Response(JSON.stringify({ already_completed: false, rating: 1200 }));
      })
    );
    render(
      <MemoryRouter initialEntries={["/primeiros-passos"]}>
        <AuthProvider>
          <Routes>
            <Route path="/primeiros-passos" element={<Onboarding />} />
            <Route path="/" element={<p>Tela de Início</p>} />
          </Routes>
        </AuthProvider>
      </MemoryRouter>
    );
  });

  it("sem resposta, leva ao Início no nível do meio e não cria partida", async () => {
    await userEvent.click(screen.getByRole("button", { name: "Pular e conhecer o app" }));
    await screen.findByText("Tela de Início");
    expect(sent).toEqual([{ experience: "casual", found_mate: false, frequency: "weekly" }]);
    expect(loadGame()).toBeNull();
  });

  it("envia a experiência escolhida", async () => {
    await userEvent.click(screen.getByRole("button", { name: "Nunca joguei" }));
    await userEvent.click(screen.getByRole("button", { name: "Conhecer o app" }));
    await screen.findByText("Tela de Início");
    expect(sent).toEqual([{ experience: "never", found_mate: false, frequency: "casual" }]);
  });
});
