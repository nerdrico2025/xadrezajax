// Desenha um tabuleiro em SVG a partir de uma posição FEN, com as cores e as
// peças do app AJAX (web/src/styles/tokens.css e web/src/assets/pieces).
// Usado pelo plugin de Markdown (blocos ```diagrama) e pelos componentes.

export const BOARD = {
  light: '#efd9b2',
  dark: '#b28761',
  markLight: '#f3e38a',
  markDark: '#d2b554',
  arrow: '#1B5F7A',
  coord: '#5b4632',
};

const FILES = 'abcdefgh';
const SQ = 50;
const PAD = 18;

function parseFen(fen) {
  const rows = fen.trim().split(/\s+/)[0].split('/');
  if (rows.length !== 8) throw new Error(`FEN inválida: ${fen}`);
  const pieces = [];
  rows.forEach((row, r) => {
    let f = 0;
    for (const ch of row) {
      if (/\d/.test(ch)) f += Number(ch);
      else {
        const color = ch === ch.toUpperCase() ? 'w' : 'b';
        pieces.push({ file: f, rank: 7 - r, code: color + ch.toLowerCase() });
        f += 1;
      }
    }
    if (f !== 8) throw new Error(`FEN inválida na linha ${r + 1}: ${fen}`);
  });
  return pieces;
}

function sqXY(name, flip) {
  const f = FILES.indexOf(name[0]);
  const r = Number(name[1]) - 1;
  if (f < 0 || r < 0 || r > 7) throw new Error(`Casa inválida: ${name}`);
  const col = flip ? 7 - f : f;
  const row = flip ? r : 7 - r;
  return { x: PAD + col * SQ, y: row * SQ, f, r };
}

function esc(s) {
  return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}

/**
 * @param {{fen:string, arrows?:string[], squares?:string[], caption?:string, flip?:boolean, base?:string}} o
 */
export function diagramaSVG(o) {
  const flip = !!o.flip;
  const base = o.base ?? '';
  const pieces = parseFen(o.fen);
  const marks = new Set((o.squares ?? []).map((s) => s.trim()).filter(Boolean));
  const W = PAD + SQ * 8;
  const H = SQ * 8 + PAD;
  let out = '';
  for (let row = 0; row < 8; row++) {
    for (let col = 0; col < 8; col++) {
      const f = flip ? 7 - col : col;
      const r = flip ? row : 7 - row;
      const lightSq = (f + r) % 2 === 1;
      const name = FILES[f] + (r + 1);
      const fill = marks.has(name) ? (lightSq ? BOARD.markLight : BOARD.markDark) : lightSq ? BOARD.light : BOARD.dark;
      out += `<rect x="${PAD + col * SQ}" y="${row * SQ}" width="${SQ}" height="${SQ}" fill="${fill}"/>`;
    }
  }
  for (let i = 0; i < 8; i++) {
    const file = flip ? FILES[7 - i] : FILES[i];
    const rank = flip ? i + 1 : 8 - i;
    out += `<text x="${PAD + i * SQ + SQ / 2}" y="${SQ * 8 + 13}" text-anchor="middle" font-size="11" fill="${BOARD.coord}">${file}</text>`;
    out += `<text x="${PAD / 2}" y="${i * SQ + SQ / 2 + 4}" text-anchor="middle" font-size="11" fill="${BOARD.coord}">${rank}</text>`;
  }
  for (const p of pieces) {
    const col = flip ? 7 - p.file : p.file;
    const row = flip ? p.rank : 7 - p.rank;
    out += `<image href="${base}/pieces/${p.code}.webp" x="${PAD + col * SQ + 2}" y="${row * SQ + 2}" width="${SQ - 4}" height="${SQ - 4}"/>`;
  }
  const arrows = (o.arrows ?? []).map((a) => a.trim()).filter(Boolean);
  if (arrows.length) {
    out += `<defs><marker id="ponta" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="3.2" markerHeight="3.2" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" fill="${BOARD.arrow}"/></marker></defs>`;
    for (const a of arrows) {
      const [from, to] = a.split('-');
      const A = sqXY(from, flip);
      const B = sqXY(to, flip);
      const x1 = A.x + SQ / 2, y1 = A.y + SQ / 2, x2 = B.x + SQ / 2, y2 = B.y + SQ / 2;
      const len = Math.hypot(x2 - x1, y2 - y1);
      const k = (len - 14) / len;
      out += `<line x1="${x1}" y1="${y1}" x2="${x1 + (x2 - x1) * k}" y2="${y1 + (y2 - y1) * k}" stroke="${BOARD.arrow}" stroke-width="9" stroke-linecap="round" opacity="0.85" marker-end="url(#ponta)"/>`;
    }
  }
  const label = esc(o.caption ?? 'Diagrama de xadrez');
  const svg = `<svg class="diagrama-svg" viewBox="0 0 ${W} ${H}" role="img" aria-label="${label}" xmlns="http://www.w3.org/2000/svg" font-family="Inter, system-ui, sans-serif">${out}</svg>`;
  const cap = o.caption ? `<figcaption>${esc(o.caption)}</figcaption>` : '';
  return `<figure class="diagrama">${svg}${cap}</figure>`;
}

/** Lê o bloco de texto ```diagrama (linhas "chave: valor"). */
export function lerBlocoDiagrama(texto) {
  const o = {};
  for (const linha of texto.split('\n')) {
    const m = linha.match(/^\s*(\w+)\s*:\s*(.*)$/);
    if (!m) continue;
    const [, k, v] = m;
    if (k === 'fen') o.fen = v;
    else if (k === 'arrows' || k === 'setas') o.arrows = v.split(',');
    else if (k === 'squares' || k === 'casas') o.squares = v.split(',');
    else if (k === 'caption' || k === 'legenda') o.caption = v;
    else if (k === 'flip') o.flip = v.trim() === 'true';
  }
  if (!o.fen) throw new Error('Bloco diagrama sem fen');
  return o;
}
