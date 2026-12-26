---
title: "Finais básicos: os 5 que todo jogador precisa saber"
description: "Os 5 finais de xadrez que todo jogador precisa saber: mate de dama, mate de torre, oposição, regra do quadrado e posição de Lucena, com o plano de cada um."
lang: pt
key: finais
slug: finais-basicos
category: taticas-e-treino
date: 2027-01-10
pillar: false
fromClub: false
coverFen: "3K4/3P2k1/8/8/8/8/2r5/5R2 w - - 0 1"
coverSquares: ["d7", "d8"]
tags: ["finais de xadrez", "finais básicos", "oposição", "regra do quadrado", "posição de Lucena"]
faq:
  - q: "Quais finais de xadrez estudar primeiro?"
    a: "Os mates de rei e dama e de rei e torre contra o rei sozinho, a oposição no final de rei e peão, a regra do quadrado e a posição de Lucena nos finais de torre."
  - q: "O que é oposição no xadrez?"
    a: "É quando os 2 reis estão na mesma coluna ou na mesma fileira com 1 casa entre eles. Quem precisa jogar tem que ceder passagem, e isso decide muitos finais de rei e peão."
  - q: "Como funciona a regra do quadrado?"
    a: "Imagine um quadrado da casa do peão até a fileira de promoção. Se o rei adversário consegue entrar nesse quadrado no lance dele, alcança o peão. Se não consegue, o peão promove."
  - q: "Rei e peão contra rei é sempre vitória?"
    a: "Não. Depende da posição dos reis e de quem joga. Com o rei do lado mais forte na frente do peão e a oposição, costuma ser vitória. Com o rei que defende na frente do peão, costuma ser empate."
---

<p class="resposta"><strong>Os 5 finais básicos que todo jogador precisa saber são o mate de rei e dama contra rei, o mate de rei e torre contra rei, a oposição no final de rei e peão, a regra do quadrado e a posição de Lucena.</strong> Eles aparecem no fim de muitas partidas e decidem se uma vantagem vira vitória. Cada um tem um plano curto, que dá para aprender em poucos dias.</p>

Nas aulas, eu ensino esses finais nesta ordem, porque cada um usa uma ideia do anterior. Abaixo está o plano de cada final em passos, com um diagrama, e no fim um problema de rei e peão para você testar a oposição.

## Como dar mate com rei e dama?

A dama sozinha não dá mate: ela empurra o rei adversário para a borda, e o seu rei ajuda no golpe final. O plano tem 4 passos.

1. **Feche o rei numa caixa.** Um jeito simples é deixar a dama a um salto de cavalo de distância do rei adversário.
2. **Diminua a caixa.** A cada lance do rei, a dama acompanha e mantém essa distância, até o rei chegar à borda.
3. **Traga o seu rei.** Com o rei adversário preso na borda, a dama espera e o seu rei se aproxima.
4. **Dê o mate.** A dama dá xeque protegida pelo seu rei, ou dá xeque na borda enquanto o seu rei tira as casas da fileira de cima.

```diagrama
fen: 8/k7/2Q5/8/8/8/8/6K1 w - - 0 1
squares: a7, b8
caption: A dama em c6 está a um salto de cavalo do rei preto, que fica preso entre a7 e b8. Agora o rei branco sai de g1 para ajudar.
```

O cuidado aqui é o afogamento. Quando o rei adversário chega ao canto, o salto de cavalo deixa de servir: com o rei preto em a8, a dama em b6 ou em c7 tira todas as casas dele sem dar xeque. É afogamento, e a partida termina empatada. Antes de cada lance, confira se o rei adversário ainda tem pelo menos 1 casa livre ou se está em xeque. O post sobre [xeque-mate e afogamento](/blog/xeque-mate-e-afogamento) mostra outros exemplos dessa diferença.

## Como dar mate com rei e torre?

Com a torre, o método é o da caixa. A torre controla uma coluna e uma fileira, e o rei adversário não consegue atravessar nenhuma delas. Fica preso num retângulo, e o seu trabalho é diminuir esse retângulo.

1. **Monte a caixa.** Coloque a torre de forma que o rei adversário fique preso num canto do tabuleiro.
2. **Traga o seu rei.** A torre sozinha não diminui a caixa, porque o rei adversário pode atacá-la. O seu rei vem para proteger a torre.
3. **Diminua a caixa 1 coluna ou 1 fileira por vez.** Sempre que a torre puder avançar sem ficar desprotegida, avance.
4. **Dê o mate na borda.** Com o rei adversário na borda e os 2 reis frente a frente, a torre dá xeque na fileira da borda.

```diagrama
fen: 8/8/8/4k3/2R5/8/8/4K3 w - - 0 1
squares: c4
caption: A torre em c4 controla a coluna c e a 4ª fileira. O rei preto fica preso no retângulo de d5 até h8, e as brancas vão diminuir esse retângulo com a ajuda do rei.
```

Se o rei adversário se aproxima da torre, afaste a torre para o outro lado do tabuleiro sem sair da coluna ou da fileira que ela controla. Assim a caixa não aumenta.

```diagrama
fen: R3k3/8/4K3/8/8/8/8/8 b - - 0 1
arrows: a8-e8
squares: e8
caption: O mate final. Os reis estão frente a frente, o rei branco tira as casas d7, e7 e f7, e a torre dá xeque em toda a 8ª fileira.
```

## O que é a oposição no final de rei e peão?

