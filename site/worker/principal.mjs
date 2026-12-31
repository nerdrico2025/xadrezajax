// Porta de entrada do Worker do site. Quem chega por www.ajaxclube.com.br vai
// para a mesma página em ajaxclube.com.br com redirecionamento permanente (301),
// para o Google ver uma só versão de cada página. O resto segue para a entrada
// do Wordbee (index.mjs), que atende /wp-json e entrega os arquivos estáticos.
import entrada from './index.mjs';

const PRINCIPAL = 'ajaxclube.com.br';

export function comRedirecionamentoWww(handler) {
  return {
    ...handler,
    async fetch(req, env, ctx) {
      const url = new URL(req.url);
      if (url.hostname === `www.${PRINCIPAL}`) {
        url.hostname = PRINCIPAL;
        url.protocol = 'https:';
        return Response.redirect(url.toString(), 301);
      }
      return handler.fetch(req, env, ctx);
    },
  };
}

export default comRedirecionamentoWww(entrada);
