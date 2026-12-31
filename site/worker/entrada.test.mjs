// Testes da entrada do Wordbee com um GitHub de mentira em memória. Rode com: npm test
import {test, beforeEach} from 'node:test';
import assert from 'node:assert/strict';
import worker, {cfg} from './index.mjs';
import {cortar, criarEntrada, hojeBR, limparHtml, proximoDia, slugDe, textoPuro} from './entrada.mjs';

const SENHA = 'senha-de-teste-com-mais-de-20';
const GIT = `/repos/${cfg.repo}`;
let gh;

function novoGitHub() {
  let n = 0;
  const sha = () => `sha${++n}`;
  const s = {refs: {'heads/main': 'c0'}, commits: {c0: {tree: {sha: 't0'}, message: 'base'}}, trees: {t0: {}}, blobs: {}, prs: [], conflitos: 0, falhaPR: false, chamadas: []};
  s.main = () => s.trees[s.commits[s.refs['heads/main']].tree.sha];
  s.responder = (metodo, caminho, corpo) => {
    s.chamadas.push(`${metodo} ${caminho}`);
    const c = caminho.replace(GIT, '');
    let m;
    if (metodo === 'GET' && (m = c.match(/^\/git\/ref\/(.+)$/))) return s.refs[m[1]] ? [200, {object: {sha: s.refs[m[1]]}}] : [404, {}];
    if (metodo === 'GET' && (m = c.match(/^\/git\/matching-refs\/(.+)$/))) return [200, Object.keys(s.refs).filter((r) => r.startsWith(m[1])).map((r) => ({ref: `refs/${r}`}))];
    if (metodo === 'GET' && (m = c.match(/^\/git\/commits\/(.+)$/))) return [200, s.commits[m[1]]];
    if (metodo === 'GET' && (m = c.match(/^\/contents\/(.+)\?ref=(.+)$/))) {
      const arvore = s.trees[s.commits[m[2]].tree.sha];
      const nomes = Object.keys(arvore).filter((p) => p.startsWith(`${m[1]}/`)).map((p) => p.slice(m[1].length + 1)).filter((p) => !p.includes('/'));
      return nomes.length ? [200, nomes.map((name) => ({name}))] : [404, {}];
    }
    if (c === '/git/blobs') { const id = sha(); s.blobs[id] = corpo.content; return [201, {sha: id}]; }
    if (c === '/git/trees') { const id = sha(); s.trees[id] = {...(s.trees[corpo.base_tree] ?? {}), ...Object.fromEntries(corpo.tree.map((f) => [f.path, f.content ?? f.sha]))}; return [201, {sha: id}]; }
    if (c === '/git/commits') { const id = sha(); s.commits[id] = {tree: {sha: corpo.tree}, message: corpo.message, parents: corpo.parents}; return [201, {sha: id}]; }
    if (c === '/git/refs') { const r = corpo.ref.replace('refs/', ''); if (s.refs[r]) return [422, {}]; s.refs[r] = corpo.sha; return [201, {}]; }
    if (metodo === 'PATCH' && c === '/git/refs/heads/main') { if (s.conflitos-- > 0) return [422, {}]; assert.equal(corpo.force, false); s.refs['heads/main'] = corpo.sha; return [200, {}]; }
    if (metodo === 'DELETE' && (m = c.match(/^\/git\/refs\/(.+)$/))) { delete s.refs[m[1]]; return [204]; }
    if (c === '/pulls') { if (s.falhaPR) return [403, {}]; s.prs.push(corpo); return [201, {}]; }
    throw new Error(`rota inesperada: ${metodo} ${c}`);
  };
  return s;
}

beforeEach(() => { gh = novoGitHub(); });
globalThis.fetch = async (url, {method, headers, body}) => {
  assert.equal(headers.Authorization, 'Bearer tok');
  const [status, dados] = gh.responder(method, String(url).replace('https://api.github.com', ''), body && JSON.parse(body));
  return new Response(dados === undefined ? null : JSON.stringify(dados), {status});
};

