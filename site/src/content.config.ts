import { defineCollection } from 'astro:content';
import { z } from 'astro/zod';
import { glob } from 'astro/loaders';

const blog = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/blog' }),
  schema: z.object({
    title: z.string(),
    description: z.string().max(170),
    lang: z.enum(['pt', 'en', 'es']),
    /** Mesma chave nas 3 versões de um post (liga as traduções). */
    key: z.string(),
    slug: z.string(),
    category: z.enum(['primeiros-passos', 'aberturas', 'taticas-e-treino', 'partidas-e-historia', 'desafios', 'noticias']),
    date: z.coerce.date(),
    updated: z.coerce.date().optional(),
    pillar: z.boolean().default(false),
    fromClub: z.boolean().default(false),
    /** Posição da capa (FEN) e casas marcadas. */
    coverFen: z.string().optional(),
    /** Imagem de capa em public/capas/wordbee (artigos do Wordbee, no lugar da posição). */
    cover: z.string().optional(),
    /** Capa vista do lado das pretas. */
    coverFlip: z.boolean().default(false),
    /** Id do puzzle do Lichess (posts de scripts/desafio.mjs). */
    puzzle: z.string().optional(),
    coverSquares: z.array(z.string()).default([]),
    faq: z.array(z.object({ q: z.string(), a: z.string() })).default([]),
    tags: z.array(z.string()).default([]),
    draft: z.boolean().default(false),
  }).refine((d) => d.coverFen || d.cover || d.key.startsWith('wordbee-'), 'falta coverFen'),
});

const paginas = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/paginas' }),
  schema: z.object({
    title: z.string(),
    description: z.string().max(170),
    lang: z.enum(['pt', 'en', 'es']),
    key: z.enum(['about', 'author', 'contact', 'privacy', 'terms', 'method']),
    updated: z.coerce.date(),
  }),
});

export const collections = { blog, paginas };
