// Desafio do dia do blog: pega o puzzle do dia do Lichess (base com licença CC0), confere a solução e grava
// src/content/blog/pt/desafios/<dia>.md. A capa sai depois, com scripts/capas.py <arquivo>.
// Uso: node scripts/desafio.mjs [AAAA-MM-DD]   (sem data: hoje, no horário de Brasília)
import { mkdir, readdir, readFile, writeFile } from 'node:fs/promises';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { Chess } from 'chess.js';
import { analisarMate, ehDesafioDeMate } from './analise-mate.mjs';

const PASTA = join(dirname(fileURLToPath(import.meta.url)), '../src/content/blog/pt/desafios');
const PECAS = { K: 'R', Q: 'D', R: 'T', B: 'B', N: 'C' };
export const sanPt = (san) => san.replace(/^[KQRBN]/, (p) => PECAS[p]).replace(/=([QRBN])/, (_, p) => `=${PECAS[p]}`);

// Do mais específico ao mais geral: o primeiro que o puzzle tiver vira a dica. [tema do Lichess, dica, texto da ideia, guia]
const TEMAS = [
  ['smotheredMate', 'O rei está cercado pelas próprias peças.', 'É um **mate sufocado**: o cavalo dá o mate porque o rei não tem para onde ir, preso pelas próprias peças.', ['mate-do-corredor', 'os mates que você precisa conhecer']],
  ['backRankMate', 'Olhe para a última fileira.', 'É um **mate do corredor**: o rei fica preso na última fileira, atrás dos próprios peões.', ['mate-do-corredor', 'o mate do corredor']],
  ['fork', 'Procure um lance que ataca 2 alvos de uma vez.', 'A ideia é o **garfo**: uma peça ataca 2 alvos ao mesmo tempo, e o adversário só salva um.', ['garfo-no-xadrez', 'o guia do garfo']],
  ['skewer', 'Há 2 peças do adversário na mesma linha.', 'A ideia é o **espeto**: a peça mais valiosa sai da frente e deixa a de trás para você capturar.', ['cravada-e-espeto', 'o guia de cravada e espeto']],
  ['pin', 'Uma peça do adversário não pode sair do lugar.', 'A ideia é a **cravada**: uma peça não pode se mover sem expor outra mais valiosa.', ['cravada-e-espeto', 'o guia de cravada e espeto']],
  ['discoveredAttack', 'Uma peça sua pode sair da frente de outra.', 'A ideia é o **ataque descoberto**: ao sair do caminho, uma peça abre a linha de ataque de outra.', ['taticas-de-xadrez', 'o guia de táticas']],
  ['doubleCheck', 'Dá para dar xeque com 2 peças ao mesmo tempo.', 'A ideia é o **xeque duplo**: com 2 peças dando xeque, só resta ao rei fugir.', ['taticas-de-xadrez', 'o guia de táticas']],
  ['deflection', 'Uma peça está sobrecarregada na defesa.', 'A ideia é o **desvio**: você tira um defensor do posto dele.', ['taticas-de-xadrez', 'o guia de táticas']],
  ['attraction', 'Puxe uma peça do adversário para uma casa ruim.', 'A ideia é a **atração**: você obriga uma peça do adversário a ir para uma casa pior.', ['taticas-de-xadrez', 'o guia de táticas']],
  ['zugzwang', 'E se o adversário não tivesse nenhum lance bom?', 'A ideia é o **zugzwang**: o adversário é obrigado a jogar, e qualquer lance piora a posição dele.', ['finais-basicos', 'o guia de finais básicos']],
  ['intermezzo', 'Antes da captura óbvia, há um lance melhor.', 'A ideia é o **lance intermediário**: antes da resposta esperada, entra uma ameaça mais forte.', ['taticas-de-xadrez', 'o guia de táticas']],
  ['capturingDefender', 'Qual peça segura a defesa do adversário?', 'A ideia é **eliminar o defensor**: sem a peça que protegia, o resto cai.', ['taticas-de-xadrez', 'o guia de táticas']],
  ['trappedPiece', 'Uma peça do adversário não tem para onde ir.', 'A ideia é a **peça presa**: ela não tem casa segura para fugir.', ['taticas-de-xadrez', 'o guia de táticas']],
  ['hangingPiece', 'Veja se alguma peça do adversário está sem defesa.', 'A ideia é capturar uma **peça solta**, sem defesa suficiente.', ['erros-de-iniciantes', 'os erros mais comuns de quem está começando']],
  ['sacrifice', 'Vale a pena entregar material.', 'A ideia é o **sacrifício**: você entrega material agora para ganhar algo maior logo depois.', ['taticas-de-xadrez', 'o guia de táticas']],
  ['promotion', 'Tem um peão querendo virar dama.', 'A ideia é a **promoção** do peão.', ['finais-basicos', 'o guia de finais básicos']],
  ['endgame', 'É um final: conte os lances com calma.', 'É um **final**: com poucas peças no tabuleiro, cada lance conta.', ['finais-basicos', 'o guia de finais básicos']],
];

