import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import remarkAjax from './src/lib/remark-ajax.mjs';

// Enquanto o site não for lançado, SITE_PREVIEW=1 marca todas as páginas
// como noindex (prévia fora do Google).
export default defineConfig({
  site: 'https://ajaxclube.com.br',
  trailingSlash: 'never',
  build: { format: 'file' },
  i18n: {
    defaultLocale: 'pt',
    locales: ['pt', 'en', 'es'],
    routing: { prefixDefaultLocale: false },
  },
  integrations: [
    sitemap({
      i18n: {
        defaultLocale: 'pt',
        locales: { pt: 'pt-BR', en: 'en', es: 'es' },
      },
    }),
  ],
  markdown: {
    remarkPlugins: [remarkAjax],
  },
});
