import { getPosts, postPath } from '../lib/posts';
import { SITE_URL } from '../lib/i18n';

// Resumo do site para as buscas com IA (formato llms.txt).
export async function GET() {
  const posts = (await getPosts('pt')).filter((p) => p.data.category !== 'desafios');
  const lines = [
    '# Clube de Xadrez AJAX',
    '',
    '> Clube de xadrez 100% online, fundado em 2000 por Rafael Cruz. O app AJAX tem partidas ao vivo, problema do dia, treino guiado e análise das partidas em português. O blog tem guias em português, inglês e espanhol.',
    '',
    '## Páginas principais',
    `- [O app AJAX](${SITE_URL}/): partidas, treino e competições do clube`,
    `- [Blog](${SITE_URL}/blog): guias de xadrez para todos os níveis`,
    `- [Desafio do dia](${SITE_URL}/blog/categoria/desafios): um problema de xadrez por dia, com solução comentada`,
    `- [Sobre o clube](${SITE_URL}/sobre)`,
    `- [Autor: Rafael Cruz](${SITE_URL}/autor/rafael-cruz)`,
    '',
    '## Guias',
    ...posts.map((p) => `- [${p.data.title}](${SITE_URL}${postPath(p)}): ${p.data.description}`),
    '',
  ];
  return new Response(lines.join('\n'), { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
}
