---
title: "Como cada peça se move no xadrez: rei, dama, torre, bispo, cavalo e peão"
description: "Como as peças de xadrez se movem, uma por uma: rei, dama, torre, bispo, cavalo e peão, com diagramas, o valor de cada peça e um exercício."
lang: pt
key: pecas
slug: como-as-pecas-se-movem
category: primeiros-passos
date: 2026-12-26
pillar: false
fromClub: false
coverFen: "rnbqkbnr/pppp1ppp/8/4p3/4P3/8/PPPP1PPP/RNBQKBNR w KQkq - 0 2"
coverSquares: ["g1", "f3", "h3"]
tags: ["movimento das peças", "regras do xadrez", "iniciantes", "cavalo", "peão"]
faq:
  - q: "Como as peças de xadrez se movem?"
    a: "O rei anda 1 casa em qualquer direção, a torre anda em linha reta, o bispo na diagonal, a dama em linha reta e na diagonal, o cavalo em L pulando outras peças e o peão anda para frente e captura na diagonal."
  - q: "Qual peça pode pular outras peças no xadrez?"
    a: "Só o cavalo. Todas as outras peças param quando encontram uma peça no caminho. A única exceção é o roque, em que a torre passa por cima do rei."
  - q: "O peão pode andar para trás?"
    a: "Não. O peão é a única peça que nunca volta. Ele anda 1 casa para frente, ou 2 no primeiro lance, e captura 1 casa na diagonal para frente."
  - q: "Qual é a peça mais forte do xadrez?"
    a: "A dama, que vale cerca de 9 peões. Ela junta o movimento da torre e do bispo e pode controlar até 27 casas num tabuleiro vazio."
---

<p class="resposta"><strong>No xadrez, cada uma das 6 peças tem o seu movimento: o rei anda 1 casa em qualquer direção, a dama anda em linha reta e na diagonal, a torre em linha reta, o bispo na diagonal, o cavalo em L e o peão para frente.</strong> Só o cavalo pula outras peças, e só o peão captura de um jeito diferente de como anda.</p>

Aqui você vai ver uma peça de cada vez, sempre com um diagrama de uma situação de partida, e não com a peça sozinha no tabuleiro. No fim há uma tabela com o valor das peças e um exercício rápido para testar se o movimento de cada uma ficou claro.

Antes de começar, 2 regras valem para todas as peças. Uma peça pode ir para uma casa vazia ou capturar uma peça do adversário, ocupando a casa dela. E nenhuma peça pode parar numa casa onde já existe uma peça da mesma cor.

## Como o rei se move?

O rei anda 1 casa por vez, em qualquer direção: para frente, para trás, para os lados e na diagonal. Ele é a peça mais importante, porque o objetivo do jogo é dar xeque-mate nele, mas não é a mais forte.

A regra que mais confunde os iniciantes é esta: **o rei nunca pode ir para uma casa atacada por uma peça do adversário.** Por isso os 2 reis nunca ficam em casas vizinhas.

```diagrama
fen: 7k/8/8/r7/3K4/8/8/8 w - - 0 1
arrows: d4-c4, d4-e4, d4-c3, d4-d3, d4-e3
squares: c5, d5, e5
caption: O rei branco em d4 teria 8 casas, mas a torre preta em a5 controla a fileira 5 inteira. Sobram as 5 casas das setas.
```

O rei também participa do roque, o único lance em que 2 peças se movem juntas. Ele tem regras próprias, explicadas em [Roque, en passant e promoção](/blog/roque-en-passant-promocao).

## Como a dama se move?

A dama anda quantas casas quiser em linha reta e na diagonal, em qualquer uma das 8 direções. É como se fosse uma torre e um bispo juntos na mesma peça. Ela só para quando encontra outra peça no caminho.

Por ser tão forte, a dama é também a peça que o iniciante mais perde. Ela ataca muitas coisas ao mesmo tempo, mas cada peça menor que a ameaça obriga a dama a fugir.

```diagrama
fen: rnbqkbnr/pppp1ppp/8/4p2Q/4P3/8/PPPP1PPP/RNB1KBNR b KQkq - 1 2
arrows: h5-e5, h5-f7, h5-h7
squares: h5
caption: Depois de 1. e4 e5 2. Dh5, a dama ataca o peão de e5, que está sem defesa, o peão de f7 e o peão de h7, pela coluna h.
```

Nessa posição as pretas defendem o peão de e5 com 2... Cc6. O peão de f7 está protegido pelo rei e o de h7 pela torre de h8, então a dama ainda não ganha nada. Mais tarde, quando você conhecer os princípios da abertura, vai entender por que tirar a dama cedo costuma dar trabalho.

## Como a torre se move?

A torre anda em linha reta pelas colunas e pelas fileiras, quantas casas quiser, para frente, para trás e para os lados. Ela não anda na diagonal.

```diagrama
fen: 7k/8/4P3/8/1n2R3/8/8/6K1 w - - 0 1
arrows: e4-e5, e4-e1, e4-b4, e4-h4
squares: e4
caption: A torre em e4 sobe só até e5, porque o próprio peão está em e6. Para a esquerda ela pode capturar o cavalo em b4, mas não continua até a4.
```

Repare nas 2 formas de parar. Diante de uma peça sua, a torre para na casa anterior. Diante de uma peça do adversário, ela pode capturar e ocupar a casa dela, e o movimento termina ali.

## Como o bispo se move?

O bispo anda quantas casas quiser na diagonal. Como as diagonais ligam casas da mesma cor, **o bispo nunca muda de cor**. Cada jogador começa com 2 bispos: um anda só pelas casas claras e o outro só pelas escuras.

