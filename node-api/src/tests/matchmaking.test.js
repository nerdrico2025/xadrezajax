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
  getLastOpponent,
  setLastOpponents,
} = require("../socket/matchmaking");

const idOf = async (...args) => (await findOpponent(...args))?.userId;

beforeEach(() => {
  mockList.length = 0;
  mockKeys.clear();
});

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
  expect(await idOf(9, search)).toBe(1);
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
