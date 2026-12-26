---
title: "Xeque, xeque-mate e empate: como termina uma partida de xadrez"
description: "O que é xeque, as 3 formas de sair dele, o xeque-mate e todos os empates do xadrez, com foco no afogamento e nas armadilhas que viram vitórias em empate."
lang: pt
key: xeque-mate
slug: xeque-mate-e-afogamento
category: primeiros-passos
date: 2027-01-02
pillar: false
fromClub: false
coverFen: "8/8/8/8/8/6Q1/5K2/7k b - - 1 1"
coverSquares: ["h1", "g3"]
tags: ["xeque-mate", "afogamento", "empate", "regras do xadrez", "iniciantes"]
faq:
  - q: "O que é afogamento no xadrez?"
    a: "Afogamento é quando o jogador da vez não está em xeque e não tem nenhum lance legal. A partida termina na hora, empatada, mesmo que o outro lado tenha muito mais material."
  - q: "Qual a diferença entre xeque-mate e afogamento?"
    a: "Nos 2 casos o jogador não tem lance legal. No xeque-mate o rei está em xeque, e quem deu o mate vence. No afogamento o rei não está em xeque, e a partida é empate."
  - q: "Como funciona a regra dos 50 lances?"
    a: "Se cada jogador fez 50 lances seguidos sem nenhuma captura e sem nenhum lance de peão, o jogador da vez pode pedir o empate. Em 75 lances nessa situação, o empate é automático."
  - q: "Repetir a posição 3 vezes é empate automático?"
    a: "Não. Pelas regras da FIDE, o jogador da vez pede o empate quando a mesma posição aparece pela 3ª vez, ou vai aparecer com o lance que ele anota. Só na 5ª repetição o empate é automático."
---

<p class="resposta"><strong>Uma partida de xadrez termina com xeque-mate, quando o rei está atacado e não tem como escapar, ou em empate.</strong> Os empates são o afogamento, o acordo entre os jogadores, a repetição da mesma posição 3 vezes, a regra dos 50 lances e a falta de material para dar mate. O afogamento é o que mais engana: o jogador da vez não está em xeque, não tem nenhum lance legal, e quem estava ganhando só empata.</p>

Aqui eu explico o xeque e as 3 formas de sair dele, o que faz um xeque virar mate e cada forma de empate, do jeito que as regras da FIDE descrevem. A maior parte do texto é sobre o afogamento, com 3 armadilhas reais de final e um problema em que o lado perdedor salva a partida.

## O que é xeque e como sair dele?

Xeque é o ataque ao rei. Quando o seu rei está em xeque, você é obrigado a resolver isso no mesmo lance. Não existe "passar" nem jogar outra coisa, e nenhum lance pode deixar o próprio rei em xeque.

Existem só 3 formas de sair do xeque:

1. **Fugir:** mover o rei para uma casa que não esteja atacada.
2. **Capturar:** tomar a peça que está dando o xeque, com qualquer peça, inclusive o rei, se a peça não estiver protegida.
3. **Bloquear:** colocar uma peça entre o rei e a peça atacante. Isso só funciona contra dama, torre e bispo, porque o xeque de cavalo e o de peão não têm casa no meio.

```diagrama
fen: 4k3/pp4pp/2n5/8/1b6/8/5PPP/4R1K1 b - - 0 1
arrows: e1-e8, b4-e1, c6-e7, b4-e7
squares: e8
caption: A torre em e1 dá xeque pela coluna e. As pretas podem fugir (Rd8, Rf8, Rd7 ou Rf7), capturar com Bxe1 ou bloquear com Ce7, Ce5 ou Be7. Re7 não vale, porque a casa continua na coluna da torre.
```

Há um caso especial: o **xeque duplo**, quando 2 peças dão xeque ao mesmo tempo. Ninguém consegue capturar ou bloquear 2 peças com um lance só, então a única saída é mover o rei.

## O que é xeque-mate?

Xeque-mate é o xeque sem nenhuma das 3 saídas: o rei não tem casa livre, a peça atacante não pode ser capturada e o xeque não pode ser bloqueado. A partida acaba na hora e vence quem deu o mate. O rei nunca é capturado de fato.

```diagrama
fen: 5rk1/5p1Q/6p1/6N1/8/8/5PPP/6K1 b - - 0 1
arrows: h7-g8, g5-h7
squares: g8, h7
caption: A dama em h7 dá xeque, protegida pelo cavalo de g5. O rei não pode tomar a dama, h8 e g7 estão cobertas por ela, e f8 e f7 estão ocupadas por peças pretas. É mate.
```

Os mates têm padrões que se repetem, como o mate do corredor, explicado no guia [mate do corredor e outros mates](/blog/mate-do-corredor).

## Quais são as formas de empate no xadrez?

As regras da FIDE trazem 5 caminhos para o empate. Repare que alguns acontecem sozinhos e outros dependem de um pedido do jogador.

| Empate | Quando acontece | É automático? |
|---|---|---|
| Afogamento | O jogador da vez não está em xeque e não tem lance legal | Sim |
| Acordo | Um jogador propõe e o outro aceita | Depende dos 2 |
| Repetição tripla | A mesma posição aparece 3 vezes | Não, o jogador da vez pede. Na 5ª vez é automático |
| Regra dos 50 lances | 50 lances de cada lado sem captura e sem lance de peão | Não, o jogador da vez pede. Em 75 lances é automático |
| Material insuficiente | Nenhum lado consegue dar mate com nenhuma sequência de lances legais | Sim |

