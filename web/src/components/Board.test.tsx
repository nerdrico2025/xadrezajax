import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { Board } from "./Board";

const square = (name: string) => screen.getByRole("button", { name: new RegExp(`^${name}`) });

describe("Board", () => {
  it("joga com dois toques e recusa lance ilegal", async () => {
    const onMove = vi.fn();
    render(<Board fen="rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1" onMove={onMove} />);
    await userEvent.click(square("e2"));
    await userEvent.click(square("e5"));
    expect(onMove).not.toHaveBeenCalled();
    await userEvent.click(square("e2"));
    await userEvent.click(square("e4"));
    expect(onMove).toHaveBeenCalledWith({ from: "e2", to: "e4" });
  });

  it("pergunta a peça antes de promover", async () => {
    const onMove = vi.fn();
    render(<Board fen="7k/P7/8/8/8/8/8/K7 w - - 0 1" onMove={onMove} />);
    await userEvent.click(square("a7"));
    await userEvent.click(square("a8"));
    expect(onMove).not.toHaveBeenCalled();
    await userEvent.click(screen.getByRole("button", { name: "cavalo" }));
    expect(onMove).toHaveBeenCalledWith({ from: "a7", to: "a8", promotion: "n" });
  });

  it("sem onMove não tem casas clicáveis", () => {
    render(<Board fen="7k/P7/8/8/8/8/8/K7 w - - 0 1" />);
    expect(screen.queryAllByRole("button")).toHaveLength(0);
  });
});
