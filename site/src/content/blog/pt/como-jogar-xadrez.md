---
title: "Como jogar xadrez: guia completo para começar do zero"
description: "Como jogar xadrez do zero: tabuleiro, como cada peça se move, xeque-mate, roque, en passant, promoção, valor das peças e sua primeira partida."
lang: pt
key: como-jogar
slug: como-jogar-xadrez
category: primeiros-passos
date: 2026-12-26
pillar: true
fromClub: false
coverFen: "rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1"
coverSquares: ["d1", "d8"]
tags: ["regras do xadrez", "iniciantes", "como jogar xadrez", "movimento das peças", "xeque-mate"]
faq:
  - q: "Como jogar xadrez para iniciantes?"
    a: "Monte o tabuleiro com a casa branca à direita, aprenda como as 6 peças se movem e jogue sabendo que o objetivo é dar xeque-mate no rei do adversário. As brancas começam e cada jogador faz 1 lance por vez."
  - q: "Como montar o tabuleiro de xadrez corretamente?"
    a: "A casa do canto à direita de cada jogador é branca. As torres ficam nos cantos, depois os cavalos e os bispos, a dama na casa da sua cor e o rei ao lado dela. Os 8 peões ficam na fileira da frente."
  - q: "Quem começa no xadrez, as brancas ou as pretas?"
    a: "As brancas sempre fazem o primeiro lance. Depois os jogadores se alternam, 1 lance de cada vez, e não é permitido passar a vez."
  - q: "Qual a diferença entre xeque e xeque-mate?"
    a: "Xeque é quando o rei está sendo atacado e ainda pode escapar. Xeque-mate é quando o rei está atacado e não existe nenhum lance que o tire do ataque. O xeque-mate termina a partida."
  - q: "Quanto vale cada peça no xadrez?"
    a: "Pelos valores usados para orientar as trocas, o peão vale 1, o cavalo e o bispo valem 3, a torre vale 5 e a dama vale 9. O rei não tem valor, porque perder o rei é perder a partida."
  - q: "O que é afogamento no xadrez?"
    a: "Afogamento é quando o jogador da vez não está em xeque, mas não tem nenhum lance legal. A partida termina empatada, mesmo que o outro lado tenha muito mais material."
---

<p class="resposta"><strong>Para jogar xadrez, você monta o tabuleiro com a casa branca no canto direito, aprende como cada uma das 6 peças se move e tenta dar xeque-mate no rei do adversário.</strong> As brancas começam, cada jogador faz 1 lance por vez e a partida termina quando um rei é atacado sem ter como escapar, ou em empate.</p>

Este guia faz o caminho completo, na ordem em que eu ensino os meus alunos: o tabuleiro, a posição inicial, o movimento de cada peça, xeque e xeque-mate, as 3 regras especiais, como uma partida termina, o valor das peças, os princípios da abertura e uma primeira partida curta, com o mate que mais pega iniciante e a defesa contra ele. No fim há 2 problemas para você testar o que aprendeu.

## Como é o tabuleiro de xadrez?

O tabuleiro tem 64 casas, 32 claras e 32 escuras, em 8 linhas de 8. Por convenção as casas claras são chamadas de brancas e as escuras de pretas, seja qual for a cor real do seu tabuleiro.

A regra que mais se erra é a posição do tabuleiro. **A casa do canto à direita de cada jogador precisa ser branca.** Uma frase ajuda a lembrar: "branca à direita". Se o canto direito estiver escuro, gire o tabuleiro antes de colocar as peças.

### Colunas, fileiras e o nome das casas

As linhas verticais se chamam **colunas** e recebem letras de a até h, da esquerda para a direita do lado das brancas. As linhas horizontais se chamam **fileiras** e recebem números de 1 a 8, a partir do lado das brancas. As casas de mesma cor ligadas pelas pontas formam as **diagonais**.

