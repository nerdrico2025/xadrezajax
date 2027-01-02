// Partes puras do script da arena simulada (scripts/arena-simulada.js).
const { Chess } = require("chess.js");
const { lerArgs, tokenDe, escolherLance, planoDaPartida } = require("../../scripts/arena-simulada");
const { verifyAccessToken } = require("../services/jwt");

describe("arena simulada", () => {
  test("lê a arena e os jogadores", () => {
    const a = lerArgs(["--arena", "12", "--jogadores", "41,42,43,44"]);
    expect(a.arena).toBe(12);
    expect(a.jogadores).toEqual([41, 42, 43, 44]);
    expect(a.url).toMatch(/^http:\/\/127\.0\.0\.1:\d+$/);
    expect(() => lerArgs(["--arena", "12", "--jogadores", "41"])).toThrow(/uso/);
    expect(() => lerArgs(["--jogadores", "41,42"])).toThrow(/uso/);
  });

  test("o token passa na mesma conferência do app", () => {
    const antes = process.env.SECRET_KEY;
    process.env.SECRET_KEY = "segredo-de-teste";
    try {
      expect(verifyAccessToken(tokenDe(41))).toEqual({ userId: "41" });
    } finally {
      process.env.SECRET_KEY = antes;
    }
    expect(() => tokenDe(41, "")).toThrow(/SECRET_KEY/);
  });

  test("escolhe um lance legal e prefere o mate", () => {
    const chess = new Chess();
    for (let i = 0; i < 40; i++) {
      const lance = escolherLance(chess, () => (i * 0.137) % 1);
      if (!lance) break;
      expect(() => chess.move(lance)).not.toThrow();
    }
    const mate = new Chess("6k1/5ppp/8/8/8/8/8/R5K1 w - - 0 1");
    expect(escolherLance(mate, () => 0)).toEqual({ from: "a1", to: "a8" });
    expect(escolherLance(new Chess("7k/5Q2/6K1/8/8/8/8/8 b - - 0 1"))).toBeNull();
  });

  test("a partida acaba entre o 30º e o 80º lance, por abandono ou empate", () => {
    expect(planoDaPartida(() => 0)).toEqual({ ate: 30, fim: "abandono" });
    expect(planoDaPartida(() => 0.999)).toEqual({ ate: 80, fim: "empate" });
  });
});