// Resposta da API do Lichess -> posição, solução em SAN e conferência do mate. Lance ilegal lança erro.
export function lerPuzzle({ game, puzzle }) {
  const sans = String(game.pgn || '').trim().split(/\s+/).filter(Boolean);
  const tentar = (n) => {
    const c = new Chess();
    for (const m of sans.slice(0, n)) c.move(m);
    const fen = c.fen();
    const lances = puzzle.solution.map((u) => {
      const m = c.move({ from: u.slice(0, 2), to: u.slice(2, 4), promotion: u[4] });
      return { san: m.san, de: m.from, para: m.to, cor: m.color, captura: m.captured };
    });
    return { fen, lances, fim: c.fen(), mate: c.isCheckmate() };
  };
  // O PGN da API costuma terminar na posição do puzzle; se não, corta em initialPly + 1.
  let r;
  try { r = tentar(sans.length); } catch { r = tentar(puzzle.initialPly + 1); }
  const temas = puzzle.themes ?? [];
  const solucao = r.lances.map((l) => l.san);
  const analise = r.mate && ehDesafioDeMate(temas, solucao) ? analisarMate(r.fen, solucao) : null;
  return { ...r, id: puzzle.id, partida: game.id, temas, solucao, analise, vez: r.fen.split(' ')[1], rating: puzzle.rating };
}

/** Lances numerados: "1. Dxf7+ Rh8 2. Df8#" (ou "1... Dxf2+" quando as pretas começam). */
export function numerar(sans, vez) {
  const partes = [];
  sans.forEach((san, i) => {
    const meio = i + (vez === 'b' ? 1 : 0);
    const n = Math.floor(meio / 2) + 1;
    if (meio % 2 === 0) partes.push(`${n}.`); else if (i === 0) partes.push(`${n}...`);
    partes.push(sanPt(san));
  });
  return partes.join(' ');
}

const NOMES = { q: 'dama', r: 'torre', b: 'bispo', n: 'cavalo', p: 'peão' };
const lista = (l) => (l.length > 1 ? `${l.slice(0, -1).join(', ')} e ${l.at(-1)}` : l[0]);
/** O que cada lado captura na linha, para explicar o ganho quando não há mate. */
export function balanco(p) {
  const de = (cor) => p.lances.filter((l) => l.cor === cor && l.captura).map((l) => NOMES[l.captura]);
  const [meu, dele] = [de(p.vez), de(p.vez === 'w' ? 'b' : 'w')];
  if (!meu.length) return '';
  const [eu, ele] = p.vez === 'w' ? ['as brancas', 'as pretas'] : ['as pretas', 'as brancas'];
  return `Na sequência, ${eu} capturam ${lista(meu)}${dele.length ? `, e ${ele} capturam ${lista(dele)}` : ' sem perder nada'}.`;
}

const nivel = (r) => (r < 1300 ? 'fácil' : r < 1800 ? 'médio' : 'difícil');

