// Fila da busca rápida e das arenas, com Redis em memória.

const mockList = [];
const mockKeys = new Map();
jest.mock("../services/redis.service", () => ({
  getRedis: () => ({
    lpush: async (_key, item) => mockList.unshift(item),
    lrange: async () => [...mockList],
    lrem: async (_key, _count, item) => {
      const index = mockList.indexOf(item);
      if (index === -1) return 0;
      mockList.splice(index, 1);
      return 1;
    },
    set: async (key, value) => mockKeys.set(key, value),
    get: async (key) => mockKeys.get(key) ?? null,
  }),
}));

const {
  addToQueue,
  findOpponent,
  takeOwnEntry,
  putBack,
  getLastOpponent,
  setLastOpponents,
  REMATCH_WAIT_MS,
  QUEUE_KEY,
} = require("../socket/matchmaking");

const idOf = async (...args) => (await findOpponent(...args))?.userId;

beforeEach(() => {
  mockList.length = 0;
  mockKeys.clear();
});

afterEach(() => jest.restoreAllMocks());

const later = (ms) => {
  const now = Date.now();
  jest.spyOn(Date, "now").mockReturnValue(now + ms);
};

test("pareia com quem espera há mais tempo e o tira da fila", async () => {
  await addToQueue(1, "s1");
  await addToQueue(2, "s2");
  expect(await idOf(3)).toBe(1);
  expect(await idOf(3)).toBe(2);
  expect(await idOf(3)).toBeUndefined();
});

test("não pareia o jogador com ele mesmo nem o tira da fila", async () => {
  await addToQueue(1, "s1");
  expect(await idOf(1)).toBeUndefined();
  expect(await idOf(2)).toBe(1);
});

test("arena e busca rápida não se misturam", async () => {
  await addToQueue(1, "s1");
  await addToQueue(2, "s2", { arena: 7 });
  await addToQueue(3, "s3", { arena: 8 });
  expect(await idOf(9, { arena: 8 })).toBe(3);
  expect(await idOf(9)).toBe(1);
  expect(await idOf(9)).toBeUndefined();
  expect(await idOf(9, { arena: 7 })).toBe(2);
});

test("na arena, o último adversário só volta se não houver outro", async () => {
  await setLastOpponents(7, 9, 1);
  const search = { arena: 7, avoid: await getLastOpponent(7, 9) };
  await addToQueue(1, "s1", { arena: 7 });
  await addToQueue(2, "s2", { arena: 7 });
  expect(await idOf(9, search)).toBe(2);
  later(REMATCH_WAIT_MS);
  expect(await idOf(9, search)).toBe(1);
});

test("na arena, a revanche espera o tempo da fila, para os pares cruzarem", async () => {
  // Arena de 4: #11 x #12 termina antes de #13 x #14.
  await setLastOpponents(7, 11, 12);
  await setLastOpponents(7, 13, 14);
  const avoidOf = async (id) => ({ arena: 7, avoid: await getLastOpponent(7, id) });

  await addToQueue(11, "s11", { arena: 7 });
  // #12 chega logo depois e não pega #11 de novo: também vai para a fila.
  expect(await idOf(12, await avoidOf(12))).toBeUndefined();
  await addToQueue(12, "s12", { arena: 7 });

  // Quando a outra partida acaba, os pares cruzam.
  expect(await idOf(13, await avoidOf(13))).toBe(11);
  expect(await idOf(14, await avoidOf(14))).toBe(12);
});

test("sem ninguém novo, a revanche sai depois da espera", async () => {
  await setLastOpponents(7, 11, 12);
  await addToQueue(11, "s11", { arena: 7 });
  const search = { arena: 7, avoid: await getLastOpponent(7, 12) };
  expect(await idOf(12, search)).toBeUndefined();
  later(REMATCH_WAIT_MS);
  expect(await idOf(12, search)).toBe(11);
});

test("a espera vale só na arena e só para o último adversário", async () => {
  await addToQueue(1, "s1");
  expect(await idOf(2)).toBe(1);
  await addToQueue(3, "s3", { arena: 7 });
  expect(await idOf(4, { arena: 7, avoid: "1" })).toBe(3);
});

test("a própria entrada sai da fila e volta com a mesma hora", async () => {
  await addToQueue(1, "s1", { arena: 7 });
  const item = await takeOwnEntry(1, "s1");
  expect(JSON.parse(item).userId).toBe(1);
  expect(mockList).toHaveLength(0);
  expect(await takeOwnEntry(1, "s1")).toBeNull();
  await putBack(item);
  expect(mockList).toEqual([item]);
  expect(QUEUE_KEY).toBe("matchmaking:queue");
  // Outra conexão do mesmo jogador não é a dele.
  expect(await takeOwnEntry(1, "outra")).toBeNull();
});

test("duas buscas ao mesmo tempo não levam a mesma pessoa", async () => {
  await addToQueue(1, "s1");
  const found = await Promise.all([idOf(2), idOf(3)]);
  expect(found.filter(Boolean)).toEqual([1]);
});

test("no Suíço, só pareia com o adversário da rodada", async () => {
  await addToQueue(1, "s1", { arena: 7 });
  await addToQueue(2, "s2", { arena: 7 });
  expect(await idOf(9, { arena: 7, only: 3 })).toBeUndefined();
  expect(await idOf(9, { arena: 7, only: 2 })).toBe(2);
});
