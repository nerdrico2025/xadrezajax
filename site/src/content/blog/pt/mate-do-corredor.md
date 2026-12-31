---
title: "Mate do corredor e outros 4 mates que você precisa conhecer"
description: "O que é o mate do corredor e como evitá-lo, mais o mate sufocado, o mate de Anastasia, o mate árabe e o mate de Boden, cada um com um problema para treinar."
lang: pt
key: mates
slug: mate-do-corredor
category: taticas-e-treino
date: 2027-01-03
pillar: false
fromClub: false
coverFen: "3Q2k1/5ppp/8/8/8/8/5PPP/6K1 b - - 0 1"
coverSquares: ["d8", "g8"]
tags: ["mate do corredor", "padrões de mate", "táticas", "mate sufocado", "problemas de xadrez"]
faq:
  - q: "O que é o mate do corredor?"
    a: "É o xeque-mate dado por uma torre ou pela dama na última fileira, quando o rei está preso atrás dos próprios peões e não tem casa para fugir."
  - q: "Como evitar o mate do corredor?"
    a: "Abra uma casa de fuga para o rei, avançando um dos peões da frente dele, como h3 de brancas ou ...h6 de pretas, quando houver tempo. Também ajuda manter uma torre ou a dama vigiando a última fileira."
  - q: "O que é o mate sufocado?"
    a: "É o mate dado pelo cavalo quando o rei está cercado pelas próprias peças e não tem nenhuma casa livre. O exemplo mais comum é o rei em h8, a torre em g8, os peões em g7 e h7 e o cavalo branco em f7."
  - q: "Quais são os padrões de mate mais comuns no xadrez?"
    a: "Entre iniciantes, os que mais aparecem são o mate do corredor, o mate sufocado, o mate de Anastasia, o mate árabe e o mate de Boden, além dos mates básicos com dama e com torre."
---

<p class="resposta"><strong>Mate do corredor é o xeque-mate dado por uma torre ou pela dama na última fileira, quando o rei está preso atrás dos próprios peões.</strong> Ele é o mate mais comum entre iniciantes. Junto com o mate sufocado, o mate de Anastasia, o mate árabe e o mate de Boden, forma um grupo de padrões que decide muitas partidas.</p>

Cada padrão abaixo vem com o desenho final do mate e um problema para você encontrar o lance. Tente resolver antes de ler a solução. Se a ideia de xeque-mate ainda não está firme, comece pelo guia de [xeque-mate e afogamento](/blog/xeque-mate-e-afogamento).

## O que é o mate do corredor?

O rei rocado costuma ficar atrás de 3 peões. Isso protege contra ataques pela frente, mas deixa o rei sem saída quando uma peça pesada chega à última fileira.

```diagrama
fen: 3Q2k1/5ppp/8/8/8/8/5PPP/6K1 b - - 0 1
arrows: d8-g8
squares: d8, g8
caption: A dama em d8 dá xeque pela 8ª fileira. O rei não pode ir para f8 nem para h8, que a dama também vigia, e os próprios peões tapam f7, g7 e h7.
```

A defesa é abrir uma "janela": avançar um peão da frente do rei, como h3 de brancas ou ...h6 de pretas, num momento calmo da partida. Com a casa de fuga, a última fileira deixa de ser uma armadilha.

### Problema: as brancas jogam e dão mate em 2

```diagrama
fen: 1q4k1/pp3ppp/8/8/4Q3/8/PP3PPP/4R1K1 w - - 0 1
squares: e4, e1
caption: As brancas jogam e dão mate em 2 lances.
```

**Solução:** 1. De8+. A dama se oferece em e8, apoiada pela torre de e1. A dama preta é a única peça que guarda a última fileira e é obrigada a capturar: 1... Dxe8. Agora a torre entra com 2. Txe8#. A dama de b8 não podia defender as 2 coisas ao mesmo tempo.

## O que é o mate sufocado?

No mate sufocado, o rei está tão cercado pelas próprias peças que não tem nenhuma casa livre. Basta um xeque de cavalo, que não pode ser tapado.

```diagrama
fen: kr6/ppN5/8/8/8/8/5PPP/6K1 b - - 0 1
arrows: c7-a8
squares: c7, a8
caption: O cavalo em c7 dá mate. O rei em a8 está preso pela torre em b8 e pelos peões em a7 e b7.
```

O desenho mais conhecido é no outro canto, com o rei em h8 e a torre em g8. A combinação clássica com sacrifício de dama, conhecida como mate de Philidor, aparece no guia de [táticas de xadrez](/blog/taticas-de-xadrez).

### Problema: as brancas jogam e dão mate em 1

```diagrama
fen: 6rk/pp4pp/3N4/2q5/8/8/PP3PPP/4Q1K1 w - - 0 1
squares: d6, h8
caption: As brancas jogam e dão mate em 1 lance.
```

**Solução:** 1. Cf7#. O cavalo dá xeque no rei em h8. A torre em g8 e os peões em g7 e h7 tiram todas as casas do rei, e nenhuma peça preta alcança f7. A dama branca nem precisou entrar no jogo.

## O que é o mate de Anastasia?

O mate de Anastasia junta um cavalo e uma torre (ou a dama) contra o rei na coluna h. O cavalo em e7 vigia g8 e g6, o peão de g7 tapa a última saída, e a torre dá o xeque pela coluna.