Cada casa tem um nome: a letra da coluna mais o número da fileira. O canto esquerdo das brancas é a1, o canto direito é h1 e o centro tem as casas d4, e4, d5 e e5. Saber o nome das casas é o que permite ler livros, acompanhar aulas e anotar partidas. A notação de xadrez vai ganhar um guia próprio aqui no blog, mas para este texto basta saber que "Cf3" quer dizer "cavalo vai para f3".

## Como montar as peças no tabuleiro?

Cada jogador começa com 16 peças: 1 rei, 1 dama, 2 torres, 2 bispos, 2 cavalos e 8 peões. A montagem segue sempre a mesma ordem, começando pelos cantos.

1. As **torres** ficam nos cantos: a1 e h1 para as brancas, a8 e h8 para as pretas.
2. Os **cavalos** ficam ao lado das torres: b1 e g1, b8 e g8.
3. Os **bispos** ficam ao lado dos cavalos: c1 e f1, c8 e f8.
4. A **dama** fica na casa da sua cor: a dama branca em d1, que é branca, e a dama preta em d8, que é preta.
5. O **rei** fica na casa que sobra, ao lado da dama: e1 e e8.
6. Os **8 peões** ocupam a fileira da frente: a fileira 2 para as brancas e a 7 para as pretas.

```diagrama
fen: rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1
squares: h1, d1, d8
caption: A posição inicial. A casa h1, no canto direito das brancas, é branca. Cada dama começa na casa da sua cor: a branca em d1 e a preta em d8.
```

Repare que as damas ficam frente a frente na coluna d e os reis frente a frente na coluna e. Se os seus reis estiverem um diante da dama do adversário, a montagem está errada.

## Como cada peça se move?

Todas as peças, menos o cavalo, andam em linha e não podem pular por cima de outras peças. Uma peça pode ir para uma casa vazia ou para uma casa ocupada por uma peça do adversário, capturando essa peça. Nunca pode parar numa casa ocupada por uma peça da mesma cor. O guia [Como cada peça se move](/blog/como-as-pecas-se-movem) mostra cada uma com mais detalhes. Abaixo está o essencial de cada uma.

### Torre

A torre anda em linha reta pelas colunas e fileiras, quantas casas quiser, para frente, para trás e para os lados.

```diagrama
fen: 4k3/8/8/8/3R4/8/8/4K3 w - - 0 1
arrows: d4-d8, d4-d1, d4-a4, d4-h4
squares: d4
caption: A torre em d4 controla a coluna d e a fileira 4 inteiras, 14 casas no total.
```

### Bispo

O bispo anda na diagonal, quantas casas quiser. Por isso ele passa a partida inteira nas casas de uma só cor: cada jogador tem um bispo das casas brancas e um das casas pretas.

```diagrama
fen: 4k3/8/8/8/3B4/8/8/4K3 w - - 0 1
arrows: d4-a7, d4-h8, d4-a1, d4-g1
squares: d4
caption: O bispo em d4 anda pelas 2 diagonais que passam por essa casa, todas de casas pretas.
```

### Dama

A dama junta a torre e o bispo: anda em linha reta e na diagonal, quantas casas quiser. É a peça mais forte do jogo, e por isso perder a dama cedo costuma decidir a partida.

```diagrama
fen: 4k3/8/8/8/3Q4/8/8/4K3 w - - 0 1
arrows: d4-d8, d4-h8, d4-h4, d4-g1, d4-d1, d4-a1, d4-a4, d4-a7
squares: d4
caption: A dama no centro alcança 27 casas, em 8 direções.
```

### Rei

O rei anda 1 casa em qualquer direção. Ele é a peça mais importante, mas não pode ir para uma casa atacada por uma peça do adversário. Por isso os 2 reis nunca ficam lado a lado.

```diagrama
fen: 4k3/8/8/8/3K4/8/8/8 w - - 0 1
squares: c3, c4, c5, d3, d5, e3, e4, e5
caption: O rei em d4 pode ir para qualquer uma das 8 casas em volta dele.
```

