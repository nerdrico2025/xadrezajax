import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router";
import { describe, expect, it } from "vitest";
import { GoalCard } from "./GoalCard";

const week = Array.from({ length: 7 }, (_, i) => ({
  date: `2026-12-${17 + i}`,
  xp: i === 6 ? 60 : 0,
  goal_met: i === 6,
}));

const show = (today: number) =>
  render(
    <MemoryRouter>
      <GoalCard xp={{ goal: 50, today, constancy: 1, week }} />
    </MemoryRouter>
  );

describe("meta do dia", () => {
  it("mostra quanto falta e marca os dias cumpridos na data certa", () => {
    show(20);
    expect(screen.getByRole("link").textContent).toContain("20 de 50 XP");
    const last = screen.getByLabelText("quarta-feira: 60 XP, meta cumprida");
    expect(last.getAttribute("aria-current")).toBe("date");
  });

  it("comemora a meta passada", () => {
    show(60);
    screen.getByText("Meta cumprida!");
  });
});
