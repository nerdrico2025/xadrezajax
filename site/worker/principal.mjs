// Porta de entrada do Worker do site. Quem chega por www.ajaxclube.com.br ou por
// http:// vai para a mesma página em https://ajaxclube.com.br com
// redirecionamento permanente (301), para o Google ver uma só versão de cada
// página. O resto segue para a entrada
// do Wordbee (index.mjs), que atende /wp-json e entrega os arquivos estáticos.
import entrada from './index.mjs';

const PRINCIPAL = 'ajaxclube.com.br';

// Endereços do site antigo que o Google ainda visita, com a página nova mais
// próxima. A chave é o começo do caminho, para pegar também links quebrados
// (o Search Console achou /a-origem-das-32-pecas/&gt).
const ANTIGOS = [
  ['/a-origem-das-32-pecas', '/blog/historia-do-xadrez'],
];

export function comRedirecionamentoWww(handler) {
  return {
    ...handler,
    async fetch(req, env, ctx) {
      const url = new URL(req.url);
      const www = url.hostname === `www.${PRINCIPAL}`;
      // Só nos endereços oficiais: o wrangler dev local roda em http://localhost.
      const http = url.protocol === 'http:' && url.hostname === PRINCIPAL;
      if (www || http) {
        url.hostname = PRINCIPAL;
        url.protocol = 'https:';
        const destino = ANTIGOS.find(([de]) => url.pathname.startsWith(de));
        if (destino) {
          url.pathname = destino[1];
          url.search = '';
        }
        return Response.redirect(url.toString(), 301);
      }
      const antigo = ANTIGOS.find(([de]) => url.pathname.startsWith(de));
      if (antigo) return Response.redirect(`https://${PRINCIPAL}${antigo[1]}`, 301);
      return handler.fetch(req, env, ctx);
    },
  };
}

// O horário do GitHub Actions atrasa horas (em dezembro de 2026, o das 6h rodava
// perto das 14h). Quem dispara a publicação do dia é o Cron do Cloudflare
// (triggers, no wrangler.jsonc); o do GitHub fica de reserva.
export async function dispararPublicacao(env, buscar = fetch) {
  const r = await buscar('https://api.github.com/repos/nerdrico2025/xadrezajax/dispatches', {
    method: 'POST',
    headers: { Authorization: `Bearer ${env.GITHUB_TOKEN}`, Accept: 'application/vnd.github+json', 'X-GitHub-Api-Version': '2022-11-28', 'User-Agent': 'ajax-site', 'Content-Type': 'application/json' },
    body: JSON.stringify({ event_type: 'publicar-site' }),
  });
  if (!r.ok) throw new Error(`publicação do dia não disparou: GitHub ${r.status} ${(await r.text()).slice(0, 200)}`);
}

export default {
  ...comRedirecionamentoWww(entrada),
  scheduled: (_evento, env) => dispararPublicacao(env),
};