### Cavalo

O cavalo anda em L: 2 casas numa direção e 1 casa para o lado. É a única peça que pula por cima das outras. Um detalhe ajuda muito: o cavalo sempre termina o lance numa casa de cor diferente da que saiu.

```diagrama
fen: 4k3/8/8/8/3N4/8/8/4K3 w - - 0 1
arrows: d4-b3, d4-b5, d4-c6, d4-e6, d4-f5, d4-f3, d4-e2, d4-c2
squares: d4
caption: Do centro, o cavalo alcança 8 casas. Ele saiu de uma casa preta e todas as casas de chegada são brancas.
```

O cavalo é a peça que mais dá garfo, o ataque a 2 peças ao mesmo tempo. Se você quiser ver isso em ação, o guia de [garfo no xadrez](/blog/garfo-no-xadrez) mostra os exemplos mais comuns.

### Peão

O peão é a única peça que não volta. Ele anda 1 casa para frente, e no seu primeiro lance pode andar 2. Mas ele captura de um jeito diferente: na diagonal, 1 casa à frente. Se houver uma peça bem na frente dele, o peão fica travado.

```diagrama
fen: 4k3/8/8/3p4/2P5/8/4P3/4K3 w - - 0 1
arrows: e2-e4, c4-d5
squares: d5
caption: O peão em e2 ainda não se moveu e pode ir até e4. O peão em c4 pode avançar para c5 ou capturar o peão preto em d5, na diagonal.
```

### Como funciona a captura?

Capturar é ir para a casa de uma peça do adversário e tirá-la do tabuleiro. A captura não é obrigatória no xadrez, ao contrário do jogo de damas. Na notação, o "x" marca a captura: "exd5" quer dizer que o peão da coluna e capturou em d5.

O rei é a única peça que nunca é capturada. Antes disso acontecer, a partida já terminou em xeque-mate.

## O que é xeque e como sair dele?

Xeque é quando o rei está sendo atacado por uma peça do adversário. O jogador em xeque é obrigado a resolver o ataque no mesmo lance. Também é proibido fazer um lance que deixe o próprio rei em xeque.

Existem só 3 formas de sair do xeque:

1. **Mover o rei** para uma casa que não esteja atacada.
2. **Capturar** a peça que dá o xeque.
3. **Bloquear**, colocando uma peça entre o rei e a peça que ataca. Isso não funciona contra o cavalo, que pula, nem contra uma peça colada no rei.

```diagrama
fen: 4k3/8/8/8/1b6/8/8/4RK2 b - - 0 1
arrows: e1-e8, b4-e1
squares: e8
caption: A torre em e1 dá xeque no rei preto. As pretas podem mover o rei, bloquear com Be7 ou capturar a torre com Bxe1, que é o melhor lance.
```

Nessa posição as pretas têm exatamente 6 lances legais, e todos resolvem o xeque: 4 lances de rei, o bloqueio e a captura. Qualquer outro lance seria ilegal.

## O que é xeque-mate?

Xeque-mate, ou só mate, é o xeque do qual não há saída: o rei não tem casa livre, ninguém captura o atacante e ninguém consegue bloquear. Quem dá o mate vence a partida na hora.

```diagrama
fen: 7k/6Q1/6K1/8/8/8/8/8 b - - 0 1
arrows: g6-g7
squares: h8
caption: Xeque-mate. A dama em g7 ataca o rei e todas as casas de fuga, e o rei branco protege a dama, então o rei preto não pode capturá-la.
```

Esse mate de dama e rei contra o rei sozinho é um dos primeiros que todo jogador precisa saber dar. Ele aparece muito no fim das partidas, depois que um peão vira dama.

## Quais são as regras especiais do xadrez?

