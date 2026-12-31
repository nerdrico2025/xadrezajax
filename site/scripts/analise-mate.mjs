// Confere desafios de mate com busca exata (sem motor externo): o mate mais curto, as outras defesas do adversário e os
// lances tentadores que falham. Serve para o vídeo mostrar a melhor solução e responder às dúvidas mais comuns nos comentários.
// Só roda em desafios de mate, com um teto de posições: se passar do teto, devolve o que já conferiu.
import {Chess} from 'chess.js';

const TETO = Number(process.env.ANALISE_TETO || 50000);
class Teto extends Error {}
const jogar = (c, m) => c.move({from: m.from, to: m.to, promotion: m.promotion});

// Lances do lado que joga, xeques primeiro (o mate quase sempre começa com xeque).
const ordenados = (c) => c.moves({verbose: true}).sort((a, b) => (/[+#]/.test(b.san) ? 1 : 0) - (/[+#]/.test(a.san) ? 1 : 0));

// Lista de SAN de um mate em até n lances do lado que joga, ou null. `conta` limita o trabalho.
function mateEm(c, n, conta) {
  for (const m of ordenados(c)) {
    if (++conta.n > TETO) throw new Teto();
    jogar(c, m);
    if (c.isCheckmate()) { c.undo(); return [m.san]; }
    if (n > 1 && !c.isGameOver()) {
      let linha = null;
      let ok = true;
      for (const r of c.moves({verbose: true})) {
        jogar(c, r);
        const sub = mateEm(c, n - 1, conta);
        c.undo();
        if (!sub) { ok = false; break; }
        // Mostra a defesa que mais resiste.
        if (!linha || sub.length + 1 > linha.length) linha = [r.san, ...sub];
      }
      if (ok && linha) { c.undo(); return [m.san, ...linha]; }
    }
    c.undo();
  }
  return null;
}

// O mais curto, de 1 até n: {lances, linha} ou null.
function maisCurto(c, n, conta) {
  for (let k = 1; k <= n; k++) {
    const linha = mateEm(c, k, conta);
    if (linha) return {lances: k, linha};
  }
  return null;
}

export const ehDesafioDeMate = (temas = [], solucao = []) =>
  temas.some((t) => /^mate(In\d)?$/i.test(t)) || /#$/.test(solucao[solucao.length - 1] || '');

// fen: posição do desafio (lado que joga = quem resolve). solucao: lances SAN do Lichess.
export function analisarMate(fen, solucao) {
  const conta = {n: 0};
  const lances = Math.ceil(solucao.length / 2);
  const out = {mate_em: lances, mais_curto: null, defesas: [], tentadores: [], completa: false};
  const c = new Chess(fen);
  try {
    const curto = maisCurto(c, lances, conta);
    if (curto && curto.lances < lances) out.mais_curto = curto.linha;

    // Outras respostas do adversário ao primeiro lance da solução.
    if (solucao.length > 1) {
      c.move(solucao[0]);
      for (const r of c.moves({verbose: true})) {
        if (r.san === solucao[1]) continue;
        jogar(c, r);
        const l = c.isGameOver() ? null : maisCurto(c, lances - 1, conta);
        c.undo();
        if (l) out.defesas.push({resposta: r.san, mate: l.linha});
        if (out.defesas.length >= 4) break;
      }
      c.undo();
    }

    // Xeques que parecem resolver mas não dão mate no mesmo número de lances: o que o adversário responde.
    for (const m of ordenados(c)) {
      if (m.san === solucao[0] || !/\+/.test(m.san)) continue;
      jogar(c, m);
      let refutacao = null;
      for (const r of c.moves({verbose: true})) {
        jogar(c, r);
        const l = lances > 1 ? mateEm(c, lances - 1, conta) : null;
        c.undo();
        if (!l) { refutacao = r.san; break; }
      }
      c.undo();
      if (refutacao) out.tentadores.push({lance: m.san, resposta: refutacao});
      if (out.tentadores.length >= 3) break;
    }
    out.completa = true;
  } catch (e) {
    if (!(e instanceof Teto)) throw e;
  }
  return out;
}
