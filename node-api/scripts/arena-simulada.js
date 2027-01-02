/**
 * Arena simulada: 4 contas de teste jogam sozinhas uma arena do clube.
 *
 * Para quê: ver a arena de ponta a ponta antes de divulgar os torneios —
 * fila da arena, pareamento (sem repetir o último adversário), partidas
 * valendo e a tabela de pontos no app.
 *
 * Como usar (no container do node-api, que já tem SECRET_KEY):
 *   1. No Django: python manage.py arena_de_teste
 *      (cria a "Arena de teste" e as 4 contas, e mostra a linha abaixo)
 *   2. Aqui:      node scripts/arena-simulada.js --arena 12 --jogadores 41,42,43,44
 *   3. No fim:    python manage.py arena_de_teste --apagar
 *
 * Cada jogador entra na fila da arena, joga lances legais ao acaso e, num
 * lance sorteado entre o 30º e o 80º, abandona (2 em 3 vezes) ou propõe
 * empate, que o outro aceita. Com isso saem vitórias, derrotas, empates e,
 * às vezes, mates de verdade. Ao fim de cada partida, volta para a fila.
 * Para quando a arena termina.
 *
 * O token é assinado aqui com a SECRET_KEY, do mesmo jeito que o Django
 * assina (services/jwt.js só confere assinatura, tipo e validade): as contas
 * de teste não têm senha.
 */
const jwt = require("jsonwebtoken");
const { Chess } = require("chess.js");

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const sorteio = (min, max, rnd = Math.random) => min + Math.floor(rnd() * (max - min + 1));

function lerArgs(argv) {
  const args = {};
  for (let i = 0; i < argv.length; i++) {
    const chave = argv[i].replace(/^--/, "");
    if (argv[i].startsWith("--")) args[chave] = argv[i + 1]?.startsWith("--") ? true : argv[++i];
  }
  const arena = parseInt(args.arena, 10);
  const jogadores = String(args.jogadores || "")
    .split(",")
    .map((x) => parseInt(x, 10))
    .filter(Number.isInteger);
  if (!Number.isInteger(arena) || jogadores.length < 2) {
    throw new Error("uso: node scripts/arena-simulada.js --arena N --jogadores 1,2,3,4");
  }
  const porta = process.env.NODE_PORT || 3000;
  return { arena, jogadores, url: args.url || `http://127.0.0.1:${porta}`, minutos: parseInt(args.minutos || "180", 10) };
}

function tokenDe(userId, segredo = process.env.SECRET_KEY) {
  if (!segredo) throw new Error("SECRET_KEY não está no ambiente");
  // Mesmo formato do SimpleJWT: user_id e token_type "access".
  return jwt.sign({ user_id: String(userId), token_type: "access" }, segredo, { algorithm: "HS256", expiresIn: "4h" });
}

/** Um lance legal ao acaso; prefere o mate quando ele existe. */
function escolherLance(chess, rnd = Math.random) {
  const lances = chess.moves({ verbose: true });
  if (!lances.length) return null;
  const mate = lances.find((l) => l.san.endsWith("#"));
  const l = mate || lances[Math.floor(rnd() * lances.length)];
  return { from: l.from, to: l.to, ...(l.promotion ? { promotion: l.promotion } : {}) };
}

/** Em que lance a partida acaba sem mate, e como: abandono ou empate. */
function planoDaPartida(rnd = Math.random) {
  return { ate: sorteio(30, 80, rnd), fim: rnd() < 2 / 3 ? "abandono" : "empate" };
}

