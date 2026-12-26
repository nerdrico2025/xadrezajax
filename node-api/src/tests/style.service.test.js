const { isStyle, pickStyledMove } = require("../services/style.service");

const START = "rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1";
const line = (move, cp, mate = null) => ({ move, cp, mate });
const pick = (fen, lines, style) => pickStyledMove(fen, lines[0].move, lines, style);

test("isStyle só aceita as lendas", () => {
  expect(isStyle("tal")).toBe(true);
  expect(isStyle("toString")).toBe(false);
  expect(isStyle(undefined)).toBe(false);
});

test("Morphy desenvolve; o estilo não paga um lance fora da margem", () => {
  expect(pick(START, [line("a2a3", 30), line("g1f3", 20)], "morphy")).toBe("g1f3");
  expect(pick(START, [line("a2a3", 130), line("g1f3", 20)], "morphy")).toBe("a2a3");
});

test("Tal sacrifica e Petrosian não", () => {
  // Bxh7+ entrega o bispo com xeque; Bd2 é o lance tranquilo.
  const fen = "r1bq1rk1/ppp2ppp/2n1pn2/3p4/3P4/2PBPN2/PP3PPP/R1BQ1RK1 w - - 0 9";
  const lines = [line("c1d2", 40), line("d3h7", 0)];
  expect(pick(fen, lines, "tal")).toBe("d3h7");
  expect(pick(fen, lines, "petrosian")).toBe("c1d2");
});

test("Capablanca troca as damas quando pode", () => {
  const fen = "3qk3/5ppp/8/8/8/8/5PPP/3QK3 w - - 0 30";
  expect(pick(fen, [line("d1e2", 10), line("d1d8", 0)], "capablanca")).toBe("d1d8");
});

test("mate à vista joga o melhor lance", () => {
  expect(pick(START, [line("a2a3", null, 2), line("g1f3", 20)], "morphy")).toBe("a2a3");
});

test("sem linhas, fica o lance do engine", () => {
  expect(pickStyledMove(START, "e2e4", [], "tal")).toBe("e2e4");
});
