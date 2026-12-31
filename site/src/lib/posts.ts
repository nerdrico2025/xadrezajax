import { getCollection, type CollectionEntry } from 'astro:content';
import { categoriesOf, prefix, type Lang } from './i18n';

export type Post = CollectionEntry<'blog'>;

const preview = () => process.env.SITE_PREVIEW === '1';

/** Posts publicados: data já chegou (horário de Brasília) e não é rascunho. Na prévia, todos. */
export async function getPosts(lang?: Lang): Promise<Post[]> {
  // A data do post é só o dia (AAAA-MM-DD). Ele entra no ar quando esse dia
  // chega no horário de Brasília.
  const hoje = new Date().toLocaleDateString('en-CA', { timeZone: 'America/Sao_Paulo' });
  const all = await getCollection('blog', (p) => {
    if (lang && p.data.lang !== lang) return false;
    if (preview()) return true;
    return !p.data.draft && p.data.date.toISOString().slice(0, 10) <= hoje;
  });
  return all.sort((a, b) => b.data.date.getTime() - a.data.date.getTime());
}

/** Categorias do idioma que já têm post no ar. */
export async function liveCategories(lang: Lang) {
  const comPost = new Set((await getPosts(lang)).map((p) => p.data.category));
  return categoriesOf(lang).filter((c) => comPost.has(c));
}

export const postPath = (p: Post) => `${prefix(p.data.lang)}/blog/${p.data.slug}`;
export const coverPath = (p: Post) => {
  if (p.data.cover) return `/capas/wordbee/${p.data.cover}`;
  // Artigo do Wordbee que chegou sem imagem
  if (!p.data.coverFen) return '/img/og-padrao.png';
  return `/capas/${p.data.key}-${p.data.lang}.png`;
};

/**
 * Post assinado pela equipe, e não pelo Rafael: o desafio montado por programa e os artigos do Wordbee
 * (as notícias e os textos sobre jogadores).
 */
export const byTeam = (p: Post) =>
  p.data.category === 'desafios' || p.data.category === 'noticias' || p.data.key.startsWith('wordbee-');

export function readingMinutes(body: string | undefined) {
  const words = (body ?? '').replace(/```[\s\S]*?```/g, ' ').split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.round(words / 220));
}

export async function translations(p: Post) {
  const all = await getPosts();
  const out: Partial<Record<Lang, string>> = {};
  for (const x of all) if (x.data.key === p.data.key) out[x.data.lang] = postPath(x);
  return out;
}
