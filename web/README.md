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

- `VITE_API_URL` e `VITE_NODE_URL` entram no build, não em tempo de execução.
- O endereço do web app precisa estar em `CORS_ALLOWED_ORIGINS` do backend.
- As rotas são URLs reais: o servidor estático deve responder `index.html` para caminhos desconhecidos.

## Onde mexer

- Cores: `src/styles/tokens.css`.
- Peças: `src/assets/pieces/` (`wk.webp` = rei branco).
- Regras da partida contra a IA: `src/lib/aiGame.ts`.
