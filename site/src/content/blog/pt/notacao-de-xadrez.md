---
title: "Notação de xadrez: como ler e anotar uma partida"
description: "Como funciona a notação de xadrez: nome das casas, letras das peças, captura, xeque, roque, promoção, os sinais ! e ? e uma partida curta comentada."
lang: pt
key: notacao
slug: notacao-de-xadrez
category: primeiros-passos
date: 2027-01-09
pillar: false
fromClub: false
coverFen: "r1bqkb1r/pp3ppp/2n1pn2/2pp4/3P4/2PBPN2/PP3PPP/RNBQK2R w KQkq - 1 6"
coverSquares: ["b1", "f3", "d2"]
tags: ["notação", "regras do xadrez", "iniciantes", "como anotar partida"]
faq:
  - q: "Como se lê a notação de xadrez?"
    a: "Cada lance traz a letra da peça e a casa de chegada. Cf3 quer dizer cavalo para f3. Lance de peão não tem letra: e4 é o peão que vai para e4. O x indica captura, + é xeque e # é mate."
  - q: "Quais são as letras das peças em português?"
    a: "R é o rei, D a dama, T a torre, B o bispo e C o cavalo. O peão não tem letra. Em inglês as letras mudam: K, Q, R, B e N."
  - q: "O que significa O-O e O-O-O?"
    a: "O-O é o roque pequeno, feito com a torre do lado do rei. O-O-O é o roque grande, feito com a torre do lado da dama. Muitos livros e planilhas escrevem com zeros, 0-0 e 0-0-0, e o sentido é o mesmo."
  - q: "O que significam ! e ? numa partida de xadrez?"
    a: "São comentários sobre o lance. ! é um bom lance e !! um lance brilhante. ? é um erro e ?? um erro grave. !? é um lance interessante e ?! um lance duvidoso."
---

<p class="resposta"><strong>A notação de xadrez escreve cada lance com a letra da peça e a casa de chegada: Cf3 quer dizer "cavalo vai para f3", e e4 quer dizer "peão vai para e4".</strong> Alguns sinais completam o lance: x para captura, + para xeque, # para mate, O-O para roque e = para promoção. Com isso você lê qualquer livro, qualquer partida deste blog e consegue anotar as suas.</p>

A notação usada hoje se chama notação algébrica. Aqui eu mostro o nome das casas, as letras das peças em português, inglês e espanhol, todos os sinais que aparecem numa partida e uma partida curta comentada para você praticar a leitura.

## Como se chamam as casas do tabuleiro?

O tabuleiro tem 8 colunas, de **a** até **h**, e 8 fileiras, de **1** até **8**. O nome de cada casa é a letra da coluna mais o número da fileira, sempre do ponto de vista das brancas. As brancas começam nas fileiras 1 e 2, e as pretas nas fileiras 7 e 8.

```diagrama
fen: 4k3/8/8/8/8/8/8/4K3 w - - 0 1
squares: a1, h1, e4, a8, h8
caption: a1 é o canto esquerdo das brancas e h8 o canto oposto. O rei branco começa em e1 e o preto em e8. A casa marcada no centro é e4.
```

Um truque para não errar: a casa h1, no canto direito das brancas, é sempre branca. Se o tabuleiro estiver montado ao contrário, os nomes das casas não batem com a notação.

## Quais são as letras das peças?

Cada peça tem uma letra maiúscula, e a letra muda com o idioma. O peão é a única peça sem letra, em todos eles.

| Peça | Português | Inglês | Espanhol |
|---|---|---|---|
| Rei | R | K (King) | R (Rey) |
| Dama | D | Q (Queen) | D (Dama) |
| Torre | T | R (Rook) | T (Torre) |
| Bispo | B | B (Bishop) | A (Alfil) |
| Cavalo | C | N (Knight) | C (Caballo) |
| Peão | sem letra | sem letra | sem letra |

O cuidado maior é com os livros em inglês: lá o R é a torre, não o rei, e o cavalo é N, porque o K já é do rei. Os programas de computador e o formato PGN usam as letras em inglês.

## Como se anota um lance?

O lance normal tem 2 partes: a letra da peça e a casa onde ela chega. A casa de saída não aparece, porque quase sempre só uma peça daquele tipo pode ir para aquela casa.

1. **Bc4**: o bispo vai para c4.
2. **e4**: o peão vai para e4. Sem letra, é peão.
3. **Dh5**: a dama vai para h5.

Os lances são numerados aos pares. "1. e4 e5" quer dizer que as brancas jogaram e4 e as pretas responderam e5. Quando o texto começa por um lance das pretas, o número vem com reticências: "4... Dg5" é o 4º lance das pretas.

## Como anotar captura, xeque e mate?

A captura leva um **x** entre a peça e a casa. Na captura de peão, no lugar da letra vai a coluna de onde o peão saiu: exd5 quer dizer que o peão da coluna e capturou em d5.

O **+** no fim do lance marca o xeque, e o **#** marca o xeque-mate. Algumas publicações usam ++ para o mate, mas o # é o mais comum.

```diagrama
fen: rnbqk1nr/ppp1bppp/3p4/4p3/2B1P3/5N2/PPPP1PPP/RNBQK2R w KQkq - 2 4
arrows: c4-f7
squares: c4, f7
caption: Depois de 1. e4 e5 2. Cf3 d6 3. Bc4 Be7, o lance Bxf7+ se lê assim: o bispo captura em f7 e dá xeque. Aqui ele serve só como exemplo de notação.
```

## Como se anotam o roque e a promoção?