async function rodar({ arena, jogadores, url, minutos }) {
  const { io } = require("socket.io-client");
  const placar = new Map(jogadores.map((id) => [String(id), { partidas: 0, vitorias: 0, empates: 0, derrotas: 0 }]));
  const ativos = new Set(jogadores.map(String));
  const log = (...x) => console.log(new Date().toISOString().slice(11, 19), ...x);

  const jogador = (userId) => {
    const eu = String(userId);
    const socket = io(url, { auth: { token: tokenDe(eu) }, transports: ["websocket"] });
    let partida = null;

    const entrar = () => socket.emit("join_queue", { arena_id: arena });
    const minhaVez = () => partida && partida.chess.turn() === partida.cor;
    const jogar = async () => {
      if (!minhaVez()) return;
      const p = partida;
      await sleep(sorteio(300, 1500));
      if (partida !== p || !minhaVez()) return;
      if (p.chess.history().length >= p.plano.ate && !p.encerrando) {
        p.encerrando = true;
        if (p.plano.fim === "abandono") socket.emit("resign", { game_id: p.id });
        else socket.emit("offer_draw", { game_id: p.id });
        return;
      }
      const lance = escolherLance(p.chess);
      if (lance) socket.emit("make_move", { game_id: p.id, ...lance });
    };

    socket.on("connect", () => { log(`#${eu} conectou`); entrar(); });
    socket.on("connect_error", (e) => { log(`#${eu} não conectou: ${e.message}`); ativos.delete(eu); socket.close(); });
    socket.on("queued", () => log(`#${eu} na fila da arena`));
    // Partida nova ou retomada depois de uma queda de conexão.
    const comecar = (d) => {
      const cor = String(d.white.id) === eu ? "w" : "b";
      const chess = new Chess();
      try { for (const san of d.moves || []) chess.move(san); } catch { chess.load(d.fen); }
      partida = { id: d.game_id, cor, chess, plano: planoDaPartida(), encerrando: false };
      if (cor === "w" && !(d.moves || []).length) log(`partida ${d.game_id}: #${d.white.id} (brancas) x #${d.black.id} (pretas), ${d.time_control}s`);
      jogar();
    };
    socket.on("game_start", comecar);
    socket.on("game_rejoined", comecar);
    socket.on("move_made", (d) => {
      if (!partida || d.game_id !== partida.id) return;
      try { partida.chess.move(d.move.san); } catch { partida.chess = new Chess(d.fen); }
      jogar();
    });
    socket.on("move_error", (e) => {
      log(`#${eu} lance recusado: ${e.message}`);
      jogar();
    });
    socket.on("draw_offered", (d) => {
      if (partida && d.game_id === partida.id) socket.emit("accept_draw", { game_id: partida.id });
    });
    socket.on("draw_declined", () => { if (partida) { partida.plano.fim = "abandono"; partida.encerrando = false; jogar(); } });
    socket.on("game_over", async (d) => {
      if (!partida || d.game_id !== partida.id) return;
      const p = placar.get(eu);
      p.partidas++;
      if (!d.winner_id) p.empates++;
      else if (String(d.winner_id) === eu) p.vitorias++;
      else p.derrotas++;
      if (partida.cor === "w") log(`partida ${d.game_id} terminou: ${d.winner_id ? `#${d.winner_id} venceu` : "empate"} (${d.reason})`);
      partida = null;
      await sleep(sorteio(1000, 3000));
      if (ativos.has(eu)) entrar();
    });
    socket.on("error", (e) => {
      log(`#${eu}: ${e.message}`);
      if (e.code === "arena_closed" || e.code === "daily_limit_reached") {
        // Antes do início, espera; depois do fim (ou sem inscrição), para.
        if (/ainda não começou/.test(e.message || "")) return setTimeout(entrar, 15_000);
        ativos.delete(eu);
        socket.close();
      }
    });
    return socket;
  };

  const sockets = [];
  for (const id of jogadores) { sockets.push(jogador(id)); await sleep(500); }
  const limite = Date.now() + minutos * 60_000;
  while (ativos.size && Date.now() < limite) await sleep(2000);
  for (const s of sockets) s.close();

  console.log("\nResumo (pelo que os jogadores viram):");
  for (const [id, p] of placar) {
    console.log(`  #${id}: ${p.partidas} partidas, ${p.vitorias} vitórias, ${p.empates} empates, ${p.derrotas} derrotas`);
  }
  console.log("Confira no app, em Torneios, a tabela da Arena de teste.");
}

if (require.main === module) {
  let args;
  try { args = lerArgs(process.argv.slice(2)); } catch (e) { console.error(e.message); process.exit(1); }
  rodar(args).then(() => process.exit(0), (e) => { console.error(e); process.exit(1); });
}

module.exports = { lerArgs, tokenDe, escolherLance, planoDaPartida };
