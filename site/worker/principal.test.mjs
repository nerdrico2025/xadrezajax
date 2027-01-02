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

test('/grupo/facebook leva ao convite e registra a origem', async () => {
  const {redirecionarGrupo} = await import('./principal.mjs');
  const logs = [];
  const log = console.log;
  console.log = (x) => logs.push(x);
  try {
    const r = redirecionarGrupo(new URL('https://ajaxclube.com.br/grupo/facebook?origem=Anuncio-Meta'), {facebook: 'https://www.facebook.com/groups/1', whatsapp: ''});
    assert.equal(r.status, 302);
    assert.equal(r.headers.get('location'), 'https://www.facebook.com/groups/1');
    assert.deepEqual(JSON.parse(logs[0]), {evento: 'grupo', destino: 'facebook', origem: 'anuncio-meta', ok: true});
    const w = redirecionarGrupo(new URL('https://ajaxclube.com.br/grupo/whatsapp'), {facebook: 'x', whatsapp: ''});
    assert.equal(w.headers.get('location'), 'https://ajaxclube.com.br/grupo');
    assert.equal(JSON.parse(logs[1]).origem, 'direto');
    assert.equal(redirecionarGrupo(new URL('https://ajaxclube.com.br/grupo')), null);
    assert.equal(redirecionarGrupo(new URL('https://ajaxclube.com.br/blog/grupo/facebook')), null);
  } finally { console.log = log; }
});
