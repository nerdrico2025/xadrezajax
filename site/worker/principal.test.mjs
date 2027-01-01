import test from 'node:test';
import assert from 'node:assert/strict';
import {comRedirecionamentoWww} from './principal.mjs';

const falso = {fetch: async (req) => new Response('ok ' + new URL(req.url).pathname)};
const w = comRedirecionamentoWww(falso);

test('www vai para o endereço principal com 301, mantendo caminho e parâmetros', async () => {
  const r = await w.fetch(new Request('https://www.ajaxclube.com.br/blog/taticas-de-xadrez?x=1'), {}, {});
  assert.equal(r.status, 301);
  assert.equal(r.headers.get('location'), 'https://ajaxclube.com.br/blog/taticas-de-xadrez?x=1');
});

test('o endereço principal segue para a entrada de sempre', async () => {
  const r = await w.fetch(new Request('https://ajaxclube.com.br/sobre'), {}, {});
  assert.equal(r.status, 200);
  assert.equal(await r.text(), 'ok /sobre');
});

test('http vai para https com 301, no www e no endereço principal', async () => {
  for (const u of ['http://ajaxclube.com.br/blog', 'http://www.ajaxclube.com.br/']) {
    const r = await w.fetch(new Request(u), {}, {});
    assert.equal(r.status, 301);
    assert.equal(r.headers.get('location'), u.replace('http://www.', 'https://').replace('http://', 'https://'));
  }
});

test('http fora dos endereços oficiais (wrangler dev) não redireciona', async () => {
  const r = await w.fetch(new Request('http://localhost:8787/blog'), {}, {});
  assert.equal(r.status, 200);
});

test('endereço antigo vai direto para a página nova mais próxima', async () => {
  for (const u of ['http://ajaxclube.com.br/a-origem-das-32-pecas/&gt', 'https://ajaxclube.com.br/a-origem-das-32-pecas/']) {
    const r = await w.fetch(new Request(u), {}, {});
    assert.equal(r.status, 301);
    assert.equal(r.headers.get('location'), 'https://ajaxclube.com.br/blog/historia-do-xadrez');
  }
});

test('o cron dispara o workflow de publicação e acusa erro do GitHub', async () => {
  const { dispararPublicacao } = await import('./principal.mjs');
  let pedido;
  await dispararPublicacao({ GITHUB_TOKEN: 't' }, async (url, o) => { pedido = { url, ...o }; return new Response(null, { status: 204 }); });
  assert.match(pedido.url, /\/xadrezajax\/dispatches$/);
  assert.equal(JSON.parse(pedido.body).event_type, 'publicar-site');
  await assert.rejects(dispararPublicacao({}, async () => new Response('sem permissão', { status: 403 })), /403/);
});
