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