O roque pequeno, com a torre do lado do rei, é **O-O**. O roque grande, com a torre do lado da dama, é **O-O-O**. Nas planilhas de torneio muita gente escreve com zeros, 0-0 e 0-0-0, e as 2 formas valem.

A promoção usa o sinal de igual seguido da peça escolhida. **e8=D** quer dizer que o peão chegou a e8 e virou dama, e **g8=D+** quer dizer que a nova dama já dá xeque. As regras completas dos 2 lances estão em [roque, en passant e promoção](/blog/roque-en-passant-promocao).

## E quando 2 peças podem ir para a mesma casa?

Às vezes 2 peças iguais alcançam a mesma casa. Nesse caso você acrescenta a coluna de onde a peça saiu, logo depois da letra. Se as 2 estiverem na mesma coluna, use a fileira.

```diagrama
fen: r1bqkb1r/pp3ppp/2n1pn2/2pp4/3P4/2PBPN2/PP3PPP/RNBQK2R w KQkq - 1 6
arrows: b1-d2, f3-d2
squares: d2
caption: Os 2 cavalos brancos podem ir para d2. Cbd2 é o cavalo que sai de b1, Cfd2 é o que sai de f3. Escrever só Cd2 seria ambíguo.
```

O mesmo vale para as torres. Com torres em a1 e f1, você escreve Tad1 ou Tfd1. Com torres em e1 e e3, as 2 na coluna e, você escreve T1e2 ou T3e2.

## O que significam os sinais ! e ?

Depois do lance, quem comenta a partida pode colocar um sinal com a sua opinião sobre ele. Esses sinais não fazem parte do lance, são um comentário.

| Sinal | Significado |
|---|---|
| ! | Bom lance |
| !! | Lance brilhante, difícil de achar |
| ? | Erro |
| ?? | Erro grave, que costuma perder a partida |
| !? | Lance interessante, que vale a tentativa |
| ?! | Lance duvidoso |

No fim da partida vem o resultado: **1-0** quando as brancas vencem, **0-1** quando as pretas vencem e **½-½** no empate.

## Uma partida curta para treinar a leitura

Esta sequência é uma armadilha conhecida, o Gambito Blackburne Shilling. Ela é curta, usa quase todos os sinais deste guia e mostra como um único lance ganancioso pode decidir tudo.

**1. e4 e5 2. Cf3 Cc6 3. Bc4 Cd4?! 4. Cxe5? Dg5! 5. Cxf7?? Dxg2 6. Tf1 Dxe4+ 7. Be2 Cf3# 0-1**

Lendo lance a lance: no 3º lance as pretas deixam o peão de e5 sem defesa, o que é duvidoso. As brancas capturam com 4. Cxe5?, e as pretas respondem 4... Dg5!, que ataca o cavalo e o peão de g2 ao mesmo tempo.

```diagrama
fen: r1b1kbnr/pppp1ppp/8/4N1q1/2BnP3/8/PPPP1PPP/RNBQK2R w KQkq - 1 5
arrows: g5-g2, g5-e5
squares: g5
caption: Depois de 4... Dg5, a dama preta ataca o cavalo de e5 e o peão de g2. As brancas escolhem 5. Cxf7??, que ataca a dama e a torre de h8, mas esquece o próprio rei.
```

Depois de 5... Dxg2, a torre de h1 está atacada e as brancas a salvam com 6. Tf1. Então vem 6... Dxe4+, xeque com captura, e 7. Be2 tapa o xeque. O lance final é 7... Cf3#.

```diagrama
fen: r1b1kbnr/pppp1Npp/8/8/4q3/5n2/PPPPBP1P/RNBQKR2 w Qkq - 2 8
arrows: f3-e1, e4-e2
squares: e1, f3
caption: Posição final. O cavalo de f3 dá xeque. O bispo de e2 não pode capturá-lo porque está cravado pela dama em e4, e o rei não tem casa livre: é mate.
```

O bispo preso pela dama é uma [cravada](/blog/cravada-e-espeto), tema de outro guia do blog.

## Problema: dê o mate e anote certo

As brancas dão mate em 1 lance. Encontre o lance e escreva do jeito correto.

```diagrama
fen: 6rk/6pp/3N4/q3N3/8/8/5PPP/6K1 w - - 0 1
squares: d6, e5, f7
caption: As brancas jogam e dão mate em 1. Atenção à notação.
```

**Solução:** o cavalo vai para f7 e dá o mate abafado, porque o rei preto está cercado pelas próprias peças. Os 2 cavalos chegam a f7, então "Cf7#" não basta. O certo é **1. Cef7#** ou **1. Cdf7#**: os 2 lances dão mate.

```diagrama
fen: 6rk/5Npp/3N4/q7/8/8/5PPP/6K1 b - - 1 1
arrows: f7-h8
squares: f7, h8
caption: Depois de 1. Cef7#, o cavalo dá xeque em h8. g8, g7 e h7 estão ocupadas por peças pretas e nenhuma peça preta alcança f7.
```

## Como praticar a notação

O jeito mais rápido de aprender é ler partidas com um tabuleiro ao lado, lance a lance, como na partida acima. Depois, anote as suas partidas lentas no papel, mesmo jogando em casa. Em pouco tempo você lê "Cbd2" sem pensar.

No app AJAX, em [app.ajaxclube.com.br](https://app.ajaxclube.com.br), as suas partidas ficam gravadas com a notação completa, e a análise explica em português onde estava o erro. Se você ainda está aprendendo os movimentos, comece pelo guia [Como jogar xadrez](/blog/como-jogar-xadrez).