São 3 regras que confundem quem está começando: o roque, a captura en passant e a promoção. Todas aparecem em partidas reais, então vale conhecer cada detalhe. Elas têm um guia próprio: [Roque, en passant e promoção](/blog/roque-en-passant-promocao).

### Roque

O roque é o único lance em que 2 peças se movem ao mesmo tempo: o rei anda 2 casas na direção de uma torre, e a torre pula para o outro lado do rei. Ele serve para proteger o rei e ativar a torre.

```diagrama
fen: 4k3/8/8/8/8/8/PPPPPPPP/R3K2R w KQ - 0 1
arrows: e1-g1, h1-f1, e1-c1, a1-d1
squares: e1
caption: No roque pequeno (O-O) o rei vai para g1 e a torre para f1. No roque grande (O-O-O) o rei vai para c1 e a torre para d1.
```

O roque só é permitido quando tudo isto é verdade:

1. O rei e aquela torre ainda não se moveram na partida.
2. Não há nenhuma peça entre o rei e a torre.
3. O rei não está em xeque.
4. O rei não passa por uma casa atacada nem termina numa casa atacada.

A torre pode estar atacada, e no roque grande a casa b1 pode estar atacada, porque o rei não passa por ela. O que conta é o caminho do rei.

### En passant

Quando um peão anda 2 casas no primeiro lance e para ao lado de um peão do adversário, esse peão pode capturá-lo como se ele tivesse andado só 1 casa. A captura en passant só pode ser feita no lance imediatamente seguinte. Se você não fizer na hora, perde o direito.

```diagrama
fen: 4k3/8/8/3pP3/8/8/8/4K3 w - d6 0 1
arrows: e5-d6
squares: d5
caption: As pretas acabaram de jogar d7-d5. O peão branco em e5 captura en passant: vai para d6 e o peão de d5 sai do tabuleiro. O lance se escreve exd6 e.p.
```

### Promoção

Quando um peão chega à última fileira, ele é trocado na hora por uma dama, torre, bispo ou cavalo da mesma cor, à escolha do jogador. Quase sempre a escolha é a dama. Você pode ter 2 damas ou mais no tabuleiro ao mesmo tempo.

```diagrama
fen: 4k3/1P6/8/8/8/8/8/4K3 w - - 0 1
arrows: b7-b8
squares: b8
caption: O peão em b7 avança para b8 e vira dama. A nova dama já dá xeque pela fileira 8. O lance se escreve b8=D+.
```

## Como termina uma partida de xadrez?

Uma partida pode terminar com vitória de um lado ou em empate. Estas são as formas mais comuns.

| Final | O que acontece | Resultado |
|---|---|---|
| Xeque-mate | O rei está em xeque e não tem saída | Vence quem deu o mate |
| Abandono | Um jogador desiste da partida | Vence o adversário |
| Tempo | O relógio de um jogador chega a zero | Em regra vence o adversário, mas é empate se ele não tiver material para dar mate |
| Afogamento | O jogador da vez não está em xeque e não tem lance legal | Empate |
| Acordo | Os 2 jogadores combinam o empate | Empate |
| Repetição | A mesma posição aparece 3 vezes | Empate, se um jogador pedir |
| Regra dos 50 lances | 50 lances de cada lado sem captura nem lance de peão | Empate, se um jogador pedir |
| Material insuficiente | Nenhum lado tem peças para dar mate, como rei contra rei | Empate |

O afogamento é o que mais pega iniciantes, porque acontece justamente quando um lado está ganhando com folga. Ele também vai ter um guia próprio aqui no blog.

```diagrama
fen: k7/P7/1K6/8/8/8/8/8 b - - 0 1
squares: a8
caption: Afogamento. As pretas jogam, o rei em a8 não está em xeque, mas b8 é atacada pelo peão, b7 pelo rei branco e o peão de a7 está protegido por ele. Sem lance legal, é empate.
```

## Quanto vale cada peça?

