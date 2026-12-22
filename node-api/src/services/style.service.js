const { Chess } = require("chess.js");

// ─────────────────────────────────────────────────────────────────────────────
// Estilo de jogo das Lendas.
//
// A força continua vindo do nível (stockfish.service). Aqui só se escolhe,
// entre os lances quase equivalentes do engine, o que mais combina com a lenda.
// ─────────────────────────────────────────────────────────────────────────────

/** Quanto, em centipawns, um lance pode ser pior que o melhor para o estilo
 *  escolhê-lo. Tal aceita mais risco: é o que permite os sacrifícios. */
const STYLE_MARGIN = { tal: 90, capablanca: 60, petrosian: 70, morphy: 60 };

/** Linhas pedidas ao engine quando há estilo: sem alternativas não há escolha. */
const STYLE_MULTIPV = 8;

const VALUE = { p: 1, n: 3, b: 3, r: 5, q: 9, k: 0 };

const squareOf = (name) => [name.charCodeAt(0) - 97, Number(name[1]) - 1];

/** Distância em lances de rei. */
function distance(a, b) {
  const [af, ar] = squareOf(a);
  const [bf, br] = squareOf(b);
  return Math.max(Math.abs(af - bf), Math.abs(ar - br));
}

/** Tudo o que os estilos olham num lance. `chess` já está depois dele. */
function describe(chess, move) {
  const enemy = chess.turn();
  const pieces = chess.board().flat().filter(Boolean);
  const count = (type) => pieces.filter((p) => p.type === type).length;
  const king = pieces.find((p) => p.type === "k" && p.color === enemy).square;
  const attackers = chess.attackers(move.to, enemy).map((s) => VALUE[chess.get(s).type]);
  const defended = chess.attackers(move.to, move.color).length > 0;
  const placed = VALUE[move.promotion ?? move.piece];
  const taken = move.captured ? VALUE[move.captured] : 0;

  // Material entregue se o adversário capturar na casa de chegada.
  let offered = 0;
  if (attackers.length > 0) {
    const back = defended ? Math.min(...attackers) : 0;
    offered = Math.max(0, placed - taken - back);
  }
  return {
    offered,
    check: chess.inCheck(),
    capture: Boolean(move.captured),
    // Troca: captura peça de valor parecido e será recapturado.
    trade: taken >= 3 && attackers.length > 0 && Math.abs(placed - taken) <= 1,
    // Oferece a troca: chega defendida numa casa que uma peça igual ataca.
    proposes: placed >= 3 && defended && Math.min(...attackers) === placed,
    castle: move.isKingsideCastle() || move.isQueensideCastle(),
    pawn: move.piece === "p",
    develops:
      (move.piece === "n" || move.piece === "b") && /[18]$/.test(move.from),
    kingMove: move.piece === "k",
    closer: move.piece === "k" ? 0 : distance(move.from, king) - distance(move.to, king),
    central: 3.5 - Math.max(...squareOf(move.to).map((n) => Math.abs(n - 3.5))),
    replies: chess.moves().length,
    opening: Number(chess.fen().split(" ")[5]) <= 12,
    endgame: count("q") === 0,
  };
}

/** Bônus de cada estilo, em centipawns. */
const SCORE = {
  // Ataca o rei, entrega material e evita trocas.
  tal: (m) =>
    m.offered * 15 + (m.check ? 30 : 0) + m.closer * 10 - (m.trade ? 40 : 0),
  // Simplifica, leva o rei ao centro no final.
  capablanca: (m) =>
    (m.trade ? 80 : 0) +
    (m.proposes && !m.capture ? 50 : 0) +
    (m.endgame && m.kingMove ? m.central * 12 : 0) +
    (m.castle ? 25 : 0) -
    m.offered * 20,
  // Tira opções do adversário e não se arrisca. Num xeque sobram poucas
  // respostas por um lance só: isso não é restringir, então vale a média.
  petrosian: (m) =>
    -(m.check ? 30 : m.replies) * 4 + (m.castle ? 30 : 0) - (m.capture ? 10 : 0) - m.offered * 20,
  // Desenvolve rápido, roca e parte para cima.
  morphy: (m) =>
    (m.opening && m.develops ? 45 : 0) +
    (m.castle ? 50 : 0) +
    (m.check ? 25 : 0) +
    (m.pawn && m.opening ? m.central * 6 : 0) +
    m.closer * 6 +
    m.offered * 6,
};

const isStyle = (style) => Object.hasOwn(SCORE, style);

/**
 * Lance da lenda entre as linhas do engine, ou `bestMove` se não houver escolha.
 * `lines` = [{ move, cp, mate }] com a melhor primeiro.
 */
function pickStyledMove(fen, bestMove, lines, style) {
  const top = lines[0];
  // Mate à vista, dos dois lados, não é hora de estilo.
  if (!top || top.mate !== null || top.cp === null) return bestMove;

  let best = null;
  for (const line of lines) {
    if (line.mate !== null || line.cp === null) continue;
    const loss = top.cp - line.cp;
    if (loss > STYLE_MARGIN[style]) continue;
    const chess = new Chess(fen);
    const move = chess.move({
      from: line.move.slice(0, 2),
      to: line.move.slice(2, 4),
      promotion: line.move[4],
    });
    const score = SCORE[style](describe(chess, move)) - loss;
    if (!best || score > best.score) best = { move: line.move, score };
  }
  return best?.move ?? bestMove;
}

module.exports = { isStyle, pickStyledMove, STYLE_MULTIPV };
