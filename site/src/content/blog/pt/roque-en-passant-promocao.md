---
title: "Roque, en passant e promoção: as 3 regras especiais do xadrez"
description: "Como funciona o roque no xadrez, quando ele não é permitido, o que é en passant e como é a promoção do peão, com diagramas e um problema."
lang: pt
key: regras-especiais
slug: roque-en-passant-promocao
category: primeiros-passos
date: 2026-12-27
pillar: false
fromClub: false
coverFen: "r1bqkb1r/pppp1ppp/2n2n2/1B2p3/4P3/5N2/PPPP1PPP/RNBQK2R w KQkq - 4 4"
coverSquares: ["e1", "g1", "f1"]
tags: ["roque", "en passant", "promoção", "regras do xadrez", "iniciantes"]
faq:
  - q: "Como funciona o roque no xadrez?"
    a: "O rei anda 2 casas na direção de uma das torres e essa torre pula para a casa ao lado do rei, do outro lado. É o único lance em que 2 peças se movem ao mesmo tempo."
  - q: "Pode rocar estando em xeque?"
    a: "Não. O roque é proibido quando o rei está em xeque, quando ele passa por uma casa atacada e quando termina numa casa atacada. Depois de sair do xeque, você pode rocar num lance futuro, se o rei e a torre não tiverem se movido."
  - q: "Quando pode fazer en passant?"
    a: "Só no lance seguinte ao avanço de 2 casas de um peão adversário, quando ele para ao lado do seu peão. Se você fizer outro lance, perde o direito de capturar aquele peão en passant."
  - q: "O peão pode virar rainha mesmo que eu ainda tenha a minha?"
    a: "Pode. Ao chegar à última fileira, o peão vira dama, torre, bispo ou cavalo da mesma cor, à sua escolha, mesmo que você já tenha uma dama no tabuleiro. Só não pode virar rei."
---

<p class="resposta"><strong>O roque, o en passant e a promoção são as 3 regras especiais do xadrez: no roque o rei anda 2 casas e a torre passa para o outro lado dele, no en passant um peão captura outro que acabou de andar 2 casas, e na promoção o peão que chega à última fileira vira outra peça.</strong> Cada uma tem condições bem definidas, e quase todas as discussões entre iniciantes vêm dos casos em que a regra não vale.</p>

Nos meus anos ensinando xadrez, estas 3 regras são as que mais geram "isso não pode" no meio da partida. Aqui eu explico cada uma, com diagramas dos casos em que ela vale e dos casos em que não vale. No fim há um problema de promoção que engana muita gente.

## Como funciona o roque no xadrez?

O roque é o único lance em que você move 2 peças de uma vez: o rei e uma torre. Ele serve para 2 coisas ao mesmo tempo: tirar o rei do centro, onde ele fica exposto, e colocar a torre em jogo.

1. O rei anda **2 casas** na direção de uma das torres.
2. A torre **pula por cima do rei** e para na casa logo ao lado dele, do outro lado.

Existem 2 roques. O **roque pequeno** é feito com a torre do lado do rei e se anota O-O. O **roque grande** é feito com a torre do lado da dama e se anota O-O-O.

```diagrama
fen: r1bqkb1r/pppp1ppp/2n2n2/1B2p3/4P3/5N2/PPPP1PPP/RNBQK2R w KQkq - 4 4
arrows: e1-g1, h1-f1
squares: e1, h1
caption: Depois de 1. e4 e5 2. Cf3 Cc6 3. Bb5 Cf6, as brancas podem jogar 4. O-O: o rei vai de e1 para g1 e a torre de h1 para f1.
```

Nesta posição o roque grande ainda não é possível, porque a dama, o bispo e o cavalo continuam entre o rei e a torre de a1. É por isso que o roque pequeno costuma vir antes: do lado do rei há só 2 peças para tirar do caminho.

Em partida oficial, o roque é considerado um lance de rei. O hábito correto é mexer primeiro o rei e depois a torre, com a mesma mão.