const env = () => ({
  WORDBEE_SENHA: SENHA, GITHUB_TOKEN: 'tok', ASSETS: {fetch: async () => new Response('página')},
  IMAGES: {input: () => ({transform: (t) => { assert.equal(t.width, 1200); return {output: async () => ({response: () => new Response('jpeg')})}; }})},
});
const pedir = async (caminho, {metodo = 'GET', corpo, tipo, senha = SENHA, usuario = 'wordbee', ambiente = env(), w = worker} = {}) => {
  const pendentes = [];
  const r = await w.fetch(new Request(`${cfg.site}${caminho}`, {
    method: metodo, body: corpo === undefined ? undefined : corpo instanceof Uint8Array ? corpo : JSON.stringify(corpo),
    headers: {Authorization: `Basic ${Buffer.from(`${usuario}:${senha}`).toString('base64')}`, 'Content-Type': tipo ?? 'application/json'},
  }), ambiente, {waitUntil: (p) => pendentes.push(p)});
  await Promise.all(pendentes);
  return {status: r.status, dados: await r.clone().json().catch(() => r.text())};
};
const artigo = (extra = {}) => ({title: 'Título do Artigo', content: '<h2>Olá</h2><p>Texto <strong>forte</strong>.</p>', status: 'publish', excerpt: 'Resumo', categories: [1], ...extra});
const publicar = (extra, opcoes) => pedir('/wp-json/wp/v2/posts', {metodo: 'POST', corpo: artigo(extra), ...opcoes});
const foto = () => pedir('/wp-json/wp/v2/media', {metodo: 'POST', corpo: new Uint8Array([1, 2, 3]), tipo: 'image/png'});
const posts = (arvore = gh.main()) => Object.keys(arvore).filter((p) => p.endsWith('.md'));
/** O mesmo site publicando direto na main, para testar os 2 modos nos 2 sites. */
const direto = criarEntrada({...cfg, categorias: cfg.categorias.map((c) => ({...c, semana: undefined})), sempreRascunho: false, umPorDia: true, inicio: '2099-01-10'});

test('senha: errada dá 401, sem segredo ou curta dá 503, espaços não contam', async () => {
  const url = '/wp-json/wp/v2/users/me?context=edit';
  assert.equal((await pedir(url, {senha: 'errada'})).status, 401);
  assert.equal((await pedir(url, {usuario: 'admin'})).status, 401);
  assert.equal((await pedir(url, {ambiente: {...env(), WORDBEE_SENHA: ''}, senha: ''})).status, 503);
  assert.equal((await pedir(url, {ambiente: {...env(), WORDBEE_SENHA: 'curta'}, senha: 'curta'})).status, 503);
  const ok = await pedir(url, {senha: 'senha-de-teste -com-mais-de-20'});
  assert.deepEqual(ok.dados.roles, ['administrator']);
  assert.equal((await publicar({}, {senha: 'errada'})).status, 401);
  assert.equal(gh.chamadas.length, 0);
});

test('fora de /wp-json, o site continua estático', async () => {
  const r = await worker.fetch(new Request(`${cfg.site}/nao-existe`), env(), {});
  assert.equal(await r.text(), 'página');
});

test('categorias com id inteiro', async () => {
  const {dados} = await pedir('/wp-json/wp/v2/categories?per_page=100');
  assert.deepEqual(dados.map((c) => c.id), cfg.categorias.map((c) => c.id));
});

