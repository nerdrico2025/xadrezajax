const { Server } = require("socket.io");
const { getRedis } = require("../services/redis.service");
const { verifySocketToken } = require("./auth");
const {
  addToQueue,
  removeFromQueue,
  findOpponent,
  takeOwnEntry,
  putBack,
  getLastOpponent,
  setLastOpponents,
  getUserGame,
  renewUserGame,
  QUEUE_KEY,
  QUEUE_MAX_AGE_MS,
  REMATCH_WAIT_MS,
} = require("./matchmaking");
const {
  reportGameResult,
  canPlayGame,
  getColorBalance,
  getArenaAccess,
  reportSwissStart,
} = require("../services/gameResult.service");
const {
  createGame,
  getGame,
  getMoves,
  applyMove,
  remainingTimes,
  msUntilFlag,
  flagGame,
  resignGame,
  offerDraw,
  acceptDraw,
  declineDraw,
  updateSocket,
  createRoom,
  joinRoom,
  closeRoom,
  abandonGraceMs,
  resolveHumanTimeControl,
} = require("./gameRoom");
const { decideFirstPlaysWhite } = require("./colorBalance");
const { presenceRoom, normalizeWatchIds, getOnlineSnapshot } = require("./presence");

// Timers de carência por abandono, por usuário desconectado. Cancelados
// assim que o jogador reconecta. Processo único por design (o node-api roda
// numa instância só); se um dia escalar, a defesa contra encerramento
// duplicado continua sendo `resignGame`, que recusa partida já encerrada.
const abandonTimers = new Map();

function clearAbandonTimer(userId) {
  const key = String(userId);
  const timer = abandonTimers.get(key);
  if (timer) {
    clearTimeout(timer);
    abandonTimers.delete(key);
  }
}

// Bandeira por partida. Sem isto, o tempo só acabava quando quem estourou
// tentava jogar: parado, prendia o adversário na partida. Rearmada a cada lance
// e na reconexão, que também cobre um restart do processo.
const flagTimers = new Map();

function clearFlagTimer(gameId) {
  clearTimeout(flagTimers.get(gameId));
  flagTimers.delete(gameId);
}

async function armFlagTimer(io, gameId) {
  clearFlagTimer(gameId);
  const game = await getGame(gameId);
  const ms = game && msUntilFlag(game);
  if (ms === null) return;

  clearFlagTimer(gameId);
  flagTimers.set(
    gameId,
    setTimeout(async () => {
      flagTimers.delete(gameId);
      try {
        const result = await flagGame(gameId);
        if (!result) return;
        if (result.aborted) {
          emitAborted(io, gameId);
          return;
        }
        io.to(`game:${gameId}`).emit("game_over", {
          game_id: gameId,
          winner_id: result.winner === "white" ? result.white_id : result.black_id,
          reason: "timeout",
        });
        reportAndBroadcastRating(
          io,
          gameId,
          result.white_id,
          result.black_id,
          result.winner,
          result.time_control,
          "timeout"
        );
      } catch (err) {
        console.error("[Socket] flag error:", err);
      }
    }, ms + 50)
  );
}

/**
 * Partida em que alguém caiu no tempo sem ter feito nenhum lance: não começou
 * de verdade, então não vai para o Django (nem rating, nem histórico).
 */
function emitAborted(io, gameId) {
  io.to(`game:${gameId}`).emit("game_over", {
    game_id: gameId,
    winner_id: null,
    reason: "aborted",
  });
}

/**
 * Reporta o resultado ao Django e devolve aos DOIS jogadores o que o rating
 * fez (Item 2). O app nunca calcula delta — quem rateia é o servidor.
 *
 * Emitido DEPOIS do `game_over`, num evento separado, de propósito: o modal
 * de fim de partida não pode esperar um round-trip HTTP para aparecer. Ele
 * abre na hora e completa com o delta quando ele chega. Se a chamada falhar
 * (backend fora), nenhum evento é emitido e o modal só não mostra o número —
 * nunca mostra um número errado.
 *
 * Leva junto a PARTIDA (lances, posição final, motivo do fim, início) para o
 * Django persistir o tabuleiro, não só o extrato. `gameId` vai como
 * `external_id` e é a chave de idempotência lá: dois fins de partida
 * concorrentes reportam o mesmo id e só o primeiro conta.
 */