```diagrama
fen: 1r4k1/8/8/8/5B2/8/8/6K1 w - - 0 1
arrows: f4-b8, f4-h6, f4-c1, f4-h2
squares: f4
caption: O bispo em f4 está numa casa escura e vai ficar nelas a partida toda. Pela diagonal longa ele ataca a torre em b8.
```

Por isso, perder um bispo deixa metade das casas do tabuleiro sem esse tipo de vigilância. Os bispos rendem mais quando as diagonais estão abertas, sem peões no caminho.

## Como o cavalo se move?

O cavalo anda em L: 2 casas numa direção, em linha reta, e depois 1 casa para o lado. Outra forma de pensar é que ele vai para a casa mais próxima que não está na mesma coluna, fileira ou diagonal da casa onde ele está.

Ele é a única peça que **pula por cima das outras**, tanto as suas quanto as do adversário. Por isso é a única peça que pode sair antes de você mexer nos peões.

```diagrama
fen: rnbqkbnr/pppp1ppp/8/4p3/4P3/8/PPPP1PPP/RNBQKBNR w KQkq - 0 2
arrows: g1-f3, g1-h3, g1-e2
squares: g1
caption: O cavalo de g1 pula os peões e pode ir para f3, h3 ou e2. O lance mais comum aqui é 2. Cf3, que ataca o peão de e5.
```

Um detalhe ajuda muito a enxergar os lances do cavalo: **a cada salto ele troca de cor de casa.** Se ele está numa casa clara, todas as casas que alcança são escuras.

```diagrama
fen: 4k3/8/2ppp3/3N4/2PPP3/8/8/4K3 w - - 0 1
squares: b6, c7, e7, f6, f4, e3, c3, b4
caption: Cercado por 6 peões, o cavalo em d5 continua livre. Ele está numa casa clara e alcança as 8 casas marcadas, todas escuras.
```

Esse salto em L é o que faz do cavalo a peça dos ataques duplos. Se quiser ver isso na prática, o guia sobre o [garfo no xadrez](/blog/garfo-no-xadrez) mostra como um único lance de cavalo pode atacar o rei e a dama juntos.

## Como o peão se move?

O peão é a peça com mais regras, e também a única que nunca anda para trás.

1. Ele anda **1 casa para frente**, sempre na mesma coluna.
2. No seu **primeiro lance**, pode andar 1 ou 2 casas.
3. Ele **captura na diagonal**, 1 casa à frente, para a direita ou para a esquerda.
4. Se houver qualquer peça na casa da frente, ele fica **bloqueado**, porque não captura para frente.

```diagrama
fen: 4k3/8/8/3pp3/4P3/8/1P6/4K3 w - - 0 1
arrows: b2-b3, b2-b4, e4-d5
squares: e4, e5
caption: O peão de b2 nunca se moveu e pode andar 1 ou 2 casas. O peão de e4 está bloqueado pelo peão de e5, mas pode capturar o de d5 na diagonal.
```

O peão ainda tem 2 regras especiais. Quando chega à última fileira, ele vira outra peça, o que se chama promoção. E existe uma captura só de peões, o en passant. As 2 estão explicadas com exemplos em [Roque, en passant e promoção](/blog/roque-en-passant-promocao).

## Quanto vale cada peça?

Os valores abaixo não são regra, são uma referência para decidir trocas. Uma torre por um cavalo, por exemplo, costuma ser um mau negócio.

| Peça | Como anda | Como captura | Valor aproximado |
|---|---|---|---|
| Rei | 1 casa em qualquer direção | Igual ao movimento | Sem valor: perdê-lo é perder a partida |
| Dama | Linha reta e diagonal, sem limite | Igual ao movimento | 9 |
| Torre | Linha reta, sem limite | Igual ao movimento | 5 |
| Bispo | Diagonal, sem limite | Igual ao movimento | 3 |
| Cavalo | Em L, pulando peças | Igual ao movimento | 3 |
| Peão | 1 casa para frente, ou 2 no primeiro lance | 1 casa na diagonal para frente | 1 |

## Problema: qual peça branca pode capturar a dama?

A dama preta está em e5 e é a vez das brancas. Quatro peças brancas parecem mirar nela, mas só uma pode capturá-la de verdade. Olhe o movimento de cada uma antes de ler a solução.

```diagrama
fen: 6k1/5ppp/8/R1p1q3/4P3/2P2N2/5PPP/B5K1 w - - 0 1
squares: e5
caption: As brancas jogam. Torre em a5, bispo em a1, peão em e4 e cavalo em f3: quem captura a dama?
```

**Solução:** 1. Cxe5. O cavalo de f3 salta em L para e5 e ganha a dama. As outras 3 peças não conseguem:

- A **torre** de a5 está na mesma fileira da dama, mas o peão preto de c5 fica no caminho.
- O **bispo** de a1 está na mesma diagonal, mas o próprio peão branco de c3 bloqueia a passagem.
- O **peão** de e4 está bem na frente da dama, e o peão não captura para frente, só na diagonal.

Se você acertou, o movimento das peças já está firme. Se errou, volte à seção da peça que enganou você.

## Como praticar o movimento das peças

O movimento das peças só fica automático jogando. Nas primeiras partidas, antes de cada lance, pergunte quais casas a peça que você vai mexer alcança e quais casas as peças do adversário atacam. Em pouco tempo isso deixa de ser uma conta e vira hábito.

Se você joga no app AJAX, em [app.ajaxclube.com.br](https://app.ajaxclube.com.br), as partidas contra a IA permitem jogar no seu ritmo, e a análise mostra em português qual lance custou material. Para o passo seguinte, que é montar o tabuleiro, entender xeque e xeque-mate e jogar uma primeira partida, o guia completo é [Como jogar xadrez](/blog/como-jogar-xadrez).
