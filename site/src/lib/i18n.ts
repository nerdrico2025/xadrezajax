export type Lang = 'pt' | 'en' | 'es';
export const LANGS: Lang[] = ['pt', 'en', 'es'];
export const HREFLANG: Record<Lang, string> = { pt: 'pt-BR', en: 'en', es: 'es' };
export const OG_LOCALE: Record<Lang, string> = { pt: 'pt_BR', en: 'en_US', es: 'es_ES' };
export const LANG_NAME: Record<Lang, string> = { pt: 'Português', en: 'English', es: 'Español' };

export const SITE_URL = 'https://ajaxclube.com.br';
export const APP_URL = 'https://app.ajaxclube.com.br';
/** Cadastro do app. Quem já entrou na conta vai direto para o início do app. */
export const SIGNUP_URL = `${APP_URL}/cadastro`;
export const YOUTUBE_URL = 'https://www.youtube.com/@ClubedeXadrezAJAX';

export const prefix = (lang: Lang) => (lang === 'pt' ? '' : `/${lang}`);

/** Páginas fixas, com o endereço de cada idioma. */
export const PAGES = {
  home: { pt: '/', en: '/en', es: '/es' },
  blog: { pt: '/blog', en: '/en/blog', es: '/es/blog' },
  about: { pt: '/sobre', en: '/en/about', es: '/es/sobre' },
  author: { pt: '/autor/rafael-cruz', en: '/en/author/rafael-cruz', es: '/es/autor/rafael-cruz' },
  contact: { pt: '/contato', en: '/en/contact', es: '/es/contacto' },
  privacy: { pt: '/privacidade', en: '/en/privacy', es: '/es/privacidad' },
  terms: { pt: '/termos', en: '/en/terms', es: '/es/terminos' },
  method: { pt: '/como-produzimos', en: '/en/how-we-write', es: '/es/como-escribimos' },
} as const satisfies Record<string, Record<Lang, string>>;
export type PageKey = keyof typeof PAGES;

export const CATEGORIES = {
  'primeiros-passos': {
    slug: { pt: 'primeiros-passos', en: 'first-steps', es: 'primeros-pasos' },
    name: { pt: 'Primeiros passos', en: 'First steps', es: 'Primeros pasos' },
    desc: {
      pt: 'Regras, peças e tudo o que você precisa para jogar a primeira partida.',
      en: 'Rules, pieces and everything you need to play your first game.',
      es: 'Reglas, piezas y todo lo que necesitas para jugar tu primera partida.',
    },
  },
  aberturas: {
    slug: { pt: 'aberturas', en: 'openings', es: 'aperturas' },
    name: { pt: 'Aberturas', en: 'Openings', es: 'Aperturas' },
    desc: {
      pt: 'Como começar bem a partida, entendendo as ideias e não só decorando lances.',
      en: 'How to start the game well by understanding the ideas, not just memorizing moves.',
      es: 'Cómo empezar bien la partida entendiendo las ideas, no solo memorizando jugadas.',
    },
  },
  'taticas-e-treino': {
    slug: { pt: 'taticas-e-treino', en: 'tactics-and-training', es: 'tactica-y-entrenamiento' },
    name: { pt: 'Táticas e treino', en: 'Tactics and training', es: 'Táctica y entrenamiento' },
    desc: {
      pt: 'Os padrões que decidem partidas e como treinar para enxergá-los.',
      en: 'The patterns that decide games and how to train to spot them.',
      es: 'Los patrones que deciden partidas y cómo entrenar para verlos.',
    },
  },
  'partidas-e-historia': {
    slug: { pt: 'partidas-e-historia', en: 'games-and-history', es: 'partidas-e-historia' },
    name: { pt: 'Partidas e história', en: 'Games and history', es: 'Partidas e historia' },
    desc: {
      pt: 'As partidas e os jogadores que mudaram o xadrez, comentados em linguagem simples.',
      en: 'The games and players that changed chess, explained in plain language.',
      es: 'Las partidas y los jugadores que cambiaron el ajedrez, explicados con palabras simples.',
    },
  },
  desafios: {
    slug: { pt: 'desafios', en: 'challenges', es: 'desafios' },
    name: { pt: 'Desafio do dia', en: 'Daily challenge', es: 'Desafío del día' },
    desc: {
      pt: 'Um desafio de xadrez por dia, com dica e solução comentada.',
      en: 'One chess challenge a day, with a hint and the explained solution.',
      es: 'Un desafío de ajedrez al día, con pista y solución comentada.',
    },
  },
  noticias: {
    slug: { pt: 'noticias', en: 'news', es: 'noticias' },
    name: { pt: 'Notícias', en: 'News', es: 'Noticias' },
    desc: {
      pt: 'O que acontece no xadrez, no Brasil e no mundo.',
      en: 'What is happening in chess, in Brazil and around the world.',
      es: 'Lo que pasa en el ajedrez, en Brasil y en el mundo.',
    },
  },
} as const;
export type CategoryKey = keyof typeof CATEGORIES;
/**
 * Categorias fora dos buscadores (noindex e fora do sitemap). Os desafios são curtos e montados por um programa:
 * enquanto o site não passa na revisão do AdSense, só os guias aparecem na busca. O filtro do sitemap fica em
 * astro.config.mjs.
 */
