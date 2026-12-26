// Testes das ações de fim de partida (desistência e empate por acordo)
// com Redis em memória — mesmo padrão de mock do game.controller.test.js.

jest.mock("../services/redis.service", () => {
  const store = new Map();
  const redis = {
    hset: async (key, fields) => {
      store.set(key, { ...(store.get(key) || {}), ...fields });
    },
    hgetall: async (key) => ({ ...(store.get(key) || {}) }),
    expire: async () => {},
    del: async (key) => {
      store.delete(key);
    },
    // Lances da partida (`game:{id}:moves`) — lista, não hash.
    rpush: async (key, value) => {
      const list = store.get(key) || [];
      list.push(value);
      store.set(key, list);
      return list.length;
    },
    lrange: async (key) => [...(store.get(key) || [])],
  };
  return { getRedis: () => redis, __store: store };
});

jest.mock("../socket/matchmaking", () => ({
  setUserGame: jest.fn(async () => {}),
  renewUserGame: jest.fn(async () => {}),
}));

const {
  createGame,
  getGame,
  getMoves,
  applyMove,
  resignGame,
  offerDraw,
  acceptDraw,
  declineDraw,
} = require("../socket/gameRoom");
const { setUserGame } = require("../socket/matchmaking");

const WHITE = { userId: "1", socketId: "sw" };
const BLACK = { userId: "2", socketId: "sb" };

async function newGame() {
  return createGame(WHITE, BLACK);
}

afterEach(() => {
  jest.clearAllMocks();
  jest.restoreAllMocks();
});

// ── resignGame ───────────────────────────────────────────────────────

describe("resignGame", () => {
  test("brancas desistem → pretas vencem e partida encerra", async () => {
    const gameId = await newGame();
    const result = await resignGame(gameId, "1");

    expect(result).toMatchObject({ winner: "black", reason: "resign" });
    expect((await getGame(gameId)).status).toBe("finished");
    expect(setUserGame).toHaveBeenCalledWith("1", null);
    expect(setUserGame).toHaveBeenCalledWith("2", null);
  });

  test("pretas desistem → brancas vencem", async () => {
    const gameId = await newGame();
    const result = await resignGame(gameId, "2");
    expect(result).toMatchObject({ winner: "white", reason: "resign" });
  });

  test("erro para partida inexistente ou já encerrada", async () => {
    expect(await resignGame("NAOEXISTE", "1")).toHaveProperty("error");

    const gameId = await newGame();
    await resignGame(gameId, "1");
    expect(await resignGame(gameId, "2")).toHaveProperty("error");
  });
});

// ── offerDraw ────────────────────────────────────────────────────────

describe("offerDraw", () => {
  test("registra a proposta com autor e timestamp", async () => {
    const gameId = await newGame();
    const result = await offerDraw(gameId, "1");

    expect(result).toMatchObject({
      offered_by: "1",
      white_id: "1",
      black_id: "2",
    });
    const game = await getGame(gameId);
    expect(game.draw_offer_by).toBe("1");
    expect(Number(game.draw_offer_at)).toBeGreaterThan(0);
  });

  test("erro se quem propõe não está na partida", async () => {
    const gameId = await newGame();
    expect(await offerDraw(gameId, "99")).toHaveProperty("error");
  });

  test("erro para partida inexistente ou encerrada", async () => {
    expect(await offerDraw("NAOEXISTE", "1")).toHaveProperty("error");

    const gameId = await newGame();
    await resignGame(gameId, "1");
    expect(await offerDraw(gameId, "1")).toHaveProperty("error");
  });
});

// ── acceptDraw ───────────────────────────────────────────────────────

describe("acceptDraw", () => {
  test("oponente aceita → empate por acordo e partida encerra", async () => {
    const gameId = await newGame();
    await offerDraw(gameId, "1");
    const result = await acceptDraw(gameId, "2");

    expect(result).toMatchObject({
      winner: null,
      reason: "agreement",
      white_id: "1",
      black_id: "2",
    });
    const game = await getGame(gameId);
    expect(game.status).toBe("finished");
    expect(game.draw_offer_by).toBe("");
    expect(setUserGame).toHaveBeenCalledWith("1", null);
    expect(setUserGame).toHaveBeenCalledWith("2", null);
  });

  test("erro se não há proposta pendente", async () => {
    const gameId = await newGame();
    expect(await acceptDraw(gameId, "2")).toHaveProperty("error");
  });

  test("erro se o próprio autor tenta aceitar a proposta", async () => {
    const gameId = await newGame();
    await offerDraw(gameId, "1");
    expect(await acceptDraw(gameId, "1")).toHaveProperty("error");

    // A proposta continua válida para o oponente
    expect(await acceptDraw(gameId, "2")).toMatchObject({ winner: null });
  });

  test("erro se a proposta expirou (TTL) e a proposta é limpa", async () => {
    const gameId = await newGame();
    await offerDraw(gameId, "1");

    const realNow = Date.now();
    jest.spyOn(Date, "now").mockReturnValue(realNow + 61_000);

    expect(await acceptDraw(gameId, "2")).toHaveProperty("error");
    expect((await getGame(gameId)).draw_offer_by).toBe("");
    expect((await getGame(gameId)).status).toBe("active");
  });

  test("erro para partida já encerrada", async () => {
    const gameId = await newGame();
    await offerDraw(gameId, "1");
    await resignGame(gameId, "1");
    expect(await acceptDraw(gameId, "2")).toHaveProperty("error");
  });
});

