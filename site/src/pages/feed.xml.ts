import { getPosts, postPath, coverPath } from '../lib/posts';
import { SITE_URL } from '../lib/i18n';

// Feed RSS dos posts publicados em português. O robô dos canais lê este feed e
// posta cada artigo novo na página do Facebook do clube. Leitores de RSS e
// buscadores também usam.
const esc = (s: string) =>
  s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

export async function GET() {
  // Sem os desafios: o vídeo e o post do mesmo desafio já saem nas redes pelo canais-dark.
  const posts = (await getPosts('pt')).filter((p) => p.data.category !== 'desafios').slice(0, 50);
  const itens = posts.map((p) => {
    const url = `${SITE_URL}${postPath(p)}`;
    return [
      '    <item>',
      `      <title>${esc(p.data.title)}</title>`,
      `      <link>${url}</link>`,
      `      <guid isPermaLink="true">${url}</guid>`,
      `      <pubDate>${new Date(`${p.data.date.toISOString().slice(0, 10)}T09:00:00Z`).toUTCString()}</pubDate>`,
      `      <description>${esc(p.data.description)}</description>`,
      `      <enclosure url="${SITE_URL}${coverPath(p)}" type="${/\.jpe?g$/.test(coverPath(p)) ? 'image/jpeg' : 'image/png'}" length="0"/>`,
      '    </item>',
    ].join('\n');
  });
  const xml = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">',
    '  <channel>',
    '    <title>Clube de Xadrez AJAX</title>',
    `    <link>${SITE_URL}/blog</link>`,
    `    <atom:link href="${SITE_URL}/feed.xml" rel="self" type="application/rss+xml"/>`,
    '    <description>Guias de xadrez do Clube de Xadrez AJAX, que ensina xadrez desde 2000.</description>',
    '    <language>pt-BR</language>',
    ...itens,
    '  </channel>',
    '</rss>',
    '',
  ].join('\n');
  return new Response(xml, { headers: { 'Content-Type': 'application/rss+xml; charset=utf-8' } });
}
