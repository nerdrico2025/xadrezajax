# Site do Clube de Xadrez AJAX (ajaxclube.com.br)

Landing page do app e blog em português, inglês e espanhol. Astro, site estático, hospedado no Cloudflare.

## Comandos

- `npm install`
- `npm run dev`: site local
- `SITE_PREVIEW=1 npm run build`: prévia com noindex e todos os posts, inclusive os agendados
- `npm run build`: build de produção (só posts com data já chegada)
- `python3 -I scripts/capas.py`: gera as capas dos posts em `public/capas`

## Como escrever um post

Um arquivo por idioma em `src/content/blog/<pt|en|es>/`, com o mesmo `key` nas 3 versões.
Diagramas no texto:

    ```diagrama
    fen: r3k3/2N5/8/8/8/8/5PPP/6K1 b - - 0 1
    arrows: c7-e8, c7-a8
    squares: c7
    caption: Legenda do diagrama.
    ```

Vídeo do canal (carrega só no clique):

    ```youtube
    id: ID_DO_VIDEO
    title: Título do vídeo
    ```

As cores e as peças do tabuleiro vêm do app (`web/src/styles/tokens.css` e `web/src/assets/pieces`).

## Entrada do Wordbee

O Wordbee publica aqui como se o site fosse um WordPress. O código fica em `worker/`: `entrada.mjs` é igual nos sites do AJAX e do Dieta 300 (mude nos 2), e `index.mjs` tem o que é próprio deste site. As páginas continuam estáticas; só `/wp-json/*` passa pelo Worker.

Cada artigo vira 1 commit na `main`, com data no próximo dia livre a partir de `inicio` (em `worker/index.mjs`), então sai no máximo 1 por dia. Ao agendar mais posts à mão, mude `inicio` para depois do último. O endereço que o Wordbee mostra só abre no dia do post; por isso a resposta diz `status: future` e a `date`, como no WordPress. Um artigo enviado como rascunho vira PR. Os artigos saem só em português.

Para ligar:

1. No GitHub, em Settings > Developer settings > Fine-grained tokens, crie um token só para o repositório `nerdrico2025/xadrezajax`, com **Contents** e **Pull requests** em leitura e escrita. Anote a validade: quando vencer, o Wordbee passa a dar erro.
2. No Cloudflare, no Worker deste site, em Settings > Variables and Secrets, crie 2 itens do tipo **Secret**: `GITHUB_TOKEN` (o token) e `WORDBEE_SENHA` (uma senha sua, com 20 caracteres ou mais, diferente em cada site).
3. No Wordbee, em Sites WordPress > Adicionar: a URL do site, o usuário `wordbee` e a mesma senha. Clique em **Testar conexão**.

Deixe desligada, no Wordbee, a postagem em Páginas do Facebook para este site: o canais-dark já lê o RSS e divulga. Se o teste der "acesso negado", o firewall do Cloudflare está barrando o caminho `/wp-json/`.

A capa vira JPEG pelo Cloudflare Images (até 5.000 conversões por mês no plano grátis); se falhar, vai a imagem original. Testes: `npm test`.