```diagrama
fen: 5r2/4N1pk/8/7R/8/8/5PPP/6K1 b - - 0 1
arrows: h5-h7, e7-g8, e7-g6
squares: h7
caption: A torre em h5 dá mate. O cavalo em e7 cobre g8 e g6, e o peão em g7 é do próprio rei preto.
```

### Problema: as brancas jogam e dão mate em 2

```diagrama
fen: 1q3r1k/pp2N1pp/8/7Q/8/3R4/PP3PPP/6K1 w - - 0 1
squares: e7, h7
caption: As brancas jogam e dão mate em 2 lances.
```

**Solução:** 1. Dxh7+. A dama se entrega para abrir a coluna h. O único lance das pretas é 1... Rxh7. Então vem 2. Th3#, com o cavalo de e7 cobrindo g8 e g6. Repare que a torre de d3 precisava da 3ª fileira livre para chegar a h3.

## O que é o mate árabe?

O mate árabe é um dos padrões mais antigos que se conhecem. A torre dá mate ao lado do rei, no canto, e o cavalo defende a torre e vigia a casa da frente.

```diagrama
fen: 7k/7R/5N2/8/8/8/5PPP/6K1 b - - 0 1
arrows: h7-h8, f6-g8, f6-h7
squares: h7, f6
caption: A torre em h7 dá mate. O cavalo em f6 defende a torre e cobre g8. A casa g7 está na fileira da torre.
```

### Problema: as brancas jogam e dão mate em 2

```diagrama
fen: r6k/pp1R3p/8/8/4N3/8/5PPP/6K1 w - - 0 1
squares: d7, e4
caption: As brancas jogam e dão mate em 2 lances.
```

**Solução:** 1. Cf6. Não é xeque, mas não há defesa. O cavalo cobre g8 e h7, e a torre na 7ª fileira cobre g7, então o rei preto não pode se mexer. A ameaça é 2. Txh7#. Se as pretas avançarem o peão com 1... h6 ou 1... h5, vem 2. Th7#, com o mesmo desenho. Qualquer outro lance permite 2. Txh7#.

## O que é o mate de Boden?

No mate de Boden, 2 bispos em diagonais cruzadas dão mate no rei que rocou do lado da dama. O nome vem do inglês Samuel Boden, que deu esse mate numa partida contra Schulder, em Londres, em 1853.

```diagrama
fen: 2kr4/3p4/B7/8/5B2/8/5PPP/6K1 b - - 0 1
arrows: a6-c8, f4-b8
squares: a6, f4
caption: O bispo em a6 dá xeque pela diagonal. O bispo em f4 cobre b8 e c7, e a torre e o peão pretos tapam d8 e d7.
```

### Problema: as brancas jogam e dão mate em 2

```diagrama
fen: 2kr3r/pp3ppp/2n5/8/5B2/5Q2/PP2BPPP/3R2K1 w - - 0 1
squares: c6, c8
caption: As brancas jogam e dão mate em 2 lances.
```

**Solução:** 1. Dxc6+. A dama se entrega em c6. O rei não pode ir para b8, que o bispo de f4 vigia, nem para d7, que a torre de d1 vigia, então as pretas são obrigadas a jogar 1... bxc6. O peão saiu de b7 e abriu a diagonal: 2. Ba6#.

## Como reconhecer cada padrão?

| Mate | Peças que atacam | Sinal na posição |
|---|---|---|
| Corredor | Torre ou dama | Rei atrás de 3 peões, sem casa de fuga |
| Sufocado | Cavalo | Rei no canto cercado pelas próprias peças |
| Anastasia | Cavalo e torre ou dama | Rei em h7 com peão em g7 e cavalo em e7 |
| Árabe | Torre e cavalo | Rei no canto e cavalo cobrindo a casa da frente |
| Boden | 2 bispos | Rei em c8 com as diagonais até c8 e b8 abertas |

Em muitos desses mates, o lance decisivo é um sacrifício de dama que tira um defensor do caminho. Quando você reconhece o desenho final, fica muito mais fácil achar o sacrifício que leva até ele.

## Que perguntas fazer antes de cada lance?

Saber os desenhos ajuda nos 2 lados do tabuleiro: para dar o mate e para não levar. Antes de cada lance, faça estas 3 perguntas:

1. **O meu rei tem casa de fuga?** Se ele está atrás de 3 peões e o adversário tem torre ou dama, a última fileira pode estar em perigo.
2. **Quem defende a minha última fileira?** Se for uma peça só, ela pode ser desviada por um sacrifício, como no primeiro problema.
3. **Algum cavalo adversário chega perto do meu rei?** Cavalo em f7, e7 ou f6, perto de um rei cercado, é o sinal de alerta do mate sufocado, do mate de Anastasia e do mate árabe.

Faça as mesmas perguntas sobre o rei do adversário. Muitas vezes o mate já está no tabuleiro e passa despercebido porque ninguém olhou.

## Como treinar os padrões de mate?

O segredo é repetir até reconhecer o desenho sem pensar. Monte cada posição final num tabuleiro, troque as peças de lugar e veja o que muda. Depois resolva problemas curtos de mate em 1 e em 2, alguns por dia.

No app AJAX ([app.ajaxclube.com.br](https://app.ajaxclube.com.br)), o problema do dia e o treino guiado trazem posições assim, e a lista "Meus erros" guarda os mates que você deixou passar nas suas partidas para você rever depois. Para ver esses mates ao lado dos outros golpes, o guia de [táticas de xadrez](/blog/taticas-de-xadrez) reúne os 10 padrões que mais decidem partidas.
