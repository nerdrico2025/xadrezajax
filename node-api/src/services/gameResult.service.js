const BACKEND_URL = process.env.BACKEND_URL || "http://backend:8000";
const INTERNAL_SECRET = process.env.INTERNAL_API_SECRET || "";

// timeControlSecs define a MODALIDADE Glicko-2 no backend
// (bullet/blitz/rapid). Ele não decide mais se a partida vale rating: toda
// partida que passa por aqui é humano-vs-humano e vale, sempre — quem
// decide isso é o servidor Django, com `rated` constante do endpoint.
//
// Retorna o payload do backend (com `rated` e o `delta` de cada jogador) ou
// null se a chamada falhar — o chamador usa isso para avisar os dois lados do
// resultado do rating. Nunca lança: um erro aqui não pode derrubar o fim da
// partida.
//
// `game` carrega a PARTIDA em si (id, lances, motivo do fim, posição final,
// início). Todos os campos são opcionais no backend: uma versão deste serviço
// que não os mande continua registrando resultado e rating normalmente — é o
// que mantém node-api e Django podendo subir em ordens diferentes.
async function reportGameResult(
  whiteId,
  blackId,
  result,
  timeControlSecs = null,
  game = {}
) {
  if (!INTERNAL_SECRET) {
    console.warn("[GameResult] INTERNAL_API_SECRET não configurado, resultado não reportado.");
    return null;
  }

  try {
    const res = await fetch(`${BACKEND_URL}/api/v1/auth/game/result/`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "X-Internal-Secret": INTERNAL_SECRET,
      },
      body: JSON.stringify({
        white_id: whiteId,
        black_id: blackId,
        result,
        time_control: timeControlSecs,
        external_id: game.externalId ?? null,
        moves: game.moves ?? [],
        termination: game.termination ?? null,
        final_fen: game.finalFen ?? null,
        started_at: game.startedAt ?? null,
        arena_id: game.arenaId ?? null,
      }),
    });

    if (!res.ok) {
      const body = await res.text();
      console.error(`[GameResult] Erro ao reportar resultado: ${res.status} ${body}`);
      return null;
    }

    const data = await res.json();
    if (data.duplicate) {
      console.log(
        `[GameResult] partida ${game.externalId} já registrada — nada alterado`
      );
      return data;
    }
    console.log(
      `[GameResult] rating atualizado (${data.modality ?? "?"}) — ` +
        `brancas: ${data.white.rating} (${data.white.delta >= 0 ? "+" : ""}${data.white.delta}) ` +
        `pretas: ${data.black.rating} (${data.black.delta >= 0 ? "+" : ""}${data.black.delta})`
    );
    return data;
  } catch (err) {
    console.error("[GameResult] Falha na chamada ao backend:", err.message);
    return null;
  }
}

// Histórico de cor dos jogadores candidatos ao pareamento (Item 6). Uma
// chamada para os DOIS: o pareamento precisa dos dois ao mesmo tempo e duas
// idas ao Django dobrariam a latência do join_queue.
//
// Fail-open, igual ao canPlayGame: se o backend não responder, o pareamento
// não trava — quem chama cai no sorteio. Balancear cor é melhoria de
// experiência, não pode ser ponto único de falha do matchmaking.
async function getColorBalance(userIds) {
  if (!INTERNAL_SECRET) return null;

  try {
    const query = userIds
      .map((id) => `user_id=${encodeURIComponent(id)}`)
      .join("&");
    const res = await fetch(
      `${BACKEND_URL}/api/v1/auth/internal/color-balance/?${query}`,
      { headers: { "X-Internal-Secret": INTERNAL_SECRET } }
    );
    if (!res.ok) {
      console.error(`[ColorBalance] backend respondeu ${res.status}, sorteando`);
      return null;
    }
    const data = await res.json();
    return data.players ?? null;
  } catch (err) {
    console.error("[ColorBalance] falha na consulta, sorteando:", err.message);
    return null;
  }
}

// Gating pré-fila (RF-MON-05): consulta o Django antes de colocar o jogador
// na fila de matchmaking — o bloqueio acontece ANTES do pareamento, nunca
// depois. Fail-open: se o backend estiver indisponível (ou o segredo não
// configurado), o matchmaking não trava — a defesa em profundidade continua
// no registro do resultado.
async function canPlayGame(userId) {
  if (!INTERNAL_SECRET) return { can_play: true };

  try {
    const res = await fetch(
      `${BACKEND_URL}/api/v1/payments/internal/can-play/?user_id=${encodeURIComponent(userId)}`,
      { headers: { "X-Internal-Secret": INTERNAL_SECRET } }
    );
    if (!res.ok) {
      console.error(`[CanPlay] backend respondeu ${res.status}, liberando por segurança`);
      return { can_play: true };
    }
    return await res.json();
  } catch (err) {
    console.error("[CanPlay] falha na consulta, liberando por segurança:", err.message);
    return { can_play: true };
  }
}

// Arena do clube: inscrição, horário e tempo são do Django. Ao contrário do
// gating acima, aqui a falha BLOQUEIA: sem a resposta não há como saber o ritmo
// nem se a arena está aberta.
async function getArenaAccess(arenaId, userId) {
  try {
    const query = new URLSearchParams({ arena_id: arenaId, user_id: userId });
    const res = await fetch(
      `${BACKEND_URL}/api/v1/auth/internal/arena-access/?${query}`,
      { headers: { "X-Internal-Secret": INTERNAL_SECRET } }
    );
    if (res.ok) return await res.json();
    console.error(`[Arena] backend respondeu ${res.status}`);
  } catch (err) {
    console.error("[Arena] falha na consulta:", err.message);
  }
  return { can_play: false, detail: "Não foi possível abrir a arena. Tente de novo." };
}

// A partida do Suíço começou: ninguém mais perde por ausência. Se falhar, o
// resultado reportado no fim ainda corrige a rodada.
async function reportSwissStart(arenaId, whiteId, blackId) {
  try {
    const res = await fetch(`${BACKEND_URL}/api/v1/auth/internal/arena-access/`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "X-Internal-Secret": INTERNAL_SECRET,
      },
      body: JSON.stringify({ arena_id: arenaId, white_id: whiteId, black_id: blackId }),
    });
    if (!res.ok) console.error(`[Suíço] backend respondeu ${res.status}`);
  } catch (err) {
    console.error("[Suíço] falha ao avisar o início:", err.message);
  }
}

module.exports = {
  reportGameResult,
  canPlayGame,
  getColorBalance,
  getArenaAccess,
  reportSwissStart,
};
