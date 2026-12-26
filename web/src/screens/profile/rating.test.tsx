import { fireEvent, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { expect, it, vi } from "vitest";
import { RatingCard } from "./RatingCard";

const rating = (value: number, games: number) => ({
  rating: value,
  games_played: games,
  provisional: false,
});
const ratings = { bullet: rating(1500, 0), blitz: rating(1240, 3), rapid: rating(1300, 1) };
const at = (day: number, value: number) => ({
  rating: value,
  played_at: `2026-12-${day}T15:00:00Z`,
});

it("abre na modalidade mais jogada, mostra a partida tocada e troca de modalidade", async () => {
  vi.stubGlobal(
    "fetch",
    vi.fn(async () =>
      Response.json({
        bullet: [],
        blitz: [at(10, 1210), at(11, 1190), at(12, 1240)],
        rapid: [at(12, 1300)],
      })
    )
  );
  render(<RatingCard ratings={ratings} />);
  const chart = await screen.findByRole("img", {
    name: "Rating nas últimas 3 partidas: de 1210 para 1240, entre 1190 e 1240.",
  });
  expect(document.querySelector(".rating-shown")?.textContent).toMatch(/^1240 em 12/);

  chart.getBoundingClientRect = () => ({ left: 0, width: 320 }) as DOMRect;
  fireEvent.pointerDown(chart, { clientX: 36 });
  expect(document.querySelector(".rating-shown")?.textContent).toMatch(/^1210 em 10/);
  fireEvent.pointerLeave(chart);
  expect(document.querySelector(".rating-shown")?.textContent).toMatch(/^1240/);

  await userEvent.click(screen.getByRole("button", { name: /Rápida/ }));
  screen.getByText("O gráfico aparece depois de 2 partidas nesta modalidade.");
});