// ── declineDraw ──────────────────────────────────────────────────────

describe("declineDraw", () => {
  test("recusa limpa a proposta e mantém a partida ativa", async () => {
    const gameId = await newGame();
    await offerDraw(gameId, "1");
    const result = await declineDraw(gameId, "2");

    expect(result).toMatchObject({ declined_by: "2", offered_by: "1" });
    const game = await getGame(gameId);
    expect(game.status).toBe("active");
    expect(game.draw_offer_by).toBe("");

    // Depois de recusada, não dá mais para aceitar
    expect(await acceptDraw(gameId, "2")).toHaveProperty("error");
  });

  test("erro se não há proposta ou se o autor tenta recusar a própria", async () => {
    const gameId = await newGame();
    expect(await declineDraw(gameId, "2")).toHaveProperty("error");

    await offerDraw(gameId, "1");
    expect(await declineDraw(gameId, "1")).toHaveProperty("error");
  });
});

// ── applyMove ────────────────────────────────────────────────────────

describe("applyMove", () => {
  test("lance legal avança a partida", async () => {
    const gameId = await newGame();
    const result = await applyMove(gameId, "1", "e2", "e4");

    expect(result.error).toBeUndefined();
    expect(result.fen).toContain(" b ");
    expect((await getGame(gameId)).fen).toBe(result.fen);
  });

  test("lance ILEGAL devolve 'Movimento inválido', não uma exceção", async () => {
    // chess.js 1.x lança em lance ilegal (a v0 devolvia null). Sem o try/catch
    // em volta do `chess.move`, a exceção subia até o catch genérico do
    // handler `make_move` e chegava ao jogador como "Erro interno".
    const gameId = await newGame();
    const result = await applyMove(gameId, "1", "e2", "e5");

    expect(result).toEqual({ error: "Movimento inválido" });
    // Posição intacta: nada foi aplicado
    expect((await getGame(gameId)).fen).toContain(" w ");
  });

  test("lance de peça que nem está na casa de origem também é inválido", async () => {
    // É exatamente o caso do eco do lance do oponente que o app enviava de
    // volta: casa de origem vazia na posição atual.
    const gameId = await newGame();
    await applyMove(gameId, "1", "e2", "e4");
    const result = await applyMove(gameId, "2", "e7", "e5");
    expect(result.error).toBeUndefined();

    // Agora o mesmo lance de novo, com a casa já vazia
    const repetido = await applyMove(gameId, "1", "e7", "e5");
    expect(repetido).toEqual({ error: "Movimento inválido" });
  });

  test("erro de turno continua distinto de lance inválido", async () => {
    const gameId = await newGame();
    expect(await applyMove(gameId, "2", "e7", "e5")).toEqual({
      error: "Não é sua vez",
    });
  });
});

// ── Registro dos lances (game:{id}:moves) ────────────────────────────
//
// É a matéria-prima do registro da partida no Django. A regra dura: só entra
// na lista o que o chess.js aceitou — a lista é a partida REAL.

describe("getMoves", () => {
  test("acumula os lances validados, em SAN e na ordem jogada", async () => {
    const gameId = await newGame();
    await applyMove(gameId, "1", "e2", "e4");
    await applyMove(gameId, "2", "e7", "e5");
    await applyMove(gameId, "1", "g1", "f3");

    expect(await getMoves(gameId)).toEqual(["e4", "e5", "Nf3"]);
  });

  test("lance recusado NÃO entra na lista", async () => {
    const gameId = await newGame();
    await applyMove(gameId, "1", "e2", "e4");

    await applyMove(gameId, "2", "e7", "e9"); // ilegal
    await applyMove(gameId, "1", "d2", "d4"); // fora de turno
    await applyMove(gameId, "2", "e2", "e4"); // casa de origem vazia

    expect(await getMoves(gameId)).toEqual(["e4"]);
  });

  test("partida sem lance nenhum devolve lista vazia, não erro", async () => {
    expect(await getMoves("NAOEXISTE")).toEqual([]);
  });

  test("promoção entra com o SAN da peça escolhida", async () => {
    const gameId = await newGame();
    // Sequência curta até uma promoção: brancas comem até a oitava fileira.
    const moves = [
      ["1", "e2", "e4"], ["2", "d7", "d5"],
      ["1", "e4", "d5"], ["2", "c7", "c6"],
      ["1", "d5", "c6"], ["2", "b8", "a6"],
      ["1", "c6", "b7"], ["2", "a6", "b4"],
    ];
    for (const [user, from, to] of moves) await applyMove(gameId, user, from, to);
    await applyMove(gameId, "1", "b7", "a8", "q");

    expect(await getMoves(gameId)).toContain("bxa8=Q");
  });
});

// ── posição repetida ─────────────────────────────────────────────────

test("a mesma posição pela terceira vez empata a partida", async () => {
  const gameId = await newGame();
  const cycle = [
    ["1", "g1", "f3"],
    ["2", "g8", "f6"],
    ["1", "f3", "g1"],
    ["2", "f6", "g8"],
  ];
  const results = [];
  for (const [player, from, to] of [...cycle, ...cycle]) {
    results.push(await applyMove(gameId, player, from, to));
  }
  expect(results.slice(0, -1).every((r) => !r.gameOver)).toBe(true);
  expect(results.at(-1).gameOver).toEqual({ winner: null, reason: "repetition" });
  expect((await getGame(gameId)).status).toBe("finished");
});
