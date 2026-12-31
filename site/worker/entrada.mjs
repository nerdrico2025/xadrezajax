// Entrada do Wordbee: imita os 4 endereços da WordPress REST API que o Wordbee usa
// e grava o artigo no GitHub. O commit (ou o merge do PR) dispara o build do site.
//   GET  /wp-json/wp/v2/users/me     testar conexão
//   GET  /wp-json/wp/v2/categories   categorias
//   POST /wp-json/wp/v2/media        capa (corpo binário)
//   POST /wp-json/wp/v2/posts        artigo (JSON)
// Este arquivo é igual nos sites do AJAX e do Dieta 300; o que muda fica em index.mjs.
// Segredos do Worker: WORDBEE_SENHA (mínimo 20 caracteres) e GITHUB_TOKEN.

const WP = '/wp-json/wp/v2';
const TIPOS = {'image/jpeg': 'jpg', 'image/png': 'png', 'image/webp': 'webp'};
const LIMITE_IMAGEM = 15 * 1024 * 1024;
const LIMITE_TEXTO = 1024 * 1024;
const SENHA_MINIMA = 20;
const TAG_MIDIA = 'wordbee-midia/';
const RAMO = 'wordbee/';

class ErroWP extends Error {
  constructor(status, codigo, mensagem) { super(mensagem); this.status = status; this.codigo = codigo; }
}
const json = (dados, status = 200) => Response.json(dados, {status, headers: {'Cache-Control': 'no-store'}});
const ruim = (campo, msg) => new ErroWP(400, 'rest_invalid_param', `${campo}: ${msg}`);

const sha256 = async (dados) => new Uint8Array(await crypto.subtle.digest('SHA-256', typeof dados === 'string' ? new TextEncoder().encode(dados) : dados));
const hex = (bytes) => [...bytes].map((b) => b.toString(16).padStart(2, '0')).join('');
/** Id inteiro de 31 bits (o Wordbee guarda em INTEGER do Postgres), sempre o mesmo para o mesmo conteúdo. */
const idDe = (hash) => (((hash[0] << 24) | (hash[1] << 16) | (hash[2] << 8) | hash[3]) & 0x7fffffff) || 1;

export const hojeBR = () => new Date().toLocaleDateString('en-CA', {timeZone: 'America/Sao_Paulo'});

export function slugDe(texto) {
  return String(texto).normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase()
    .replace(/[^a-z0-9]+/g, '-').replace(/^-+/, '').slice(0, 80).replace(/-+$/, '');
}

const ENTIDADES = {amp: '&', lt: '<', gt: '>', quot: '"', apos: "'", nbsp: ' '};
export function textoPuro(html) {
  return String(html).replace(/<[^>]*>/g, ' ')
    .replace(/&(?:#(\d{1,7})|#x([0-9a-f]{1,6})|([a-z]+));/gi, (tudo, dec, hx, nome) => {
      if (nome) return ENTIDADES[nome.toLowerCase()] ?? tudo;
      const n = dec ? Number(dec) : parseInt(hx, 16);
      return n > 0 && n <= 0x10ffff ? String.fromCodePoint(n) : '';
    })
    .replace(/[\s\u0000-\u001f]+/g, ' ').trim();
}

export function cortar(texto, max) {
  if (texto.length <= max) return texto;
  const corte = texto.slice(0, max - 1);
  const espaco = corte.lastIndexOf(' ');
  return corte.slice(0, espaco > max * 0.6 ? espaco : undefined).replace(/[\s,.;:!?-]+$/, '') + '…';
}

const PERMITIDAS = new Set(['h2', 'h3', 'h4', 'p', 'br', 'ul', 'ol', 'li', 'strong', 'em', 'blockquote', 'table', 'thead', 'tbody', 'tr', 'th', 'td']);
const TROCAS = {h1: 'h2', h5: 'h4', h6: 'h4', b: 'strong', i: 'em'};
/**
 * HTML do Wordbee pronto para o corpo do .md: só as tags da lista, sem nenhum atributo.
 * Link só com endereço https (as fontes das notícias); os outros viram texto.
 * Sai sem linha em branco, para o Markdown tratar tudo como um bloco de HTML e não mexer no texto.
 */
