// Na prévia, nada é indexado. No ar, todos os robôs de busca, inclusive os das
// buscas com IA, podem ler o site.
export function GET() {
  const preview = process.env.SITE_PREVIEW === '1';
  const body = preview
    ? 'User-agent: *\nDisallow: /\n'
    : [
        'User-agent: *',
        'Allow: /',
        '',
        '# Buscas com IA',
        'User-agent: OAI-SearchBot',
        'Allow: /',
        'User-agent: ChatGPT-User',
        'Allow: /',
        'User-agent: PerplexityBot',
        'Allow: /',
        'User-agent: Claude-SearchBot',
        'Allow: /',
        '',
        'Sitemap: https://ajaxclube.com.br/sitemap-index.xml',
        '',
      ].join('\n');
  return new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
}