async function reportAndBroadcastRating(
  io,
  gameId,
  whiteId,
  blackId,
  result,
  timeControl,
  termination = null
) {
  // Leitura best-effort: o registro da partida é bônus em cima do resultado.
  // Se o Redis falhar aqui, o resultado tem de ser reportado do mesmo jeito —
  // rating e histórico não podem depender dos lances.
  let moves = [];
  let game = null;
  try {
    [moves, game] = await Promise.all([getMoves(gameId), getGame(gameId)]);
  } catch (err) {
    console.error("[GameResult] falha ao ler a partida do Redis:", err.message);
  }

  const data = await reportGameResult(whiteId, blackId, result, timeControl, {
    externalId: gameId,
    moves,
    termination,
    finalFen: game?.fen ?? null,
    startedAt: game?.created_at
      ? new Date(parseInt(game.created_at)).toISOString()
      : null,
    arenaId: game?.arena_id || null,
  });
  if (!data) return;

  // Resultado já registrado antes (fim de partida concorrente): o delta
  // verdadeiro já foi para os dois jogadores na primeira chamada. Reemitir
  // agora sobrescreveria o número certo por um delta 0 na tela deles.
  if (data.duplicate) {
    console.log(`[GameResult] resultado duplicado ignorado game=${gameId}`);
    return;
  }

  io.to(`game:${gameId}`).emit("game_rated", {
    game_id: gameId,
    rated: data.rated !== false,
    modality: data.modality ?? null,
    // Endereço da partida no Django, para a tela de análise pós-jogo. É
    // diferente do `game_id` acima (que é a chave no Redis, efêmera): este
    // sobrevive à partida e é o que o app usa em GET .../analysis/.
    game_public_id: data.game_public_id ?? null,
    players: {
      [String(whiteId)]: {
        rating: data.white.rating,
        rating_before: data.white.rating_before,
        delta: data.white.delta,
        provisional: data.white.provisional,
        xp: data.white.xp,
      },
      [String(blackId)]: {
        rating: data.black.rating,
        rating_before: data.black.rating_before,
        delta: data.black.delta,
        provisional: data.black.provisional,
        xp: data.black.xp,
      },
    },
  });
}

function buildGameStartPayload(gameId, game, moves = []) {
  const times = remainingTimes(game);
  return {
    game_id: gameId,
    fen: game.fen,
    white: { id: game.white_id, ...JSON.parse(game.white_meta || "{}") },
    black: { id: game.black_id, ...JSON.parse(game.black_meta || "{}") },
    time_control: game.time_control ? parseInt(game.time_control) : null,
    white_time_ms: times ? times.white : null,
    black_time_ms: times ? times.black : null,
    arena_id: game.arena_id ? parseInt(game.arena_id) : null,
    moves,
  };
}

function startQueueCleaner(io) {
  const INTERVAL_MS = 30_000;

  setInterval(async () => {
    const redis = getRedis();
    const all = await redis.lrange(QUEUE_KEY, 0, -1);
    const now = Date.now();

    for (const item of all) {
      let parsed;
      try { parsed = JSON.parse(item); } catch { continue; }

      // Na arena espera-se até o fim dela; no Suíço, até o prazo da rodada.
      const deadline = parsed.arenaEndsAt ?? parsed.joinedAt + QUEUE_MAX_AGE_MS;
      if (now >= deadline) {
        await redis.lrem(QUEUE_KEY, 1, item);
        const sock = io.sockets.sockets.get(parsed.socketId);
        if (sock) {
          sock.emit("queue_expired", { message: "Tempo de espera esgotado. Tente novamente." });
        }
        console.log(`[Matchmaking] removido da fila por TTL: userId=${parsed.userId}`);
      }
    }
  }, INTERVAL_MS);
}

