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
