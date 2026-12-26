// Posts com data futura ainda não viram página no build de produção.
// Depois do build, um link para um post que ainda não existe vira texto
// simples. Quando o post entra no ar (o site é refeito todo dia às 6h),
// o link volta sozinho.
import { readdir, readFile, writeFile, access } from 'node:fs/promises';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

async function htmlFiles(dir) {
  const out = [];
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    const p = join(dir, entry.name);
    if (entry.isDirectory()) out.push(...(await htmlFiles(p)));
    else if (entry.name.endsWith('.html')) out.push(p);
  }
  return out;
}

const exists = (p) => access(p).then(() => true, () => false);

export default function linksAgendados() {
  return {
    name: 'links-agendados',
    hooks: {
      'astro:build:done': async ({ dir, logger }) => {
        const root = fileURLToPath(dir);
        const cache = new Map();
        const pageExists = async (path) => {
          if (!cache.has(path)) cache.set(path, await exists(join(root, `${path}.html`)));
          return cache.get(path);
        };
        let removed = 0;
        const re = /<a\b[^>]*\bhref="((?:\/en|\/es)?\/blog\/[^"#?]+)(?:#[^"]*)?"[^>]*>([\s\S]*?)<\/a>/g;
        for (const file of await htmlFiles(root)) {
          const html = await readFile(file, 'utf8');
          const hits = [...html.matchAll(re)];
          if (!hits.length) continue;
          let out = html;
          for (const m of hits) {
            if (await pageExists(m[1])) continue;
            out = out.replace(m[0], m[2]);
            removed++;
          }
          if (out !== html) await writeFile(file, out);
        }
        logger.info(`${removed} link(s) para posts agendados viraram texto`);
      },
    },
  };
}