/** Texto do post. `anterior`: slug do desafio de antes, se houver. */
export function montarPost(p, dia, anterior) {
  const lado = p.vez === 'w' ? 'Brancas' : 'Pretas';
  const meus = Math.ceil(p.solucao.length / 2);
  const tarefa = p.mate ? `${lado} jogam e dão mate em ${meus}` : p.temas.includes('equality') ? `${lado} jogam e empatam` : `${lado} jogam e ganham`;
  const br = dia.split('-').reverse().join('/');
  const tema = TEMAS.find(([t]) => p.temas.includes(t));
  const flip = p.vez === 'b' ? ['flip: true'] : [];
  const extra = [];
  if (p.analise?.defesas.length) {
    extra.push(`E se o adversário responder de outro jeito depois de ${sanPt(p.solucao[0])}?`, '',
      ...p.analise.defesas.slice(0, 3).map((d) => `- **${sanPt(d.resposta)}**: ${d.mate.map(sanPt).join(' ')}`), '');
  }
  if (p.analise?.tentadores.length) {
    extra.push('Xeques que parecem resolver, mas não dão mate a tempo:', '',
      ...p.analise.tentadores.map((t) => `- **${sanPt(t.lance)}**: ${sanPt(t.resposta)} e o adversário escapa.`), '');
  }
  return [
    '---',
    `title: "Desafio de xadrez de ${br}: ${tarefa.toLowerCase()}"`,
    `description: "Desafio de xadrez do dia ${br}, nível ${nivel(p.rating)}: ${tarefa.toLowerCase()}. Veja a posição, a dica e a solução comentada."`,
    'lang: pt', `key: desafio-${dia}`, `slug: desafio-de-xadrez-${dia}`, 'category: desafios', `date: ${dia}`,
    `coverFen: "${p.fen}"`, `coverFlip: ${p.vez === 'b'}`, `puzzle: "${p.id}"`, 'tags: ["desafio"]',
    '---', '',
    `<p class="resposta"><strong>${tarefa}.</strong> Qual é o primeiro lance? Pense antes de abrir a dica e a solução.</p>`, '',
    '```diagrama', `fen: ${p.fen}`, ...flip, `caption: ${tarefa}. Nível ${nivel(p.rating)}.`, '```', '',
    ...(tema ? ['<details class="abre">', '<summary>Ver a dica</summary>', '', tema[1], '', '</details>', ''] : []),
    '<details class="abre">', '<summary>Ver a solução</summary>', '',
    `**${numerar(p.solucao, p.vez)}**`, '',
    ...(tema ? [`${tema[2]} Para treinar mais esse tema, veja [${tema[3][1]}](/blog/${tema[3][0]}).`, ''] : []),
    ...(!p.mate && balanco(p) ? [balanco(p), ''] : []),
    '```diagrama', `fen: ${p.fim}`, ...flip, `arrows: ${p.lances.at(-1).de}-${p.lances.at(-1).para}`, `squares: ${p.lances.at(-1).para}`,
    `caption: Posição final, depois de ${sanPt(p.solucao.at(-1))}.`, '```', '',
    ...extra, '</details>', '',
    ...(anterior ? [`Quer mais um? Resolva [o desafio anterior](/blog/${anterior}).`, ''] : []),
    `Posição de uma partida real jogada no Lichess ([ver o desafio original](https://lichess.org/training/${p.id})).`, '',
  ].join('\n');
}

async function buscar(caminho) {
  const r = await fetch(`${process.env.LICHESS_URL || 'https://lichess.org'}/api/puzzle/${caminho}`, { headers: { accept: 'application/json' }, signal: AbortSignal.timeout(20000) });
  if (!r.ok) throw new Error(`o Lichess respondeu ${r.status}`);
  return r.json();
}

/** O puzzle do dia; se já saiu no blog ou se há mate mais rápido que a solução dele, tenta outros. */
export async function escolher(usados, pegar = buscar) {
  for (const caminho of ['daily', ...Array(5).fill('next?difficulty=normal')]) {
    try {
      const p = lerPuzzle(await pegar(caminho));
      if (usados.has(p.id)) console.log(`${p.id}: já saiu no blog`);
      else if (p.analise?.mais_curto) console.log(`${p.id}: há mate mais rápido que a solução`);
      else return p;
    } catch (e) { console.log(`${caminho}: ${e.message}`); }
  }
  throw new Error('nenhum desafio válido hoje');
}

export async function gerar(dia, { pasta = PASTA, pegar } = {}) {
  await mkdir(pasta, { recursive: true });
  const nomes = (await readdir(pasta)).filter((n) => /^\d{4}-\d{2}-\d{2}\.md$/.test(n)).sort();
  if (nomes.includes(`${dia}.md`)) return null;
  const usados = new Set();
  for (const n of nomes) usados.add((await readFile(join(pasta, n), 'utf8')).match(/^puzzle: "(\w+)"$/m)?.[1]);
  const anterior = nomes.filter((n) => n < `${dia}.md`).at(-1)?.slice(0, 10);
  const p = await escolher(usados, pegar);
  const arquivo = join(pasta, `${dia}.md`);
  await writeFile(arquivo, montarPost(p, dia, anterior && `desafio-de-xadrez-${anterior}`));
  return arquivo;
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const dia = process.argv[2] || new Date().toLocaleDateString('en-CA', { timeZone: 'America/Sao_Paulo' });
  if (!/^\d{4}-\d{2}-\d{2}$/.test(dia)) throw new Error(`data inválida: ${dia}`);
  console.log(await gerar(dia) ?? `já existe desafio de ${dia}`);
}