export const NOINDEX: readonly CategoryKey[] = ['desafios'];
/** Categorias com página no idioma: o desafio do dia e as notícias só saem em português. */
export const categoriesOf = (lang: Lang) =>
  (Object.keys(CATEGORIES) as CategoryKey[]).filter((k) => (k !== 'desafios' && k !== 'noticias') || lang === 'pt');

export const categoryPath = (cat: CategoryKey, lang: Lang) =>
  `${prefix(lang)}/blog/${lang === 'en' ? 'category' : 'categoria'}/${CATEGORIES[cat].slug[lang]}`;

export const T = {
  pt: {
    siteName: 'Clube de Xadrez AJAX',
    tagline: 'Jogue, treine e evolua no xadrez',
    nav: { blog: 'Blog', app: 'O app', about: 'Sobre', signup: 'Criar conta', menu: 'Menu' },
    footer: {
      about: 'Sobre o clube', author: 'Autor', contact: 'Contato', privacy: 'Política de privacidade',
      terms: 'Termos de uso', method: 'Como produzimos o conteúdo', rights: 'Todos os direitos reservados.',
      channels: 'Canais',
    },
    blog: {
      title: 'Blog do Clube de Xadrez AJAX',
      desc: 'Guias, táticas, aberturas, partidas comentadas e história do xadrez.',
      readMore: 'Ler o post', pillar: 'Guia completo', minutes: 'min de leitura', by: 'Por',
      published: 'Publicado em', updated: 'Atualizado em', faq: 'Perguntas frequentes',
      related: 'Leia também', categories: 'Categorias', allPosts: 'Todos os posts',
      ctaTitle: 'Treine isso no app AJAX', ctaText: 'Problemas do dia, partidas contra a IA e a análise das suas partidas em português.',
      ctaButton: 'Criar conta grátis', breadcrumbHome: 'Início', fromClub: 'Do clube',
      team: 'Equipe AJAX', teamBio: 'Textos feitos com a ajuda de programas e IA.', teamLink: 'Como produzimos o conteúdo',
    },
    langLabel: 'Idioma',
  },
  en: {
    siteName: 'Clube de Xadrez AJAX',
    tagline: 'Play, train and improve at chess',
    nav: { blog: 'Blog', app: 'The app', about: 'About', signup: 'Sign up', menu: 'Menu' },
    footer: {
      about: 'About the club', author: 'Author', contact: 'Contact', privacy: 'Privacy policy',
      terms: 'Terms of use', method: 'How we write', rights: 'All rights reserved.', channels: 'Channels',
    },
    blog: {
      title: 'Clube de Xadrez AJAX blog',
      desc: 'Guides, tactics, openings, annotated games and chess history.',
      readMore: 'Read the post', pillar: 'Complete guide', minutes: 'min read', by: 'By',
      published: 'Published on', updated: 'Updated on', faq: 'Frequently asked questions',
      related: 'Read next', categories: 'Categories', allPosts: 'All posts',
      ctaTitle: 'Practice this in the AJAX app', ctaText: 'Daily challenges, games against the AI and a review of your own games.',
      ctaButton: 'Create a free account', breadcrumbHome: 'Home', fromClub: 'From the club',
      team: 'AJAX team', teamBio: 'Written with the help of software and AI.', teamLink: 'How we write',
    },
    langLabel: 'Language',
  },
  es: {
    siteName: 'Clube de Xadrez AJAX',
    tagline: 'Juega, entrena y mejora en el ajedrez',
    nav: { blog: 'Blog', app: 'La app', about: 'Sobre el club', signup: 'Crear cuenta', menu: 'Menú' },
    footer: {
      about: 'Sobre el club', author: 'Autor', contact: 'Contacto', privacy: 'Política de privacidad',
      terms: 'Términos de uso', method: 'Cómo escribimos', rights: 'Todos los derechos reservados.', channels: 'Canales',
    },
    blog: {
      title: 'Blog del Clube de Xadrez AJAX',
      desc: 'Guías, táctica, aperturas, partidas comentadas e historia del ajedrez.',
      readMore: 'Leer el post', pillar: 'Guía completa', minutes: 'min de lectura', by: 'Por',
      published: 'Publicado el', updated: 'Actualizado el', faq: 'Preguntas frecuentes',
      related: 'Sigue leyendo', categories: 'Categorías', allPosts: 'Todos los posts',
      ctaTitle: 'Entrena esto en la app AJAX', ctaText: 'Problemas del día, partidas contra la IA y el análisis de tus partidas.',
      ctaButton: 'Crear cuenta gratis', breadcrumbHome: 'Inicio', fromClub: 'Del club',
      team: 'Equipo AJAX', teamBio: 'Textos hechos con la ayuda de programas e IA.', teamLink: 'Cómo escribimos',
    },
    langLabel: 'Idioma',
  },
} as const;

export function formatDate(d: Date, lang: Lang) {
  return d.toLocaleDateString(HREFLANG[lang], { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });
}
