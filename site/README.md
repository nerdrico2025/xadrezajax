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

## Calendário do blog

| Dia | Além do desafio do dia | Quem escreve |
|---|---|---|
| Seg, qua, sex | Abertura | aqui, com diagramas |
| Ter | Grande partida | aqui, com diagramas |
| Qui | Jogadores e curiosidades | Wordbee, só texto |
| Qualquer dia | Notícias, depois de revisadas (cada uma chega como PR) | Wordbee, só texto |
| Sáb, dom | Só o desafio (ou outro guia já pronto) | |

O desafio do dia sai sozinho às 6h, pelo workflow `site-publicacao.yml`: `node scripts/desafio.mjs` pega o puzzle do dia do Lichess (o mesmo que o canais-dark usa nos vídeos), confere a solução e grava `src/content/blog/pt/desafios/<dia>.md`; `scripts/capas.py <arquivo>` faz a capa. Puzzle repetido ou com mate mais rápido que a solução é trocado por outro. Se falhar, o GitHub manda e-mail: rode o workflow de novo. O desafio não entra no `feed.xml`, porque o vídeo dele já sai nas redes. No blog, só o mais novo aparece na lista; os outros ficam em `/blog/categoria/desafios`. Os desafios ficam fora dos buscadores (`NOINDEX` em `src/lib/i18n.ts` e o filtro do sitemap em `astro.config.mjs`) até o site passar na revisão do AdSense.

O desafio, as notícias e os artigos do Wordbee são assinados por "Equipe AJAX"; os outros posts, por Rafael Cruz (`byTeam` em `src/lib/posts.ts`).

## Entrada do Wordbee

O Wordbee publica aqui como se o site fosse um WordPress. O código fica em `worker/`: `entrada.mjs` é igual nos sites do AJAX e do Dieta 300 (mude nos 2), e `index.mjs` tem o que é próprio deste site. As páginas continuam estáticas; só `/wp-json/*` passa pelo Worker.

Cada artigo vira 1 commit na `main`, com data no próximo dia livre a partir de `inicio`, entre os dias da semana da categoria (`semana`, em `worker/index.mjs`): "Partidas e história" sai às quintas, e as outras no fim de semana. A exceção é "Notícias" (`imediata` e `revisar`): não espera `inicio` e vira PR; sai no ar quando alguém faz o merge. Para a fila das quintas não crescer, a linha do Wordbee deve gerar 1 artigo por semana. Sai no máximo 1 por dia, e o desafio do dia não ocupa a vaga. Ao agendar mais posts à mão, mude `inicio` para depois do último. O endereço que o Wordbee mostra só abre no dia do post; por isso a resposta diz `status: future` e a `date`, como no WordPress. Um artigo enviado como rascunho vira PR. Os artigos saem só em português.

Para ligar:

1. No GitHub, em Settings > Developer settings > Fine-grained tokens, crie um token só para o repositório `nerdrico2025/xadrezajax`, com **Contents** e **Pull requests** em leitura e escrita. Anote a validade: quando vencer, o Wordbee passa a dar erro.
2. No Cloudflare, no Worker deste site, em Settings > Variables and Secrets, crie 2 itens do tipo **Secret**: `GITHUB_TOKEN` (o token) e `WORDBEE_SENHA` (uma senha sua, com 20 caracteres ou mais, diferente em cada site).
3. No Wordbee, em Sites WordPress > Adicionar: a URL do site, o usuário `wordbee` e a mesma senha. Clique em **Testar conexão**.

Deixe desligada, no Wordbee, a postagem em Páginas do Facebook para este site: o canais-dark já lê o RSS e divulga. Se o teste der "acesso negado", o firewall do Cloudflare está barrando o caminho `/wp-json/`.

A capa vira JPEG pelo Cloudflare Images (até 5.000 conversões por mês no plano grátis); se falhar, vai a imagem original. Testes: `npm test`.

## Grupos do clube

A página `/grupo` mostra os botões dos grupos de WhatsApp e do Facebook. Os links ficam em `src/lib/grupos.mjs`: enquanto o do WhatsApp estiver vazio, o botão dele, o bloco "Entre no grupo do clube" no fim dos posts e a linha da página inicial não aparecem. Os botões passam por `/grupo/whatsapp` e `/grupo/facebook`, que o Worker redireciona ao convite. Cada clique deixa nos registros do Worker (Workers Logs) uma linha `{"evento":"grupo","destino":...,"origem":...}`; a origem vem de `?origem=` (por exemplo `/grupo?origem=anuncio-meta`).