## Quando o roque não é permitido?

Aqui estão todos os casos em que o roque é proibido. Basta um deles para impedir.

1. **O rei já se moveu** em algum momento da partida, mesmo que tenha voltado para a casa de origem.
2. **A torre daquele lado já se moveu.** Nesse caso você ainda pode rocar com a outra torre, se ela nunca saiu do lugar.
3. **Há qualquer peça entre o rei e a torre**, sua ou do adversário.
4. **O rei está em xeque.** Você não pode fugir do xeque rocando.
5. **O rei passa por uma casa atacada** pelo adversário.
6. **O rei termina numa casa atacada**, o que seria colocar o rei em xeque.

Repare que todas as regras sobre casas atacadas falam do rei. A torre pode estar atacada e pode passar por casa atacada. No roque grande, isso faz diferença: a casa b1 (ou b8, para as pretas) pode estar atacada, porque só a torre passa por ela.

```diagrama
fen: 1r2k3/8/b7/8/8/8/P1PP1PPP/R3K2R w KQ - 0 1
arrows: a6-f1, b8-b1
squares: f1, b1
caption: O bispo em a6 ataca f1, a casa por onde o rei passaria no roque pequeno, então O-O é proibido. A torre preta ataca b1, mas o roque grande é permitido, porque o rei só usa d1 e c1.
```

O caso do xeque também tem um detalhe. Estar em xeque agora impede o roque só neste lance. Se você sair do xeque com outra peça, sem mexer o rei nem a torre, o direito de rocar continua valendo para depois.

## O que é en passant?

En passant é uma expressão francesa que quer dizer "de passagem". É uma captura que só um peão pode fazer, contra outro peão, numa situação bem específica.

1. Um peão adversário sai da casa inicial andando **2 casas** de uma vez.
2. Ele para **exatamente ao lado** do seu peão, na mesma fileira.
3. No **lance seguinte**, e só nele, o seu peão pode capturá-lo como se ele tivesse andado só 1 casa.

O seu peão vai para a casa que o adversário "pulou" e o peão capturado sai do tabuleiro. É a única captura do xadrez em que a peça que captura não para na casa da peça capturada.

```diagrama
fen: rnbqkb1r/ppp1pppp/5n2/3pP3/8/8/PPPP1PPP/RNBQKBNR w KQkq d6 0 3
arrows: e5-d6
squares: d5, d6
caption: Depois de 1. e4 Cf6 2. e5 d5, o peão preto andou 2 casas e parou ao lado do peão de e5. As brancas podem jogar 3. exd6, en passant, e o peão de d5 sai do tabuleiro.
```

Essa abertura se chama Defesa Alekhine, e o en passant em d6 é uma possibilidade real nessa linha. O en passant nunca é obrigatório, a não ser quando é o único lance legal da posição, o que é raro.

## Quando o en passant não vale?

Os casos em que o en passant não vale são os que mais geram discussão.

- **Passou a vez, perdeu o direito.** Se você fizer qualquer outro lance, não pode capturar aquele peão en passant depois.
- **O peão precisa ter andado 2 casas.** Um peão que andou 1 casa e depois mais 1 não pode ser capturado en passant.
- **Só peão captura e só peão é capturado.** Nenhuma outra peça faz en passant, e nenhuma outra peça sofre.
- **O seu peão precisa estar na 5ª fileira** (na 4ª, para as pretas). É só dali que um peão fica ao lado de outro que avançou 2 casas.

```diagrama
fen: rn1qkb1r/ppp1pppp/5n2/3pPb2/3P4/8/PPP2PPP/RNBQKBNR w KQkq - 1 4
squares: d5, e5
caption: A mesma abertura, mas as brancas jogaram 3. d4 e as pretas 3... Bf5. Agora exd6 é ilegal: o direito ao en passant valia só no lance anterior.
```

## Como funciona a promoção do peão?

