# Web app do Clube de Xadrez AJAX

React + Vite + TypeScript. Usa o mesmo backend (`backend/`) e a mesma engine (`node-api/`) do app Expo.

## Rodar

```bash
cp .env.example .env.local   # endereços do backend e do node-api
npm install
npm run dev                  # http://localhost:5173
```

`npm run lint`, `npm test` e `npm run build` (inclui a verificação de tipos) são os mesmos da CI. Requer Node 22.22 ou mais novo.

## Publicar

`Dockerfile` gera o site e o serve com nginx na porta 80, com os endereços de produção como padrão.

- `VITE_API_URL` e `VITE_NODE_URL` são argumentos de build, não variáveis de execução.
- O endereço do web app precisa estar em `CORS_ALLOWED_ORIGINS` do backend.
- Endereço oficial: `https://app.ajaxclube.com.br`, no Cloudflare (Workers com arquivos estáticos), publicado a cada merge na `main`. É o valor padrão de `WEB_APP_URL` no backend.
- No Cloudflare: repositório ligado pelo Git, raiz `web`, build `npm run build`, implantação `npx wrangler deploy`, variáveis de build `VITE_API_URL` e `VITE_NODE_URL`. `wrangler.jsonc` faz rotas desconhecidas abrirem o `index.html`, e `public/_headers` tem o mesmo cache do `nginx.conf`.
- Versões de prévia do Cloudflare não estão no CORS do backend, então login e dados só funcionam no endereço oficial.
- `vercel.json` é do teste no Vercel e sai quando o Cloudflare estiver no ar.

## Onde mexer

- Cores: `src/styles/tokens.css`.
- Logo dentro das telas: `src/assets/brand/`. Para trocar, substitua os dois arquivos com o mesmo nome (versões para fundo escuro).
- Peças: `src/assets/pieces/` (`wk.webp` = rei branco).
- Regras da partida contra a IA: `src/lib/aiGame.ts`.