test('direto na main: capa e texto no mesmo commit, 1 artigo por dia', async () => {
  const {status, dados: midia} = await foto();
  assert.equal(status, 201);
  assert.ok(Number.isInteger(midia.id) && midia.id > 0 && midia.id <= 0x7fffffff);
  assert.equal(gh.refs['heads/main'], 'c0', 'a imagem sozinha não gera build');
  const r = await publicar({featured_media: midia.id}, {w: direto});
  assert.equal(r.status, 201);
  assert.equal(r.dados.link, cfg.link('titulo-do-artigo'));
  assert.deepEqual([r.dados.status, r.dados.date], ['future', '2099-01-10T06:00:00'], 'dia futuro responde como agendado');
  assert.match(posts()[0], /\/2099-01-10--titulo-do-artigo--[0-9a-f]{10}\.md$/);
  assert.ok(gh.main()[`${cfg.pastaCapas}/${midia.id}.jpg`]);
  assert.equal(midia.source_url, `${cfg.site}${cfg.urlCapas}/${midia.id}.jpg`);
  assert.deepEqual(gh.commits[gh.refs['heads/main']].parents, ['c0']);
  assert.ok(!Object.keys(gh.refs).some((k) => k.startsWith('tags/')), 'a tag da imagem é apagada');
  await publicar({title: 'Outro'}, {w: direto});
  assert.ok(posts().some((p) => p.includes('/2099-01-11--outro--')));
});

test('reenvio do mesmo artigo não duplica; mesmo slug com outro texto vira -2', async () => {
  for (const w of [direto, worker]) {
    gh = novoGitHub();
    const a = await publicar({}, {w});
    const b = await publicar({}, {w});
    assert.deepEqual([a.status, b.status, a.dados], [201, 200, b.dados]);
    const c = await publicar({content: '<p>Outro texto</p>'}, {w});
    assert.equal(c.dados.slug, 'titulo-do-artigo-2');
  }
});

test('artigo que sai hoje responde publish', async () => {
  const hoje = criarEntrada({...cfg, sempreRascunho: false, inicio: undefined, categorias: cfg.categorias.map((c) => ({...c, semana: undefined}))});
  const {dados} = await publicar({}, {w: hoje});
  assert.deepEqual([dados.status, dados.date], ['publish', `${hojeBR()}T06:00:00`]);
});

test('cada categoria só ocupa os seus dias da semana', async () => {
  const w = criarEntrada({...cfg, sempreRascunho: false, umPorDia: true, inicio: '2099-01-10',
    categorias: [{...cfg.categorias[0], semana: [4]}]});
  await publicar({}, {w});
  await publicar({title: 'Outro'}, {w});
  assert.deepEqual(posts().map((p) => new Date(`${p.match(/\/(\d{4}-\d{2}-\d{2})--/)[1]}T12:00:00Z`).getUTCDay()), [4, 4]);
});

test('notícia sem revisão sai no mesmo dia, mesmo com a fila começando depois', async () => {
  const w = criarEntrada({...cfg, inicio: '2099-01-10', categorias: cfg.categorias.map((c) => ({...c, revisar: false}))});
  const {id} = cfg.categorias.find((c) => c.slug === 'noticias');
  for (const title of ['Notícia 1', 'Notícia 2']) {
    const {dados} = await publicar({title, categories: [id]}, {w});
    assert.deepEqual([dados.status, dados.date], ['publish', `${hojeBR()}T06:00:00`]);
  }
});

test('se a main andar, tenta de novo; se não parar, avisa', async () => {
  gh.conflitos = 2;
  assert.equal((await publicar({}, {w: direto})).status, 201);
  assert.equal(posts().length, 1);
  gh.conflitos = 99;
  assert.equal((await publicar({title: 'B'}, {w: direto})).status, 503);
});

test('rascunho vira PR e não mexe na main', async () => {
  const r = await publicar({status: 'draft'});
  assert.equal(r.dados.status, 'draft');
  assert.equal(gh.refs['heads/main'], 'c0');
  assert.equal(gh.prs.length, 1);
  assert.equal(gh.prs[0].base, 'main');
  assert.ok(gh.refs[`heads/${gh.prs[0].head}`]);
});

test('notícia deste site vira PR com a data de hoje, para revisar antes de publicar', async () => {
  const {id} = cfg.categorias.find((c) => c.slug === 'noticias');
  const {status, dados} = await publicar({title: 'Notícia', categories: [id]});
  assert.deepEqual([status, dados.status, dados.date], [201, 'draft', `${hojeBR()}T06:00:00`]);
  assert.equal(gh.refs['heads/main'], 'c0');
  assert.equal(gh.prs.length, 1);
});

