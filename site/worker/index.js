// Leva quem chega por www.ajaxclube.com.br para o endereço principal,
// ajaxclube.com.br, com redirecionamento permanente (301). Assim o Google
// vê uma só versão de cada página. O resto vai direto para os arquivos do site.
const PRINCIPAL = 'ajaxclube.com.br';

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (url.hostname === `www.${PRINCIPAL}`) {
      url.hostname = PRINCIPAL;
      url.protocol = 'https:';
      return Response.redirect(url.toString(), 301);
    }
    return env.ASSETS.fetch(request);
  },
};
