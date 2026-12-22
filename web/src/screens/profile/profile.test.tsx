import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter, Route, Routes } from "react-router";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { AuthProvider } from "@/context/AuthContext";
import { EditProfile } from "./EditProfile";
import { Subscription } from "./Subscription";

const PROFILE = { full_name: "Ana Lima", username: "ana", avatar: "/media/avatars/1.jpg" };
const FREE = {
  plan: "free",
  status: null,
  current_period_end: null,
  trial_end: null,
  can_manage: false,
};

let subscription: object;
const sent: [string, unknown][] = [];

beforeEach(() => {
  sent.length = 0;
  subscription = FREE;
  localStorage.setItem("accessToken", "t");
  localStorage.setItem("authUser", JSON.stringify({ id: 1, full_name: "Ana Lima" }));
  URL.createObjectURL = () => "blob:foto";
  URL.revokeObjectURL = () => {};
  vi.stubGlobal(
    "fetch",
    vi.fn(async (url: string, init?: RequestInit) => {
      if (init?.method) {
        const { body } = init;
        sent.push([
          new URL(url).pathname,
          body instanceof FormData ? body : JSON.parse(body as string),
        ]);
        return Response.json(url.includes("stripe") ? { detail: "Tente depois." } : PROFILE, {
          status: url.includes("stripe") ? 502 : 200,
        });
      }
      if (url.includes("achievements")) {
        return Response.json([{ code: "games_10", nome: "10 partidas", conquistada: true }]);
      }
      if (url.includes("subscription")) return Response.json(subscription);
      if (url.includes("profile")) return Response.json(PROFILE);
      return new Response("imagem");
    })
  );
});

const show = (path: string) =>
  render(
    <MemoryRouter initialEntries={[path]}>
      <AuthProvider>
        <Routes>
          <Route path="/editar" element={<EditProfile />} />
          <Route path="/assinatura" element={<Subscription />} />
          <Route path="/perfil" element={<p>Meu perfil</p>} />
        </Routes>
      </AuthProvider>
    </MemoryRouter>
  );

const click = async (name: string | RegExp) =>
  userEvent.click(await screen.findByRole("button", { name }));

describe("editar perfil", () => {
  it("salva só o que mudou, sem mexer na foto", async () => {
    show("/editar");
    await userEvent.type(await screen.findByLabelText("Nome"), " Souza");
    await click("Salvar");
    await screen.findByText("Meu perfil");
    expect(sent).toEqual([["/api/v1/auth/profile/", { full_name: "Ana Lima Souza" }]]);
  });

  it("envia o avatar AJAX escolhido e só libera os conquistados", async () => {
    show("/editar");
    // Bloqueado até as conquistas carregarem.
    await vi.waitFor(async () => {
      await click(/Botvinnik/);
      await screen.findByRole("button", { name: "Botvinnik", pressed: true });
    });
    expect(screen.getByRole<HTMLButtonElement>("button", { name: /Tal/ }).disabled).toBe(true);
    await click("Salvar");
    await screen.findByText("Meu perfil");
    const file = (sent[0][1] as FormData).get("avatar") as File;
    expect(file.name).toBe("Botvinnik.webp");
  });

  it("remove a foto", async () => {
    show("/editar");
    await click("Remover foto");
    await click("Salvar");
    await screen.findByText("Meu perfil");
    expect(sent[0][1]).toEqual({ full_name: "Ana Lima", avatar: null });
  });
});

describe("assinatura", () => {
  it("leva o plano escolhido ao pagamento e mostra a falha", async () => {
    show("/assinatura");
    await click(/Mensal/);
    await click("Testar 7 dias grátis");
    expect((await screen.findByRole("alert")).textContent).toBe("Tente depois.");
    expect(sent[0][1]).toEqual({ plan: "monthly", client: "web" });
  });

  it("quem assina vê o prazo e pode cancelar", async () => {
    subscription = {
      plan: "annual",
      status: "trialing",
      trial_end: "2026-12-29T15:00:00Z",
      current_period_end: null,
      can_manage: true,
    };
    show("/assinatura");
    await screen.findByText("Plano anual · teste grátis até 29/12/2026");
    expect(screen.queryByText("Testar 7 dias grátis")).toBeNull();
    screen.getByRole("button", { name: "Trocar cartão ou cancelar" });
  });

  it("na volta do pagamento espera a confirmação em vez de vender de novo", async () => {
    show("/assinatura?outcome=success");
    await screen.findByText("Confirmando a sua assinatura…");
    expect(screen.queryByText("Testar 7 dias grátis")).toBeNull();
  });
});
