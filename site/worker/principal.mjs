// Porta de entrada do Worker do site. Quem chega por www.ajaxclube.com.br ou por
// http:// vai para a mesma página em https://ajaxclube.com.br com
// redirecionamento permanente (301), para o Google ver uma só versão de cada
// página. O resto segue para a entrada
// do Wordbee (index.mjs), que atende /wp-json e entrega os arquivos estáticos.
import entrada from './index.mjs';

const PRINCIPAL = 'ajaxclube.com.br';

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
        return Response.redirect(url.toString(), 301);
      }
      return handler.fetch(req, env, ctx);
    },
  };
}

export default comRedirecionamentoWww(entrada);