Oposição é quando os 2 reis estão na mesma coluna ou fileira com 1 casa entre eles. Nenhum dos 2 pode avançar, porque os reis não podem ficar lado a lado. Quem tem que jogar precisa sair da frente, e o outro rei passa.

```diagrama
fen: 8/3k4/8/3K4/3P4/8/8/8 b - - 0 1
squares: d5, d7
caption: Os reis estão em oposição na coluna d. Com as pretas jogando, o rei preto precisa ceder passagem e as brancas ganham. Com as brancas jogando, é empate.
```

Com as pretas jogando, o rei preto sai da frente: se 1... Rc7, então 2. Re6, e se 1... Re7, então 2. Rc6. Nos 2 casos, o rei branco passa e escolta o peão até a promoção.

Com as brancas jogando, é empate se as pretas acertarem cada lance: 1. Re5 Re7 2. d5 Rd7 3. d6 Rd8 4. Re6 Re8 5. d7+ Rd8 6. Rd6, e o rei preto está afogado. Qualquer outro lance das pretas nessa sequência perderia.

Duas regras ajudam a decidir esses finais:

1. **Rei na 6ª fileira, na frente do peão.** Se o rei branco chega à 6ª fileira na frente do seu peão, com o rei preto à frente dele, as brancas ganham quem quer que jogue. Isso vale para todos os peões, menos os das colunas a e h.
2. **Peão de torre.** Com o peão na coluna a ou h, se o rei que defende chega ao canto, o final costuma ser empate, mesmo com a oposição.

## Como funciona a regra do quadrado?

A regra do quadrado responde a uma pergunta rápida: o rei adversário alcança o peão antes da promoção? Imagine um quadrado com um lado indo da casa do peão até a casa de promoção. Se o rei adversário está dentro do quadrado, ou entra nele no lance dele, alcança o peão.

```diagrama
fen: 8/8/8/7k/2P5/8/8/7K w - - 0 1
squares: c4, g4, g8, c8
caption: O quadrado do peão de c4 vai de c4 até g8. Se as pretas jogam, Rg4, Rg5 ou Rg6 entra no quadrado e alcança o peão. Se as brancas jogam, 1. c5 diminui o quadrado e o rei preto não chega mais.
```

Se o peão ainda está na casa inicial, conte o quadrado a partir da 3ª fileira, porque o primeiro lance do peão pode ser de 2 casas. A regra vale quando o rei do lado do peão não participa. Com os 2 reis perto, é preciso calcular.

## O que é a posição de Lucena?

É o final de torre e peão contra torre mais importante da teoria. O peão está na 7ª fileira, o rei do mesmo lado está na casa de promoção, e o rei que defende está cortado pela torre, a pelo menos 1 coluna de distância. A dificuldade é tirar o rei da frente do peão sem levar xeques intermináveis da torre adversária. A solução é **construir a ponte**.

```diagrama
fen: 3K4/3P2k1/8/8/8/8/2r5/5R2 w - - 0 1
arrows: f1-f4
squares: d7, d8
caption: Posição de Lucena. O rei preto está cortado na coluna g. As brancas jogam 1. Tf4, e a torre vai servir de ponte para proteger o rei dos xeques.
```

1. **Leve a torre para a 4ª fileira:** 1. Tf4. Digamos que as pretas esperem com 1... Tc1.
2. **Saia com o rei pelo lado do rei adversário:** 2. Re7. A torre preta começa os xeques: 2... Te1+.
3. **Aproxime o rei da sua torre a cada xeque:** 3. Rd6 Td1+ 4. Re6 Te1+ 5. Rd5 Td1+.
4. **Feche a ponte:** 6. Td4. A torre bloqueia o último xeque, e o peão promove no lance seguinte.

Se o rei sair logo, sem a ponte, a torre preta dá xeques por trás e o rei branco não encontra abrigo. A torre na 4ª fileira é justamente o abrigo.

## Problema: as brancas jogam e ganham

Agora é a sua vez. Só 1 lance ganha esta posição.

```diagrama
fen: 8/8/8/4k3/8/3K4/4P3/8 w - - 0 1
squares: d3, e5
caption: As brancas jogam e ganham. O peão ainda está em e2.
```

**Solução:** 1. Re3. O rei branco se coloca na frente do peão e toma a oposição. Se 1... Rd5, então 2. Rf4, e se 1... Rf5, então 2. Rd4: o rei branco contorna o rei preto e avança. Se o rei preto recua, 2. Re4 mantém a oposição. E o peão em e2 guarda um lance de reserva, que serve para recuperar a oposição mais à frente.

O lance natural 1. e4 empata. O peão avança cedo demais, o rei preto fica na frente dele e as brancas perdem a chance de usar o lance de reserva.

## Como treinar os finais

Jogue cada final do diagrama até o fim, primeiro com o plano ao lado e depois sem ele, até ganhar sem pensar. Repita a posição com o rei adversário em outras casas, porque nas partidas ele nunca está no lugar do livro. Os finais entram no plano de [como estudar xadrez sozinho](/blog/como-estudar-xadrez-sozinho) desde a primeira semana, e a promoção do peão está explicada em [roque, en passant e promoção](/blog/roque-en-passant-promocao).

Para ver onde os seus finais escapam, a análise de partidas do [app do Clube de Xadrez AJAX](https://app.ajaxclube.com.br) explica o erro em português, e o post sobre [como analisar partidas](/blog/como-analisar-partidas) mostra como transformar esse erro em treino. Quando quiser voltar ao cálculo com mais peças no tabuleiro, o guia de [táticas de xadrez](/blog/taticas-de-xadrez) reúne os padrões que mais decidem partidas.