Quando um peão chega à última fileira do tabuleiro (a 8ª para as brancas, a 1ª para as pretas), ele precisa ser trocado por outra peça da mesma cor. O lance só termina quando a nova peça está no tabuleiro.

Você escolhe livremente entre **dama, torre, bispo ou cavalo**. Só não pode virar rei, e também não pode continuar como peão. A escolha não depende das peças que você já perdeu: é possível ter 2 damas, ou até mais, ao mesmo tempo.

Quase sempre a escolha é a dama, que é a peça mais forte. Na notação, a promoção aparece com o sinal de igual: e8=D quer dizer que o peão chegou a e8 e virou dama.

### O que é subpromoção?

Subpromoção é promover o peão a qualquer peça que não seja a dama. Parece desperdício, mas existem 2 situações em que é o melhor lance: quando o cavalo dá um xeque que a dama não daria e quando a dama afogaria o rei adversário.

```diagrama
fen: 6br/5Ppk/7p/5P2/8/8/8/2K5 w - - 0 1
arrows: f7-f8
squares: f8, h7
caption: Com f8=C, o novo cavalo dá xeque no rei de h7. As casas g8, h8, g7 e h6 estão ocupadas pelas peças pretas e g6 está coberta: é xeque-mate. Com f8=D não haveria nem xeque.
```

O cavalo ataca casas que a dama não alcança, e por isso há posições em que só ele resolve. É o mesmo salto em L que faz do cavalo a peça dos [garfos](/blog/garfo-no-xadrez).

## As 3 regras lado a lado

| Regra | Quem faz | Quando vale | Quando não vale |
|---|---|---|---|
| Roque | Rei e torre | Rei e torre nunca mexidos, caminho livre | Rei em xeque, passando ou chegando em casa atacada |
| En passant | Só o peão | Lance seguinte ao avanço de 2 casas do peão vizinho | Depois de qualquer outro lance |
| Promoção | Só o peão | Ao chegar à última fileira | Nunca vira rei nem continua peão |

## Problema: as brancas jogam e ganham

O peão branco está a 1 casa de promover. O lance mais natural empata a partida. Encontre o lance que ganha antes de ler a solução.

```diagrama
fen: 8/5P1k/5K2/8/8/8/8/8 w - - 0 1
squares: f7
caption: As brancas jogam e ganham. Cuidado com o lance automático.
```

**Solução:** se as brancas jogam 1. f8=D, o rei preto não está em xeque e não tem nenhuma casa livre: é afogamento, e a partida termina empatada.

O lance certo é **1. f8=T**. A torre não controla a diagonal que a dama controlaria, e o rei preto ganha a casa h6. Depois de 1... Rh6, o único lance das pretas, vem 2. Th8#.

```diagrama
fen: 7R/8/5K1k/8/8/8/8/8 b - - 2 2
arrows: h8-h6
squares: h6
caption: Depois de 1. f8=T Rh6 2. Th8#, a torre dá xeque pela coluna h e o rei branco cobre g5, g6 e g7. É mate.
```

Esse é o motivo prático de conhecer a subpromoção: em finais com pouco material, a dama pode tirar todas as casas do rei adversário sem dar xeque.

## Como praticar as regras especiais

A melhor forma de fixar estas regras é jogar e prestar atenção nelas de propósito. Antes de rocar, confira as 6 condições. Quando um peão adversário avançar 2 casas ao lado do seu, pergunte se o en passant é bom naquele momento. E sempre que for promover, olhe se a dama não deixa o rei adversário sem lances.

No app AJAX, em [app.ajaxclube.com.br](https://app.ajaxclube.com.br), as partidas contra a IA são um bom lugar para isso, sem pressa e sem discussão sobre as regras. Se ainda tiver dúvida sobre o movimento básico de alguma peça, veja [como as peças se movem](/blog/como-as-pecas-se-movem), e para o caminho completo desde a montagem do tabuleiro, o guia [Como jogar xadrez](/blog/como-jogar-xadrez).
