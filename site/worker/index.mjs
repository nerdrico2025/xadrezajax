// Entrada do Wordbee no site do AJAX. Os artigos saem só em português, 1 por dia.
import {criarEntrada} from './entrada.mjs';

export const cfg = {
  nome: 'Clube de Xadrez AJAX',
  usuario: 'wordbee',
  site: 'https://ajaxclube.com.br',
  repo: 'nerdrico2025/xadrezajax',
  pastaPosts: 'site/src/content/blog/pt/wordbee',
  pastaManual: 'site/src/content/blog/pt',
  pastaCapas: 'site/public/capas/wordbee',
  urlCapas: '/capas/wordbee',
  capa: {width: 1200, height: 630},
  maxDescricao: 165,
  // Os posts escritos à mão vão até 2027-01-12. O Wordbee começa no dia seguinte e
  // cada artigo ocupa o próximo dia livre. Se agendar mais posts à mão, mude esta data.
  inicio: '2027-01-13',
  umPorDia: true,
  sempreRascunho: false,
  // O Wordbee guarda o id: nunca mude nem reaproveite um número.
  categorias: [
    {id: 1, slug: 'primeiros-passos', nome: 'Primeiros passos', descricao: 'Regras, peças e tudo o que você precisa para jogar a primeira partida.'},
    {id: 2, slug: 'aberturas', nome: 'Aberturas', descricao: 'Como começar bem a partida, entendendo as ideias e não só decorando lances.'},
    {id: 3, slug: 'taticas-e-treino', nome: 'Táticas e treino', descricao: 'Os padrões que decidem partidas e como treinar para enxergá-los.'},
    {id: 4, slug: 'partidas-e-historia', nome: 'Partidas e história', descricao: 'Partidas famosas, campeões e a história do xadrez.'},
  ],
  link: (slug) => `https://ajaxclube.com.br/blog/${slug}`,
  arquivo: ({titulo, descricao, dia, slug, categoria, html, capa}) => [
    '---',
    `title: ${JSON.stringify(titulo)}`,
    `description: ${JSON.stringify(descricao)}`,
    'lang: pt',
    `key: ${JSON.stringify(`wordbee-${slug}`)}`,
    `slug: ${JSON.stringify(slug)}`,
    `category: ${categoria.slug}`,
    `date: ${dia}`,
    ...(capa ? [`cover: ${JSON.stringify(capa)}`] : []),
    '---', '', html, '',
  ].join('\n'),
};

export default criarEntrada(cfg);