### Como funciona a repetição tripla?

A posição precisa ser a mesma nos detalhes: as mesmas peças nas mesmas casas, o mesmo jogador para jogar e os mesmos direitos de roque e de en passant. As repetições não precisam ser seguidas. Quem pede é o jogador da vez, ao árbitro, quando a posição acabou de aparecer pela 3ª vez ou quando ele anota o lance que vai fazê-la aparecer.

### Como funciona a regra dos 50 lances?

A contagem recomeça a cada captura e a cada lance de peão. Quando cada jogador completa 50 lances sem nada disso, o jogador da vez pode pedir o empate. Ela existe para que um lado não fique jogando para sempre numa posição que não sabe ganhar.

### O que é material insuficiente?

São as posições em que o mate é impossível: rei contra rei, rei e bispo contra rei, rei e cavalo contra rei, e rei e bispo contra rei e bispo com os bispos na mesma cor de casa. Rei e 2 cavalos contra rei não entra na lista. O mate não pode ser forçado, mas existe se o outro lado errar, então a partida continua.

## O que é afogamento?

Afogamento é a posição em que o jogador da vez **não está em xeque** e **não tem nenhum lance legal**. O rei não pode se mexer sem cair em xeque e as outras peças, se houver, estão travadas. A partida termina empatada na hora.

O afogamento quase sempre acontece com o lado que está ganhando. Ele tem dama ou torre a mais, aperta o rei adversário sem dar xeque e tira dele o último lance. Por isso eu recomendo conhecer de cor as 3 armadilhas abaixo.

### Armadilha 1: dama e rei contra rei

```diagrama
fen: 8/8/8/8/8/3Q4/5K2/7k w - - 0 1
arrows: d3-h3, d3-g3
squares: h3, g3
caption: As brancas jogam. Dh3 é mate: xeque pela coluna h, e g1, g2 e h2 estão cobertas. Dg3, a 1 casa de distância, é afogamento.
```

Os 2 lances são quase iguais. Com **1. Dh3#** a dama dá xeque e o rei branco cobre g1 e g2. Com **1. Dg3** a dama tira h2, g2 e g1, mas não dá xeque, e as pretas não têm lance. O erro vem da pressa de "fechar" o rei.

### Armadilha 2: torre e rei contra rei

```diagrama
fen: 7k/1R6/6K1/8/8/8/8/8 w - - 0 1
arrows: b7-b8, b7-g7
squares: b8, g7
caption: Tb8 é mate pela fileira 8. Tg7, protegida pelo rei, tira g8 e h7 sem dar xeque: afogamento.
```

Aqui o rei branco já fez o trabalho dele em g6, cobrindo g7 e h7. Falta só o xeque: **1. Tb8#**. Quem joga **1. Tg7**, querendo encostar a torre no rei, deixa as pretas sem casa e sem xeque.

### Armadilha 3: a captura gulosa

```diagrama
fen: 8/8/8/8/4Q2p/8/p1K5/k7 w - - 0 1
arrows: e4-h4, e4-e1
squares: h4, a1
caption: O peão de h4 é o único lance que as pretas têm. Dxh4 tira esse lance e afoga. De1, ou De5, é mate.
```

Esta é a mais traiçoeira. O rei preto em a1 já está preso: b1 e b2 são cobertas pelo rei branco e o peão de a2 não anda. O que ainda dá lances às pretas é o peão de h4. Se as brancas jogam **1. Dxh4**, as pretas ficam sem nada para mexer. O certo é **1. De1#**.

A regra prática para as 3 armadilhas é uma só: quando o adversário tem poucas peças, antes de jogar pergunte "depois do meu lance, ele tem algum lance legal?". Se a resposta for não, o seu lance precisa ser xeque.

## Problema: as pretas jogam e empatam

Agora o outro lado da moeda. As brancas têm dama contra torre e vão ganhar se nada acontecer. As pretas têm um lance que salva a partida.

```diagrama
fen: k5r1/p7/P7/4Q3/8/8/5P1P/7K b - - 0 1
squares: a8, g8
caption: As pretas jogam e empatam. Olhe quais lances o rei preto tem.
```

**Solução:** 1... Tg1+. O rei branco não pode ir para g2, que a torre cobre, nem para h2, onde está o próprio peão. A torre não está protegida, então o único lance é 2. Rxg1.

```diagrama
fen: k7/p7/P7/4Q3/8/8/5P1P/6K1 b - - 0 2
squares: a8, b8, b7
caption: Depois de 2. Rxg1, as pretas jogam e não estão em xeque. b8 é coberta pela dama, b7 pelo peão de a6 e o peão de a7 está travado. É afogamento.
```

O segredo foi perceber que o rei preto já não tinha lances. A torre era a única peça que se mexia, e entregá-la com xeque deixou as pretas sem lance.

## Como treinar o fim da partida

Pratique os mates básicos de dama e de torre contra o rei até sair o mate sem afogar. Os [finais básicos](/blog/finais-basicos) mostram o método passo a passo, e o guia [Como jogar xadrez](/blog/como-jogar-xadrez) traz as regras completas para quem está começando.

No app AJAX, em [app.ajaxclube.com.br](https://app.ajaxclube.com.br), as partidas contra a IA servem bem para isso: jogue o final até o mate e veja na análise se algum lance deixou o rei adversário sem saída antes da hora. O afogamento também aparece entre os [erros de iniciantes](/blog/erros-de-iniciantes) que mais custam pontos.
