import { test } from 'node:test';
import assert from 'node:assert/strict';
import { mkdtemp, readFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { balanco, escolher, gerar, lerPuzzle, montarPost, numerar } from './desafio.mjs';

const mate1 = { game: { id: 'abc123', pgn: 'e4 e5 Bc4 Nc6 Qh5 Nf6' }, puzzle: { id: 'Xy1', rating: 900, themes: ['mateIn1'], solution: ['h5f7'], initialPly: 5 } };
const legal = { game: { id: 'g2', pgn: 'e4 e5 Nf3 d6 Bc4 Bg4 Nc3 g6' }, puzzle: { id: 'L1', rating: 1500, themes: ['sacrifice', 'mateIn3'], solution: ['f3e5', 'g4d1', 'c4f7', 'e8e7', 'c3d5'], initialPly: 7 } };
// Mate do louco: as pretas jogam
const louco = { game: { id: 'g3', pgn: 'f3 e5 g4' }, puzzle: { id: 'P1', rating: 600, themes: ['mateIn1'], solution: ['d8h4'], initialPly: 2 } };

test('lê o puzzle, inclusive com PGN que passa da posição', () => {
  assert.deepEqual(lerPuzzle(mate1).solucao, ['Qxf7#']);
  assert.deepEqual(lerPuzzle({ ...mate1, game: { id: 'g', pgn: `${mate1.game.pgn} a3` } }).solucao, ['Qxf7#']);
  assert.throws(() => lerPuzzle({ ...mate1, puzzle: { ...mate1.puzzle, solution: ['a1a8'] } }));
});
test('numera em português, nos 2 lados', () => {
  assert.equal(numerar(['Nxe5', 'Bxd1', 'Bxf7+'], 'w'), '1. Cxe5 Bxd1 2. Bxf7+');
  assert.equal(numerar(['Qh4+', 'Ke2', 'e1=Q'], 'b'), '1... Dh4+ 2. Re2 e1=D');
});
test('balanço das capturas quando não há mate', () => {
  const p = lerPuzzle({ game: { id: 'g', pgn: 'e4 d5' }, puzzle: { id: 'B', rating: 1, themes: [], solution: ['e4d5', 'd8d5', 'b1c3'], initialPly: 1 } });
  assert.equal(balanco(p), 'Na sequência, as brancas capturam peão, e as pretas capturam peão.');
});
test('post: não entrega a solução no título, no resumo nem na legenda', () => {
  const md = montarPost(lerPuzzle(legal), '2027-01-02', 'desafio-de-xadrez-2027-01-01');
  const [antes, depois] = md.split('<summary>Ver a solução</summary>');
  assert.match(antes, /brancas jogam e dão mate em 3/);
  assert.ok(!antes.includes('Cxe5'));
  assert.match(depois, /1\. Cxe5 Bxd1 2\. Bxf7\+ Re7 3\. Cd5#/);
  assert.match(md, /\/blog\/desafio-de-xadrez-2027-01-01/);
  assert.ok(md.match(/^description: "(.*)"$/m)[1].length <= 170);
  assert.match(montarPost(lerPuzzle(louco), '2027-01-02'), /Pretas jogam e dão mate em 1[\s\S]*flip: true/);
});
test('não repete puzzle nem dia; Lichess fora do ar dá erro', async () => {
  const pasta = await mkdtemp(join(tmpdir(), 'desafio-'));
  const pegar = async (c) => (c === 'daily' ? mate1 : louco);
  assert.match(await readFile(await gerar('2027-01-01', { pasta, pegar }), 'utf8'), /puzzle: "Xy1"/);
  assert.match(await readFile(await gerar('2027-01-02', { pasta, pegar }), 'utf8'), /puzzle: "P1"/);
  assert.equal(await gerar('2027-01-02', { pasta, pegar }), null);
  await assert.rejects(escolher(new Set(), async () => { throw new Error('fora'); }), /nenhum desafio/);
});