const linkSeguro = (tag) => {
  const [, , href] = tag.match(/\shref\s*=\s*(["'])(.*?)\1/i) ?? [];
  try {
    const u = new URL(href.replace(/&amp;/gi, '&').trim());
    return u.protocol === 'https:' && !u.username ? u.href.replace(/&/g, '&amp;').replace(/["'<>`]/g, encodeURIComponent) : null;
  } catch { return null; }
};
export function limparHtml(html) {
  let aberto = false;
  const limpo = String(html)
    .replace(/<!--[\s\S]*?(-->|$)/g, '')
    .replace(/<(script|style|iframe|object|noscript|template|svg|math)\b[\s\S]*?(<\/\1\s*>|$)/gi, '')
    .replace(/<(\/?)([a-z][a-z0-9]*)\b[^<>]*>|<|>/gi, (tudo, fecha, nome) => {
      if (!nome) return tudo === '<' ? '&lt;' : '&gt;';
      if (nome.toLowerCase() === 'a') {
        if (fecha) { const sai = aberto ? '</a>' : ''; aberto = false; return sai; }
        const href = aberto ? null : linkSeguro(tudo);
        if (!href) return '';
        aberto = true;
        return `<a href="${href}" rel="nofollow noopener">`;
      }
      const tag = TROCAS[nome.toLowerCase()] ?? nome.toLowerCase();
      if (!PERMITIDAS.has(tag)) return '';
      // Link que ficou aberto termina junto com o bloco dele
      const sai = aberto && !['strong', 'em', 'br'].includes(tag) ? '</a>' : '';
      if (sai) aberto = false;
      return `${sai}<${fecha}${tag}>`;
    })
    .replace(/\s+/g, ' ')
    .replace(/\s*(<\/?(?:h2|h3|h4|p|ul|ol|li|blockquote|table|thead|tbody|tr)>)\s*/g, '$1')
    .replace(/(<\/(?:h2|h3|h4|p|ul|ol|blockquote|table)>)/g, '$1\n')
    .trim() + (aberto ? '</a>' : '');
  return /^<(h2|h3|h4|p|ul|ol|blockquote|table)>/.test(limpo) ? limpo : `<p>${limpo}`;
}

/**
 * Primeiro dia, a partir de `inicio`, que ainda não tem artigo do Wordbee.
 * `semana`: dias da semana permitidos (0 = domingo); sem ela, qualquer dia.
 * Categoria com `imediata` não passa por aqui: o artigo sai no dia em que chega.
 * Categoria com `revisar` também não: o artigo vira PR e sai quando alguém faz o merge.
 */
export function proximoDia(inicio, ocupados, semana) {
  const d = new Date(`${inicio}T12:00:00Z`);
  const serve = () => !ocupados.has(d.toISOString().slice(0, 10)) && (!semana?.length || semana.includes(d.getUTCDay()));
  while (!serve()) d.setUTCDate(d.getUTCDate() + 1);
  return d.toISOString().slice(0, 10);
}

/** Cliente mínimo da API do GitHub. Com `aceitar`, esses status devolvem null em vez de erro. */
function github(cfg, env) {
  const base = `${env.GITHUB_API || 'https://api.github.com'}/repos/${cfg.repo}`;
  return async (metodo, caminho, corpo, aceitar = []) => {
    const r = await fetch(base + caminho, {
      method: metodo,
      headers: {Authorization: `Bearer ${env.GITHUB_TOKEN}`, Accept: 'application/vnd.github+json', 'X-GitHub-Api-Version': '2022-11-28', 'User-Agent': 'entrada-wordbee', ...(corpo ? {'Content-Type': 'application/json'} : {})},
      body: typeof corpo === 'string' ? corpo : corpo && JSON.stringify(corpo),
    });
    if (aceitar.includes(r.status)) { await r.body?.cancel(); return null; }
    if (!r.ok) {
      console.error(`GitHub ${metodo} ${caminho}: ${r.status} ${(await r.text()).slice(0, 300)}`);
      const dica = r.status === 401 ? 'o GITHUB_TOKEN venceu ou está errado' : r.status === 403 || r.status === 404 ? 'o GITHUB_TOKEN não tem permissão neste repositório' : `resposta ${r.status}`;
      throw new ErroWP(502, 'github_error', `O site não conseguiu gravar no GitHub: ${dica}.`);
    }
    return r.status === 204 ? null : r.json();
  };
}

async function conferirSenha(req, cfg, env) {
  const senha = (env.WORDBEE_SENHA || '').replace(/\s+/g, '');
  if (senha.length < SENHA_MINIMA || !env.GITHUB_TOKEN) {
    throw new ErroWP(503, 'rest_site_not_configured', `Faltam os segredos WORDBEE_SENHA (mínimo ${SENHA_MINIMA} caracteres) e GITHUB_TOKEN no Cloudflare.`);
  }
  let usuario = '', enviada = '';
  try {
    const [, b64] = (req.headers.get('Authorization') || '').match(/^Basic\s+(\S+)$/i) || [];
    const txt = new TextDecoder().decode(Uint8Array.from(atob(b64 || ''), (c) => c.charCodeAt(0)));
    const i = txt.indexOf(':');
    if (i > 0) { usuario = txt.slice(0, i); enviada = txt.slice(i + 1).replace(/\s+/g, ''); }
  } catch { /* cabeçalho inválido cai no 401 */ }
  // Compara os hashes por inteiro, para o tempo da resposta não dar pistas da senha
  const [a, b] = await Promise.all([sha256(`${usuario}:${enviada}`), sha256(`${cfg.usuario}:${senha}`)]);
  let dif = 0;
  for (let i = 0; i < a.length; i++) dif |= a[i] ^ b[i];
  if (dif) throw new ErroWP(401, 'incorrect_password', 'Usuário ou senha inválidos.');
}

async function receberMidia(req, cfg, env, gh) {
  const tipo = (req.headers.get('Content-Type') || '').split(';')[0].trim().toLowerCase();
  if (!TIPOS[tipo]) throw new ErroWP(415, 'rest_upload_invalid_type', 'Envie a imagem como corpo binário (JPEG, PNG ou WebP).');
  const grande = new ErroWP(413, 'rest_upload_file_too_big', 'Imagem maior que 15 MB.');
  if (Number(req.headers.get('Content-Length')) > LIMITE_IMAGEM) throw grande;
  const original = await req.arrayBuffer();
  if (!original.byteLength) throw new ErroWP(400, 'rest_upload_no_data', 'Nenhum dado recebido.');
  if (original.byteLength > LIMITE_IMAGEM) throw grande;
  const id = idDe(await sha256(original));

  // Capa no tamanho do site, em JPEG. Se a conversão falhar, vai a imagem original.
  let dados = original, ext = TIPOS[tipo], mime = tipo;
  try {
    const r = (await env.IMAGES.input(new Blob([original]).stream()).transform({...cfg.capa, fit: 'cover'}).output({format: 'image/jpeg', quality: 82})).response();
    dados = await r.arrayBuffer(); ext = 'jpg'; mime = 'image/jpeg';
  } catch (e) { console.error(`Capa sem conversão: ${e.message}`); }

  const resposta = {id, source_url: `${cfg.site}${cfg.urlCapas}/${id}.${ext}`, media_type: 'image', mime_type: mime};
  const blob = await gh('POST', '/git/blobs', `{"encoding":"base64","content":"${Buffer.from(dados).toString('base64')}"}`);
  // Uma tag guarda a imagem até o artigo chegar; assim ela não gera um build só dela.
  const arvore = await gh('POST', '/git/trees', {tree: [{path: `${id}.${ext}`, mode: '100644', type: 'blob', sha: blob.sha}]});
  const commit = await gh('POST', '/git/commits', {message: `${blob.sha} ${ext}`, tree: arvore.sha, parents: []});
  const nova = await gh('POST', '/git/refs', {ref: `refs/tags/${TAG_MIDIA}${id}`, sha: commit.sha}, [422]);
  return json(resposta, nova ? 201 : 200);
}

async function acharMidia(gh, id) {
  const tag = await gh('GET', `/git/ref/tags/${TAG_MIDIA}${id}`, null, [404]);
  if (!tag) throw ruim('featured_media', 'imagem não encontrada; envie de novo.');
  const {message} = await gh('GET', `/git/commits/${tag.object.sha}`);
  const [sha, ext] = message.trim().split(' ');
  return {sha, arquivo: `${id}.${ext}`};
}

const NOME = /^(\d{4}-\d{2}-\d{2})--([a-z0-9-]+?)--([0-9a-f]{10})$/;

async function receberPost(req, cfg, gh, ctx) {
  const bruto = await req.text();
  if (bruto.length > LIMITE_TEXTO) throw new ErroWP(413, 'rest_too_big', 'Artigo grande demais.');
  let corpo;
  try { corpo = JSON.parse(bruto); } catch { throw ruim('corpo', 'JSON inválido.'); }
  const campo = (v) => (typeof v === 'string' ? v : typeof v?.raw === 'string' ? v.raw : '');
  const titulo = textoPuro(campo(corpo.title));
  const conteudo = campo(corpo.content);
  if (!titulo) throw ruim('title', 'envie o título.');
  if (!textoPuro(conteudo)) throw ruim('content', 'envie o conteúdo.');
  const status = corpo.status ?? 'draft';
  if (!['publish', 'draft'].includes(status)) throw ruim('status', 'use publish ou draft.');
  const [catId = cfg.categorias[0].id] = [corpo.categories ?? []].flat();
  const categoria = cfg.categorias.find((c) => c.id === Number(catId));
  if (!categoria) throw ruim('categories', `categoria ${catId} não existe.`);
  const base = slugDe(corpo.slug || titulo);
  if (!base) throw ruim('slug', 'título sem letras ou números.');

  const rascunho = cfg.sempreRascunho || categoria.revisar || status === 'draft';
  const html = limparHtml(conteudo);
  const hash = hex(await sha256(`${titulo}\n${html}`)).slice(0, 10);
  const descricao = cortar(textoPuro(campo(corpo.excerpt)) || textoPuro(conteudo), cfg.maxDescricao);
  // Como no WordPress, artigo com dia futuro responde "future" e a data: o link só abre a partir dela.
  const responder = async (slug, dia, codigo) => json({
    id: idDe(await sha256(slug)), slug, type: 'post', status: rascunho ? 'draft' : dia > hojeBR() ? 'future' : 'publish',
    date: `${dia}T06:00:00`, link: cfg.link(slug),
  }, codigo);
  let midia;

  // Se a main andar no meio do caminho, confere tudo de novo e tenta outra vez.
  for (let tentativa = 1; tentativa <= 4; tentativa++) {
    const principal = await gh('GET', '/git/ref/heads/main');
    const listar = async (pasta) => (await gh('GET', `/contents/${pasta}?ref=${principal.object.sha}`, null, [404])) ?? [];
    const [doWordbee, manuais, ramos] = await Promise.all([
      listar(cfg.pastaPosts),
      cfg.pastaManual ? listar(cfg.pastaManual) : [],
      gh('GET', `/git/matching-refs/heads/${RAMO}`),
    ]);
    const semExt = (f) => f.name.replace(/\.md$/, '');
    const existentes = [...doWordbee.map(semExt), ...ramos.map((r) => r.ref.slice(`refs/heads/${RAMO}`.length))]
      .map((n) => n.match(NOME)).filter(Boolean).map(([, dia, slug, h]) => ({dia, slug, h}));

    // O Wordbee reenvia o mesmo artigo quando não recebe a resposta: devolve o que já existe.
    const igual = existentes.find((e) => e.h === hash);
    if (igual) return responder(igual.slug, igual.dia, 200);

    const usados = new Set([...existentes.map((e) => e.slug), ...manuais.map(semExt)]);
    let slug = base;
    for (let n = 2; usados.has(slug); n++) slug = `${base}-${n}`;
    const hoje = hojeBR();
    const inicio = cfg.inicio && cfg.inicio > hoje ? cfg.inicio : hoje;
    const dia = cfg.umPorDia && !rascunho && !categoria.imediata ? proximoDia(inicio, new Set(existentes.map((e) => e.dia)), categoria.semana) : hoje;
    const nome = `${dia}--${slug}--${hash}`;

    if (corpo.featured_media && !midia) midia = await acharMidia(gh, Number(corpo.featured_media));
    const arquivos = [{path: `${cfg.pastaPosts}/${nome}.md`, mode: '100644', type: 'blob', content: cfg.arquivo({titulo, descricao, dia, slug, categoria, html, capa: midia?.arquivo})}];
    if (midia) arquivos.push({path: `${cfg.pastaCapas}/${midia.arquivo}`, mode: '100644', type: 'blob', sha: midia.sha});

    const pai = await gh('GET', `/git/commits/${principal.object.sha}`);
    const arvore = await gh('POST', '/git/trees', {base_tree: pai.tree.sha, tree: arquivos});
    const commit = await gh('POST', '/git/commits', {message: `site: artigo do Wordbee para ${dia}\n\n${titulo}`, tree: arvore.sha, parents: [principal.object.sha]});
    if (rascunho) {
      const ramo = `${RAMO}${nome}`;
      if (!(await gh('POST', '/git/refs', {ref: `refs/heads/${ramo}`, sha: commit.sha}, [422]))) continue;
      try {
        await gh('POST', '/pulls', {title: `Artigo para revisar: ${titulo}`, head: ramo, base: 'main', body: [
          `Rascunho enviado pelo Wordbee, na categoria **${categoria.nome}**.`, '',
          '- Para publicar: confira o texto na aba **Files changed** e faça o merge.',
          '- Para descartar: feche este PR.', '', `Endereço depois de publicado: ${cfg.link(slug)}`,
        ].join('\n')});
      } catch (e) {
        // Sem o PR ninguém veria o rascunho: desfaz para o próximo envio recomeçar do zero.
        await gh('DELETE', `/git/refs/heads/${ramo}`, null, [404, 422]);
        throw e;
      }
    } else if (!(await gh('PATCH', '/git/refs/heads/main', {sha: commit.sha, force: false}, [409, 422]))) {
      continue;
    }
    if (midia) ctx.waitUntil(gh('DELETE', `/git/refs/tags/${TAG_MIDIA}${Number(corpo.featured_media)}`, null, [404, 422]).catch(() => {}));
    return responder(slug, dia, 201);
  }
  throw new ErroWP(503, 'rest_conflict', 'O repositório mudou durante a gravação. Tente de novo.');
}

export function criarEntrada(cfg) {
  return {
    async fetch(req, env, ctx) {
      const {pathname} = new URL(req.url);
      if (!pathname.startsWith('/wp-json/')) return env.ASSETS.fetch(req);
      try {
        await conferirSenha(req, cfg, env);
        const gh = github(cfg, env);
        const rota = `${req.method} ${pathname.replace(/\/$/, '')}`;
        if (rota === `GET ${WP}/users/me`) return json({id: 1, name: cfg.nome, slug: cfg.usuario, roles: ['administrator']});
        if (rota === `GET ${WP}/categories`) {
          return json(cfg.categorias.map((c) => ({id: c.id, name: c.nome, slug: c.slug, description: c.descricao, taxonomy: 'category', parent: 0})));
        }
        if (rota === `POST ${WP}/media`) return await receberMidia(req, cfg, env, gh);
        if (rota === `POST ${WP}/posts`) return await receberPost(req, cfg, gh, ctx);
        throw new ErroWP(404, 'rest_no_route', 'Este endereço não existe na entrada do Wordbee.');
      } catch (e) {
        if (!(e instanceof ErroWP)) console.error(e);
        const erro = e instanceof ErroWP ? e : new ErroWP(500, 'rest_internal_error', 'Erro interno.');
        return json({code: erro.codigo, message: erro.message, data: {status: erro.status}}, erro.status);
      }
    },
  };
}