/** Conexões abertas do jogador: mais de uma quando há duas abas. */
const socketsOf = (io, userId) =>
  [...io.sockets.sockets.values()].filter((s) => String(s.userId) === String(userId));

async function isPlaying(userId) {
  const gameId = await getUserGame(userId);
  const game = gameId ? await getGame(gameId) : null;
  return game?.status === "active";
}

// A presença (`online:{id}`, lida pelo Django na lista de amigos) expira
// sozinha se o processo cair; enquanto há conexão, é renovada antes disso.
const PRESENCE_TTL_S = 600;
const PRESENCE_RENEW_MS = 300_000;

function setupSocket(httpServer) {
  const io = new Server(httpServer, {
    cors: { origin: "*", methods: ["GET", "POST"] },
    transports: ["websocket", "polling"],
  });

  io.use(verifySocketToken);
  startQueueCleaner(io);

  io.on("connection", (socket) => {
    const { userId } = socket;
    console.log(`[Socket] user=${userId} connected socket=${socket.id}`);

    const markOnline = () =>
      getRedis().set(`online:${userId}`, socket.id, "EX", PRESENCE_TTL_S).catch(() => {});
    markOnline();
    const presenceTimer = setInterval(markOnline, PRESENCE_RENEW_MS);
    // Avisa quem está observando este usuário (Item 4, presença de amigos).
    io.to(presenceRoom(userId)).emit("friend_online", { user_id: userId });

    // Voltou dentro da carência: a partida não é encerrada por abandono.
    clearAbandonTimer(userId);

    // Rejoin active game room asynchronously — AFTER listeners are registered
    getUserGame(userId).then(async (activeGameId) => {
      const game = activeGameId ? await getGame(activeGameId) : null;
      if (game && game.status === "active") {
        socket.join(`game:${activeGameId}`);
        await updateSocket(activeGameId, userId, socket.id);
        // Reconectar renova o ponteiro de recuperação — quem passou por uma
        // queda é justamente quem mais precisa que ele sobreviva.
        await renewUserGame(userId);
        socket.emit("game_rejoined", buildGameStartPayload(activeGameId, game, await getMoves(activeGameId)));
        socket.to(`game:${activeGameId}`).emit("opponent_reconnected");
        if (!flagTimers.has(activeGameId)) await armFlagTimer(io, activeGameId);
      } else {
        // Quem caiu no meio de uma partida descobre aqui que ela já terminou.
        socket.emit("no_active_game");
      }
    }).catch((err) => console.error("[Socket] rejoin error:", err));

    // ── MATCHMAKING ──────────────────────────────────────────────────────
    socket.on("join_queue", async (data = {}) => {
      const meta = typeof data === "object" ? data : {};
      // Tempo pedido pelo cliente = preferência salva em Ajustes. Só entra se
      // estiver na lista de tempos humanos; qualquer outra coisa vira o
      // default. A busca rápida continua sendo UM TOQUE — nada é perguntado
      // aqui, e não há toggle de "valer rating" (partida humana sempre vale).
      let requestedTimeControl = resolveHumanTimeControl(meta.time_control);
      let arena = null;
      let arenaEndsAt;
      let swiss = null;
      try {
        const existing = await getUserGame(userId);
        if (existing) {
          const game = await getGame(existing);
          if (game && game.status === "active") {
            socket.emit("error", { message: "Você já está em uma partida" });
            return;
          }
        }

        // Gating do plano Grátis (RF-MON-05): bloqueia ANTES de entrar na
        // fila — nunca depois do pareamento. Salas privadas (não-rateadas)
        // não passam por aqui e seguem livres.
        // Arena: o ritmo é o dela e só pareia com quem está nela.
        if (meta.arena_id) {
          const arenaAccess = await getArenaAccess(meta.arena_id, userId);
          if (!arenaAccess.can_play) {
            socket.emit("error", { message: arenaAccess.detail, code: "arena_closed" });
            return;
          }
          arena = parseInt(meta.arena_id);
          arenaEndsAt = arenaAccess.ends_at_ms;
          if (arenaAccess.opponent_id) swiss = arenaAccess;
          requestedTimeControl = resolveHumanTimeControl(arenaAccess.time_control);
        }

        const access = await canPlayGame(userId);
        if (access.can_play === false) {
          socket.emit("error", {
            message:
              "Limite diário de partidas do plano Grátis atingido. " +
              "Assine o Premium para jogar sem limites.",
            code: "daily_limit_reached",
          });
          return;
        }

        const search = {
          arena,
          avoid: arena && !swiss && (await getLastOpponent(arena, userId)),
          only: swiss?.opponent_id,
        };
        // Skip opponents whose socket disconnected while in the queue
        const findConnected = async () => {
          let found = await findOpponent(userId, search);
          while (found && !io.sockets.sockets.get(found.socketId)) {
            console.log(`[Matchmaking] descartando oponente desconectado userId=${found.userId}`);
            found = await findOpponent(userId, search);
          }
          return found;
        };

        const startGame = async (opponent) => {
          const opponentSocket = io.sockets.sockets.get(opponent.socketId);

          // Vale o tempo de quem JÁ ESTAVA na fila, não o de quem acabou de
          // chegar. Com um só pareamento possível entre duas preferências
          // diferentes, alguém tem que ceder; quem esperou mais tempo é o
          // critério menos arbitrário — e é determinístico, decidido no
          // servidor. (Filas separadas por tempo seriam o "certo" de um app
          // grande, mas com a base atual ninguém pareava.)
          const timeControl = resolveHumanTimeControl(
            opponent.time_control ?? requestedTimeControl
          );

          // Cor balanceada pelo histórico do PAR, não sorteada por partida. No
          // Suíço ela já vem no emparceiramento.
          const balance = swiss ? null : await getColorBalance([userId, opponent.userId]);
          const meIsWhite = swiss
            ? swiss.white
            : decideFirstPlaysWhite(balance, userId, opponent.userId);

          const white = meIsWhite
            ? { userId, socketId: socket.id, meta }
            : { userId: opponent.userId, socketId: opponent.socketId, meta: opponent };
          const black = meIsWhite
            ? { userId: opponent.userId, socketId: opponent.socketId, meta: opponent }
            : { userId, socketId: socket.id, meta };

          const gameId = await createGame(white, black, timeControl, arena);
          if (swiss) await reportSwissStart(arena, white.userId, black.userId);
          else if (arena) await setLastOpponents(arena, userId, opponent.userId);
          const game = await getGame(gameId);
          const payload = buildGameStartPayload(gameId, game);

          socket.join(`game:${gameId}`);
          opponentSocket.join(`game:${gameId}`);

          io.to(`game:${gameId}`).emit("game_start", payload);
          console.log(
            `[Socket] game_start id=${gameId} white=${white.userId} ` +
              `black=${black.userId} tc=${timeControl} ` +
              `cor=${swiss ? "do Suíço" : balance ? "balanceada" : "sorteada"}`
          );
        };

        const opponent = await findConnected();
        if (opponent) {
          await startGame(opponent);
        } else {
          // O tempo pedido viaja com a entrada na fila: é ele que vale quando
          // alguém parear com este jogador (ver acima).
          await addToQueue(userId, socket.id, {
            ...meta,
            time_control: requestedTimeControl,
            arena,
            arenaEndsAt,
          });
          socket.emit("queued", { message: "Procurando oponente..." });

          // Na arena, o último adversário só vale como revanche depois de
          // REMATCH_WAIT_MS na fila (ver findOpponent). Se ninguém mais
          // chegar, ninguém chamaria a busca de novo: então ela é refeita
          // quando a espera acaba. Dos dois, quem esperou o bastante pareia.
          if (search.avoid) {
            setTimeout(async () => {
              try {
                if (!socket.connected) return;
                if (arenaEndsAt && Date.now() >= arenaEndsAt) return;
                const mine = await takeOwnEntry(userId, socket.id);
                if (!mine) return; // já pareou, desistiu ou caiu
                const late = await findConnected();
                if (late) await startGame(late);
                else await putBack(mine);
              } catch (err) {
                console.error("[Socket] rematch retry error:", err);
              }
            }, REMATCH_WAIT_MS + 1000);
          }
        }
      } catch (err) {
        console.error("[Socket] join_queue error:", err);
        socket.emit("error", { message: "Erro ao entrar na fila" });
      }
    });

    socket.on("leave_queue", async () => {
      try {
        await removeFromQueue(userId);
        socket.emit("queue_left");
      } catch (err) {
        console.error("[Socket] leave_queue error:", err);
      }
    });

    // ── PRIVATE ROOM ─────────────────────────────────────────────────────
    // `meta.color` e `meta.time_control` são a escolha explícita do anfitrião
    // (Item 5). Normalizados dentro do createRoom — o cliente sugere, o
    // servidor decide. Não há opção de "valer rating": partida humana sempre
    // vale, e "amistosa" deixou de existir como categoria.
    socket.on("create_room", async (meta = {}) => {
      try {
        const code = await createRoom(userId, socket.id, meta, {
          hostColor: meta.color,
          timeControl: meta.time_control,
        });
        socket.emit("room_created", { code });
      } catch (err) {
        console.error("[Socket] create_room error:", err);
        socket.emit("error", { message: "Erro ao criar sala" });
      }
    });

    // Teardown do convite — passo RECUSAR/SAIR do handshake (ver
    // gameRoom.closeRoom). Um único par de eventos (close_room → room_closed)
    // serve ao criador que cancela e ao convidado que recusa; o `reason` é
    // derivado do papel no servidor, nunca aceito do cliente.
    socket.on("close_room", async ({ code } = {}) => {
      try {
        if (!code) return;
        const normalized = String(code).toUpperCase();
        const result = await closeRoom(normalized, userId);
        if (result.error) {
          socket.emit("error", { message: result.error });
          return;
        }

        const payload = {
          code: normalized,
          reason: result.reason,
          by_id: String(userId),
        };

        // Quem fechou sempre recebe a confirmação — inclusive quando a sala
        // já tinha expirado. É o que destrava a tela dele sem depender do
        // estado do Redis.
        socket.emit("room_closed", payload);

        if (result.notifyUserId) {
          for (const s of socketsOf(io, result.notifyUserId)) s.emit("room_closed", payload);
        }

        console.log(
          `[Socket] room_closed code=${normalized} reason=${result.reason} by=${userId}`
        );
      } catch (err) {
        console.error("[Socket] close_room error:", err);
      }
    });

    socket.on("join_room", async ({ code, meta = {} }) => {
      try {
        if (!code) {
          socket.emit("error", { message: "Código de sala inválido" });
          return;
        }
        const normalized = String(code).toUpperCase();
        if (await isPlaying(userId)) {
          socket.emit("error", { message: "Você já está em uma partida" });
          return;
        }
        // O convite vale 10 min: quem convidou pode ter saído ou começado outra
        // partida, e o relógio correria contra uma cadeira vazia.
        const { creator_id: creatorId } = await getRedis().hgetall(`room:${normalized}`);
        const creatorGone =
          creatorId && (!socketsOf(io, creatorId).length || (await isPlaying(creatorId)));
        if (creatorGone) {
          await closeRoom(normalized, creatorId);
          socket.emit("error", { message: "Quem convidou não está mais disponível" });
          return;
        }

        const result = await joinRoom(normalized, userId, socket.id, meta);
        if (result.error) {
          socket.emit("error", { message: result.error });
          return;
        }

        const { gameId, white, black } = result;
        await Promise.all([white, black].map((player) => removeFromQueue(player.userId)));
        const game = await getGame(gameId);
        const payload = buildGameStartPayload(gameId, game);

        socket.join(`game:${gameId}`);

        // O convite some das outras abas de quem aceitou.
        for (const s of socketsOf(io, userId)) {
          if (s !== socket) s.emit("room_closed", { code: normalized, reason: "accepted" });
        }

        const creator = String(white.userId) === String(userId) ? black : white;
        // Reconectou desde o convite: a conexão gravada na sala não existe mais.
        const creatorSocket =
          io.sockets.sockets.get(creator.socketId) ?? socketsOf(io, creator.userId)[0];
        if (creatorSocket) creatorSocket.join(`game:${gameId}`);

        io.to(`game:${gameId}`).emit("game_start", payload);
        console.log(`[Socket] game_start (room) id=${gameId}`);
      } catch (err) {
        console.error("[Socket] join_room error:", err);
        socket.emit("error", { message: "Erro ao entrar na sala" });
      }
    });

    // ── GAMEPLAY ─────────────────────────────────────────────────────────
    socket.on("make_move", async ({ game_id, from, to, promotion }) => {
      try {
        if (!game_id || !from || !to) {
          socket.emit("move_error", { message: "Dados de movimento inválidos" });
          return;
        }

        const result = await applyMove(game_id, userId, from, to, promotion);
        if (result.error) {
          socket.emit("move_error", { message: result.error });
          return;
        }

        // Timeout during move check
        if (result.timeout && result.aborted) {
          emitAborted(io, game_id);
          return;
        }
        if (result.timeout) {
          const winnerId = result.loser === "white" ? result.black_id : result.white_id;
          io.to(`game:${game_id}`).emit("game_over", {
            game_id,
            winner_id: winnerId,
            reason: "timeout",
          });
          reportAndBroadcastRating(
            io,
            game_id,
            result.white_id,
            result.black_id,
            result.loser === "white" ? "black" : "white",
            result.time_control,
            "timeout"
          );
          return;
        }

        io.to(`game:${game_id}`).emit("move_made", {
          game_id,
          ...result,
          white_time_ms: result.white_time_ms,
          black_time_ms: result.black_time_ms,
        });

        await armFlagTimer(io, game_id);

        if (result.gameOver) {
          const game = await getGame(game_id);
          const winnerId =
            result.gameOver.winner === "white" ? game?.white_id : game?.black_id;

          io.to(`game:${game_id}`).emit("game_over", {
            game_id,
            winner_id: winnerId ?? null,
            reason: result.gameOver.reason,
          });

          if (game) {
            const resultStr = result.gameOver.winner === "white" ? "white"
              : result.gameOver.winner === "black" ? "black"
              : "draw";
            reportAndBroadcastRating(
              io,
              game_id,
              game.white_id,
              game.black_id,
              resultStr,
              game.time_control ? parseInt(game.time_control) : null,
              result.gameOver.reason
            );
          }
        }
      } catch (err) {
        console.error("[Socket] make_move error:", err);
        socket.emit("move_error", { message: "Erro interno" });
      }
    });

    socket.on("resign", async ({ game_id }) => {
      try {
        if (!game_id) return;
        const result = await resignGame(game_id, userId);
        if (result.error) {
          socket.emit("error", { message: result.error });
          return;
        }

        const winnerId =
          result.winner === "white" ? result.white_id : result.black_id;
        io.to(`game:${game_id}`).emit("game_over", {
          game_id,
          winner_id: winnerId,
          reason: "resign",
        });

        reportAndBroadcastRating(
          io,
          game_id,
          result.white_id,
          result.black_id,
          result.winner,
          result.time_control,
          "resign"
        );
      } catch (err) {
        console.error("[Socket] resign error:", err);
      }
    });

    socket.on("offer_draw", async ({ game_id }) => {
      try {
        if (!game_id) return;
        const result = await offerDraw(game_id, userId);
        if (result.error) {
          socket.emit("error", { message: result.error });
          return;
        }

        // Só o oponente recebe a proposta (socket.to exclui o remetente)
        socket.to(`game:${game_id}`).emit("draw_offered", {
          game_id,
          from_id: String(userId),
        });
        console.log(`[Socket] draw_offered game=${game_id} from=${userId}`);
      } catch (err) {
        console.error("[Socket] offer_draw error:", err);
      }
    });

    socket.on("accept_draw", async ({ game_id }) => {
      try {
        if (!game_id) return;
        const result = await acceptDraw(game_id, userId);
        if (result.error) {
          socket.emit("error", { message: result.error });
          return;
        }

        io.to(`game:${game_id}`).emit("game_over", {
          game_id,
          winner_id: null,
          reason: "agreement",
        });

        reportAndBroadcastRating(
          io,
          game_id,
          result.white_id,
          result.black_id,
          "draw",
          result.time_control,
          "agreement"
        );
        console.log(`[Socket] draw accepted game=${game_id} by=${userId}`);
      } catch (err) {
        console.error("[Socket] accept_draw error:", err);
      }
    });

    socket.on("decline_draw", async ({ game_id }) => {
      try {
        if (!game_id) return;
        const result = await declineDraw(game_id, userId);
        if (result.error) return;

        socket.to(`game:${game_id}`).emit("draw_declined", {
          game_id,
          declined_by: String(userId),
        });
        console.log(`[Socket] draw declined game=${game_id} by=${userId}`);
      } catch (err) {
        console.error("[Socket] decline_draw error:", err);
      }
    });

    // ── FRIEND INVITE ────────────────────────────────────────────────────
    socket.on("invite_friend", async ({ to_user_id, meta = {} }) => {
      try {
        if (!to_user_id) return;

        // Resolve o destinatário ANTES de criar a sala: criar primeiro
        // deixava sala órfã no Redis (10 min) sempre que o amigo estava
        // offline, e a tela de quem convidou travava em "aguardando entrar".
        if (!socketsOf(io, to_user_id).length) {
          socket.emit("invite_error", { message: "Amigo não está online" });
          return;
        }
        if (await isPlaying(to_user_id)) {
          socket.emit("invite_error", { message: "Seu amigo está em uma partida" });
          return;
        }

        // `inviteeId` fica gravado na sala para que o teardown (close_room)
        // saiba a quem avisar se o convite for cancelado — sem isso o
        // convidado ficaria com o convite válido na tela e ainda conseguiria
        // entrar numa sala já abandonada.
        const code = await createRoom(userId, socket.id, meta, {
          inviteeId: to_user_id,
          // Escolha explícita do anfitrião no convite (Item 5): ele pega
          // brancas ou pretas, o convidado recebe a outra.
          hostColor: meta.color,
          timeControl: meta.time_control,
        });

        // Corrida estreita: o amigo pode cair entre a checagem e o envio.
        // Desfaz a sala pelo mesmo teardown da #85 em vez de deixá-la órfã.
        const targets = socketsOf(io, to_user_id);
        if (!targets.length) {
          await closeRoom(code, userId);
          socket.emit("invite_error", { message: "Amigo não está online" });
          return;
        }

        socket.emit("room_created", { code });

        const fromName = meta.username || meta.full_name || `Usuário ${userId}`;
        const room = await getRedis().hgetall(`room:${code}`);
        const invitation = {
          from_id: userId,
          from_name: fromName,
          room_code: code,
          // O convite diz ao convidado o que já foi decidido: quanto tempo e
          // que cor sobrou para ele (o inverso da escolha do anfitrião). Vem
          // da sala, já normalizado — não do que o convidante mandou.
          time_control: room.time_control ? parseInt(room.time_control) : null,
          your_color: room.host_color === "w" ? "b" : room.host_color === "b" ? "w" : null,
        };
        for (const s of targets) s.emit("friend_invitation", invitation);
        console.log(`[Socket] invite_friend from=${userId} to=${to_user_id} code=${code}`);
      } catch (err) {
        console.error("[Socket] invite_friend error:", err);
        socket.emit("error", { message: "Erro ao enviar convite" });
      }
    });

    // ── PRESENÇA DE AMIGOS (Item 4) ──────────────────────────────────────
    // O cliente manda os IDs que quer observar (os amigos que já buscou via
    // REST) — não valida amizade aqui, mesmo tradeoff de `invite_friend`
    // acima (o node-api não tem acesso ao Postgres do Django para checar).
    socket.on("watch_presence", async ({ user_ids } = {}) => {
      const ids = normalizeWatchIds(user_ids);

      // Troca a assinatura: sai das salas antigas antes de entrar nas novas
      // (senão uma tela que reabre com uma lista menor de amigos continuaria
      // recebendo eventos de quem não está mais na lista).
      for (const id of socket.data.watchedPresenceIds ?? []) {
        socket.leave(presenceRoom(id));
      }
      for (const id of ids) {
        socket.join(presenceRoom(id));
      }
      socket.data.watchedPresenceIds = ids;

      try {
        const onlineIds = await getOnlineSnapshot(ids);
        socket.emit("presence_snapshot", { online_ids: onlineIds });
      } catch (err) {
        console.error("[Socket] watch_presence snapshot error:", err);
      }
    });

    // ── DISCONNECT ───────────────────────────────────────────────────────
    socket.on("disconnect", async () => {
      console.log(`[Socket] user=${userId} disconnected`);
      clearInterval(presenceTimer);
      // Outra conexão do mesmo jogador segue viva (segunda aba, ou a antiga
      // caindo depois da nova): ele não saiu, então nada de abandono.
      if (socketsOf(io, userId).length) return;
      try {
        getRedis().del(`online:${userId}`).catch(() => {});
        io.to(presenceRoom(userId)).emit("friend_offline", { user_id: userId });
        await removeFromQueue(userId);
        const gameId = await getUserGame(userId);
        if (!gameId) return;

        const game = await getGame(gameId);
        if (!game || game.status !== "active") return;

        // Carência para reconectar. Esgotada, a partida encerra com derrota
        // por abandono — com "toda partida humana vale rating", fechar o app
        // não pode ser rota de fuga para quem está perdendo. O limite é do
        // servidor e nunca excede o relógio de quem caiu (ver abandonGraceMs).
        const graceMs = abandonGraceMs(game, userId);

        io.to(`game:${gameId}`).emit("opponent_disconnected", {
          game_id: gameId,
          message: "Oponente desconectou. Aguardando reconexão...",
          grace_ms: graceMs,
        });

        clearAbandonTimer(userId);
        abandonTimers.set(
          String(userId),
          setTimeout(async () => {
            abandonTimers.delete(String(userId));
            try {
              // Mesma via de encerramento da desistência — quem sai da
              // partida perde, tenha clicado em "Desistir" ou sumido.
              // `resignGame` recusa partida já encerrada, então uma corrida
              // com outro fim de jogo não gera resultado duplicado.
              const result = await resignGame(gameId, userId);
              if (result.error) return;

              const winnerId =
                result.winner === "white" ? result.white_id : result.black_id;
              io.to(`game:${gameId}`).emit("game_over", {
                game_id: gameId,
                winner_id: winnerId,
                reason: "abandon",
              });
              reportAndBroadcastRating(
                io,
                gameId,
                result.white_id,
                result.black_id,
                result.winner,
                result.time_control,
                "abandon"
              );
              console.log(
                `[Socket] abandono game=${gameId} por=${userId} apos=${graceMs}ms`
              );
            } catch (err) {
              console.error("[Socket] abandon error:", err);
            }
          }, graceMs)
        );
      } catch (err) {
        console.error("[Socket] disconnect cleanup error:", err);
      }
    });
  });

  return io;
}

module.exports = { setupSocket };
