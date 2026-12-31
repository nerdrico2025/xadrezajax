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

export default comRedirecionamentoWww(entrada);
