const { getRedis } = require("../services/redis.service");
const { GAME_TTL } = require("./ttl");

const QUEUE_KEY = "matchmaking:queue";
const USER_GAME_PREFIX = "user:game:";
const QUEUE_MAX_AGE_MS = 120_000; // 2 min

async function addToQueue(userId, socketId, meta = {}) {
  const redis = getRedis();
  const entry = JSON.stringify({ userId, socketId, ...meta, joinedAt: Date.now() });
  await redis.lpush(QUEUE_KEY, entry);
}

async function removeFromQueue(userId) {
  const redis = getRedis();
  const all = await redis.lrange(QUEUE_KEY, 0, -1);
  for (const item of all) {
    const parsed = JSON.parse(item);
    if (parsed.userId === userId) {
      await redis.lrem(QUEUE_KEY, 1, item);
      return true;
    }
  }
  return false;
}

/**
 * Tira da fila quem espera há mais tempo pela mesma busca: a rápida
 * (`arena` null) ou uma arena. Numa arena, `avoid` é o último adversário, que
 * só volta a ser pareado se não houver outro esperando. No Suíço, só serve o
 * adversário da rodada, `only`.
 */
async function findOpponent(userId, { arena = null, avoid = null, only = null } = {}) {
  const redis = getRedis();
  const waiting = (await redis.lrange(QUEUE_KEY, 0, -1))
    .reverse() // lpush: o mais antigo é o último.
    .map((item) => ({ item, entry: JSON.parse(item) }))
    .filter(
      ({ entry }) =>
        String(entry.userId) !== String(userId) &&
        (entry.arena ?? null) === arena &&
        (only === null || String(entry.userId) === String(only))
    );
  const isAvoided = ({ entry }) => avoid !== null && String(entry.userId) === String(avoid);
  const ordered = [
    ...waiting.filter((w) => !isAvoided(w)),
    ...waiting.filter(isAvoided),
  ];
  for (const { item, entry } of ordered) {
    // Só fica com o adversário quem de fato o removeu: duas buscas ao mesmo
    // tempo não levam a mesma pessoa.
    if (await redis.lrem(QUEUE_KEY, 1, item)) return entry;
  }
  return null;
}

/** Último adversário na arena. */
const lastOpponentKey = (arena, userId) => `arena:${arena}:last:${userId}`;

async function getLastOpponent(arena, userId) {
  return getRedis().get(lastOpponentKey(arena, userId));
}

async function setLastOpponents(arena, firstId, secondId) {
  const redis = getRedis();
  await redis.set(lastOpponentKey(arena, firstId), String(secondId), "EX", GAME_TTL);
  await redis.set(lastOpponentKey(arena, secondId), String(firstId), "EX", GAME_TTL);
}

async function setUserGame(userId, gameId) {
  const redis = getRedis();
  if (gameId) {
    // Mesma janela da partida (ver ttl.js) — nunca menor, ou o reconnect
    // deixa de achar uma partida que ainda existe.
    await redis.set(`${USER_GAME_PREFIX}${userId}`, gameId, "EX", GAME_TTL);
  } else {
    await redis.del(`${USER_GAME_PREFIX}${userId}`);
  }
}

/** Renova o ponteiro de recuperação junto com a partida. Chamado no mesmo
 * ponto em que a partida é renovada (a cada lance) e no rejoin — sem isso o
 * ponteiro vence sozinho e o jogador perde a capacidade de reconectar. */
async function renewUserGame(userId) {
  const redis = getRedis();
  await redis.expire(`${USER_GAME_PREFIX}${userId}`, GAME_TTL);
}

async function getUserGame(userId) {
  const redis = getRedis();
  return redis.get(`${USER_GAME_PREFIX}${userId}`);
}

module.exports = {
  addToQueue,
  removeFromQueue,
  findOpponent,
  getLastOpponent,
  setLastOpponents,
  setUserGame,
  renewUserGame,
  getUserGame,
  QUEUE_KEY,
  QUEUE_MAX_AGE_MS,
};
