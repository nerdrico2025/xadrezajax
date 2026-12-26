// Plugin de Markdown do site AJAX.
//   ```diagrama  -> tabuleiro em SVG com as peças do app
//   ```youtube   -> vídeo do canal que só carrega no clique
import { diagramaSVG, lerBlocoDiagrama } from './diagrama.mjs';

function esc(s) {
  return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}

function youtubeHTML(texto) {
  const o = {};
  for (const linha of texto.split('\n')) {
    const m = linha.match(/^\s*(\w+)\s*:\s*(.*)$/);
    if (m) o[m[1]] = m[2].trim();
  }
  if (!/^[A-Za-z0-9_-]{6,20}$/.test(o.id ?? '')) throw new Error('Bloco youtube sem id válido');
  const titulo = esc(o.title ?? o.titulo ?? 'Vídeo do Clube de Xadrez AJAX');
  return `<figure class="video"><button class="yt" type="button" data-yt="${o.id}" aria-label="${titulo}"><img src="https://i.ytimg.com/vi/${o.id}/hqdefault.jpg" alt="" loading="lazy" width="480" height="360"><span class="yt-play" aria-hidden="true"></span></button><figcaption>${titulo}</figcaption></figure>`;
}

function walk(node, fn) {
  if (!node.children) return;
  node.children = node.children.map((c) => fn(c) ?? c);
  for (const c of node.children) walk(c, fn);
}

export default function remarkAjax() {
  return (tree) => {
    walk(tree, (node) => {
      if (node.type !== 'code') return null;
      if (node.lang === 'diagrama') return { type: 'html', value: diagramaSVG(lerBlocoDiagrama(node.value)) };
      if (node.lang === 'youtube') return { type: 'html', value: youtubeHTML(node.value) };
      return null;
    });
  };
}