Os valores abaixo não estão nas regras. São uma referência que os jogadores usam para decidir se uma troca é boa. Eles ajudam muito no começo: antes de capturar ou entregar uma peça, some os pontos dos 2 lados.

| Peça | Valor aproximado | Observação |
|---|---|---|
| Peão | 1 | Fica mais forte quanto mais perto da promoção |
| Cavalo | 3 | Melhor em posições fechadas, com muitas peças |
| Bispo | 3 | Melhor em posições abertas; o par de bispos é uma vantagem |
| Torre | 5 | Ganha força nas colunas abertas e nos finais |
| Dama | 9 | A peça mais forte, vale quase 2 torres |
| Rei | sem valor | Perder o rei é perder a partida |

Com essa tabela fica fácil ver que trocar um cavalo por uma torre ganha 2 pontos, e que dar uma torre por um bispo perde 2. Os valores mudam com a posição, mas no começo seguir a tabela evita muitos erros.

## Como começar bem uma partida?

A abertura é a fase dos primeiros lances, e cada abertura terá seus próprios guias no blog. Para começar, 5 princípios bastam:

1. **Ocupe o centro** com os peões do rei e da dama, como e4 e d4.
2. **Desenvolva cavalos e bispos** antes de mexer a dama e as torres.
3. **Faça o roque cedo** para tirar o rei do centro.
4. **Não mova a mesma peça 2 vezes** sem motivo na abertura.
5. **Não saia com a dama muito cedo**, porque ela vira alvo das peças menores do adversário.

```diagrama
fen: r1bqk1nr/pppp1ppp/2n5/2b1p3/2B1P3/5N2/PPPP1PPP/RNBQK2R w KQkq - 4 4
arrows: c4-f7, c5-f2
squares: e4, e5
caption: Depois de 1. e4 e5 2. Cf3 Cc6 3. Bc4 Bc5, os 2 lados ocupam o centro, desenvolvem cavalo e bispo e estão prontos para o roque.
```

Essa posição é a Abertura Italiana, uma das melhores para quem está começando, porque segue todos os princípios acima. Repare nos bispos mirando f7 e f2: no início da partida essas casas só são defendidas pelo rei, e são o alvo do mate que vem a seguir.

## Como seria uma primeira partida completa?

A partida mais curta que todo professor mostra é o **mate do pastor**, também chamado de mate pastor. Ela tem só 4 lances e mostra numa tacada só o desenvolvimento, o ataque a uma casa fraca e o xeque-mate. Você vai jogar contra ele muitas vezes, então é melhor conhecer.

**1. e4 e5.** Os 2 lados ocupam o centro com o peão do rei.

**2. Bc4 Cc6.** O bispo branco mira f7. As pretas desenvolvem o cavalo, um bom lance.

**3. Dh5.** A dama sai cedo e ataca f7 pela segunda vez, junto com o bispo. Ela também ataca o peão de e5, que está defendido pelo cavalo.

```diagrama
fen: r1bqkbnr/pppp1ppp/2n5/4p2Q/2B1P3/8/PPPP1PPP/RNB1K1NR b KQkq - 3 3
arrows: h5-f7, c4-f7
squares: f7
caption: Depois de 3. Dh5, a dama e o bispo atacam f7, que só o rei preto defende. As brancas ameaçam Dxf7 com mate.
```

**3... Cf6??** É o erro clássico. O cavalo ataca a dama, mas não defende f7.

**4. Dxf7#.** A dama captura em f7, protegida pelo bispo. O rei não pode capturá-la e não tem para onde ir.

```diagrama
fen: r1bqkb1r/pppp1Qpp/2n2n2/4p3/2B1P3/8/PPPP1PPP/RNB1K1NR b KQkq - 0 4
arrows: c4-f7
squares: f7, e8
caption: Mate do pastor. A dama em f7 dá xeque, o bispo em c4 a protege e as casas d7, e7 e f8 estão fechadas ou atacadas.
```