test('se o PR falhar, o ramo é desfeito e o reenvio funciona', async () => {
  gh.falhaPR = true;
  assert.equal((await publicar({status: 'draft'})).status, 502);
  assert.deepEqual(Object.keys(gh.refs), ['heads/main']);
  gh.falhaPR = false;
  assert.equal((await publicar({status: 'draft'})).status, 201);
});

test('modo deste site com status publish', async () => {
  await publicar();
  assert.equal(gh.prs.length, cfg.sempreRascunho ? 1 : 0);
  assert.equal(posts().length, cfg.sempreRascunho ? 0 : 1);
});

test('pedidos inválidos', async () => {
  assert.equal((await publicar({title: ''})).status, 400);
  assert.equal((await publicar({content: '<p></p>'})).status, 400);
  assert.equal((await publicar({categories: [999]})).status, 400);
  assert.equal((await publicar({featured_media: 7})).status, 400);
  assert.equal((await pedir('/wp-json/wp/v2/media', {metodo: 'POST', corpo: new Uint8Array([1]), tipo: 'image/svg+xml'})).status, 415);
  assert.equal((await pedir('/wp-json/wp/v2/posts/1', {metodo: 'DELETE'})).status, 404);
  assert.equal(gh.refs['heads/main'], 'c0');
});

test('sem conversão de imagem, guarda a original', async () => {
  const {dados} = await pedir('/wp-json/wp/v2/media', {metodo: 'POST', corpo: new Uint8Array([9]), tipo: 'image/png', ambiente: {...env(), IMAGES: undefined}});
  assert.match(dados.source_url, /\.png$/);
  assert.equal(Object.values(gh.blobs)[0], 'CQ==');
});

test('HTML: só tags permitidas, sem atributos nem linha em branco', () => {
  const h = limparHtml('<h1 onclick="x()">A</h1>\n\n<p>1 < 2 &amp; <a href="javascript:x">link</a><script>ruim()</script><img src=x onerror=y></p>\n\n<ul>\n<li><b>*b*</b></li></ul><!-- c -->');
  assert.equal(h, '<h2>A</h2>\n<p>1 &lt; 2 &amp; link</p>\n<ul><li><strong>*b*</strong></li></ul>');
  assert.equal(limparHtml('<ul><li><a class=x href="https://a.com/n?a=1&b=2" onclick="y()">Jornal: título</a></li></ul>'),
    '<ul><li><a href="https://a.com/n?a=1&amp;b=2" rel="nofollow noopener">Jornal: título</a></li></ul>');
  assert.equal(limparHtml('<p><a href="http://a.com">um</a> <a href="https://a.com">dois</p>'), '<p>um <a href="https://a.com/" rel="nofollow noopener">dois</a></p>');
  assert.equal(limparHtml('solto'), '<p>solto');
  assert.ok(!/<script/i.test(limparHtml('<scr<script>x</script>ipt>alert(1)</script>')));
});

test('slug, texto, corte e dia', () => {
  assert.equal(slugDe('Ação: É o Fim?! '), 'acao-e-o-fim');
  assert.equal(textoPuro('<p>A &amp; B&nbsp;&#8217;</p>'), 'A & B ’');
  assert.ok(cortar('palavra '.repeat(50), 155).length <= 155);
  assert.equal(proximoDia('2026-12-31', new Set(['2026-12-31', '2027-01-01'])), '2027-01-02');
  assert.equal(proximoDia('2027-01-13', new Set(['2027-01-13']), [1, 3, 5]), '2027-01-15');
  assert.equal(proximoDia('2027-01-13', new Set(), [2, 4]), '2027-01-14');
  assert.match(hojeBR(), /^\d{4}-\d{2}-\d{2}$/);
});