### Como se defender do mate do pastor?

Depois de 3. Dh5, as pretas têm 2 defesas simples:

- **3... g6**, atacando a dama. Ela precisa sair, e se for para f3 renovando a ameaça em f7, as pretas respondem 4... Cf6, que tapa a coluna f.
- **3... De7**, que defende f7 e o peão de e5 ao mesmo tempo.

A lição vale para a partida inteira: antes de cada lance, olhe o que o último lance do adversário ameaça. Quem sofre o mate do pastor quase sempre olhou só para o próprio plano. E repare que sair com a dama tão cedo, contra uma defesa correta, deixa as brancas atrasadas no desenvolvimento.

## Problema 1: as brancas jogam e dão mate

Use o que você viu até aqui. As brancas têm um lance que termina a partida.

```diagrama
fen: 6k1/5ppp/8/8/8/8/q4PPP/3R2K1 w - - 0 1
squares: d1
caption: As brancas jogam e dão mate em 1 lance.
```

**Solução:** 1. Td8#. A torre entra na última fileira e dá xeque no rei em g8. O rei não pode fugir, porque os próprios peões em f7, g7 e h7 fecham as casas da frente, e nenhuma peça preta consegue capturar a torre nem bloquear em e8 ou f8.

```diagrama
fen: 3R2k1/5ppp/8/8/8/8/q4PPP/6K1 b - - 1 1
arrows: d8-g8
squares: g8
caption: O mate do corredor. O rei preso atrás dos próprios peões é uma das situações de mate mais comuns em partidas de iniciantes.
```

Esse é o motivo pelo qual muitos jogadores abrem uma "janela" para o rei, avançando um dos peões do roque quando há tempo.

## Problema 2: mate ou afogamento?

As brancas têm dama e rei contra o rei sozinho. Existe um lance que dá mate na hora e outro, muito parecido, que empata. Ache o mate e o lance que você precisa evitar.

```diagrama
fen: 7k/8/5K2/8/8/8/8/6Q1 w - - 0 1
squares: g1
caption: As brancas jogam e dão mate em 1. Cuidado com o afogamento.
```

**Solução:** 1. Dg7#. A dama dá xeque colada no rei preto, protegida pelo rei branco em f6, e cobre g8 e h7. O lance a evitar é 1. Dg6, que parece ainda mais forte: ele tira as 3 casas do rei, mas não dá xeque. As pretas ficam sem lance legal e a partida termina empatada por afogamento.

Toda vez que o seu adversário tiver só o rei, faça a pergunta antes de jogar: depois do meu lance, ele tem algum lance legal?

## Como continuar aprendendo xadrez?

Saber as regras é o primeiro passo. O que faz você melhorar de verdade é jogar e revisar as próprias partidas. Nos meus anos ensinando xadrez, os alunos que mais evoluem seguem uma rotina simples:

1. **Jogue partidas mais lentas** no começo, para ter tempo de olhar o tabuleiro inteiro antes de cada lance.
2. **Resolva alguns problemas por dia.** Táticas como o [garfo](/blog/garfo-no-xadrez) são padrões, e você só os enxerga depois de ver muitos exemplos.
3. **Revise cada derrota** e procure o lance em que a partida mudou. Quase sempre foi uma peça deixada sem defesa ou uma ameaça que passou despercebida.
4. **Aprenda os mates básicos**: dama e rei, torre e rei, e o mate do corredor.

Se quiser praticar num lugar só, o app do Clube de Xadrez AJAX, em [app.ajaxclube.com.br](https://app.ajaxclube.com.br), tem partidas contra a IA no nível que você escolher, o problema do dia, uma trilha de treino guiado e a análise das suas partidas em português, que mostra onde você errou e por quê. Comece devagar, jogue com atenção e volte a este guia sempre que uma regra gerar dúvida.
