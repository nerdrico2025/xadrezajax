---
title: "Os 10 erros mais comuns de quem está começando no xadrez"
description: "Os erros de iniciantes no xadrez que eu mais vejo ensinando: peças soltas, dama cedo, rei no centro, trocas sem contar, afogamento e como corrigir cada um."
lang: pt
key: erros
slug: erros-de-iniciantes
category: primeiros-passos
date: 2026-12-31
pillar: false
fromClub: true
coverFen: "r1bqkb1r/pppp1ppp/2n2n2/4p1N1/2B1P3/8/PPPP1PPP/RNBQK2R b KQkq - 5 4"
coverSquares: ["f7", "g5"]
tags: ["iniciantes", "erros comuns", "dicas de xadrez", "como melhorar no xadrez"]
faq:
  - q: "Qual é o erro mais comum de quem está começando no xadrez?"
    a: "Jogar sem olhar o que o adversário quer fazer. A maior parte das peças perdidas por iniciantes cai porque o lance anterior do adversário criou uma ameaça que ninguém verificou."
  - q: "É errado sair com a dama no começo da partida?"
    a: "Na maioria das vezes, sim. A dama sai cedo, vira alvo das peças menores do adversário e perde tempo fugindo, enquanto as outras peças continuam em casa."
  - q: "O que é afogamento no xadrez?"
    a: "É quando o jogador da vez não tem nenhum lance legal e o rei dele não está em xeque. A partida termina empatada, mesmo que o outro lado tenha muito mais material."
  - q: "Como parar de perder peças no xadrez?"
    a: "Antes de cada lance, pergunte o que o lance do adversário ameaça e confira se todas as suas peças estão defendidas. Depois, olhe xeques, capturas e ameaças antes de mexer a peça."
---

<p class="resposta"><strong>Os erros mais comuns de quem está começando no xadrez são jogar sem olhar a ameaça do adversário, deixar peças sem defesa e sair com a dama cedo demais.</strong> Logo atrás vêm não fazer o roque, mexer peões demais, trocar peças sem contar, ignorar xeques e capturas, jogar rápido, não conhecer o afogamento e não rever as próprias partidas. Todos têm correção simples, e corrigir só os 3 primeiros já muda o resultado das partidas.</p>

Em anos ensinando xadrez, vi os mesmos erros se repetirem em alunos de todas as idades. A lista abaixo traz os 10 que mais aparecem, cada um com um jeito prático de corrigir. Se você ainda está aprendendo as regras, comece pelo guia [Como jogar xadrez](/blog/como-jogar-xadrez) e volte aqui depois.

## 1. Jogar sem olhar a ameaça do adversário

Este é o erro que mais custa partidas. O iniciante pensa só no próprio plano e mexe a peça sem perguntar por que o adversário fez o último lance. Todo lance tem uma intenção, e muitas vezes ela é atacar algo seu.

```diagrama
fen: r1bqkb1r/pppp1ppp/2n2n2/4p1N1/2B1P3/8/PPPP1PPP/RNBQK2R b KQkq - 5 4
arrows: g5-f7, c4-f7
squares: f7
caption: O cavalo branco foi para g5. Junto com o bispo de c4, ele ataca o peão de f7, que só o rei preto defende.
```

Depois de 1. e4 e5 2. Cf3 Cc6 3. Bc4 Cf6 4. Cg5, quem não vê a ameaça joga algo como 4... h6 e leva 5. Cxf7, que ataca a dama em d8 e a torre em h8 ao mesmo tempo. O lance que responde à ameaça é 4... d5, que fecha a diagonal do bispo.

**Como corrigir:** antes de pensar no seu lance, faça sempre a mesma pergunta: o que o último lance do adversário ameaça?

## 2. Deixar peças sem defesa

Uma peça solta é aquela que nenhuma outra peça sua protege. Ela pode não estar atacada agora, mas é o alvo ideal de qualquer garfo ou ataque duplo. Veja se você acha a punição neste caso.

**Problema: as brancas jogam e ganham uma peça.**

```diagrama
fen: r1bq1rk1/ppp1b1pp/3p4/n3p3/4P3/2P1BN2/PPBQ1PPP/R4RK1 w - - 0 1
squares: a5
caption: O cavalo preto em a5 está sem defesa. As brancas jogam e ganham material.
```

**Solução:** 1. Dd5+. A dama dá xeque pela diagonal d5-g8 e ataca o cavalo em a5 pela quinta fileira. As pretas só têm 3 respostas, Rh8, Tf7 ou Be6, e nenhuma defende o cavalo. No lance seguinte vem 2. Dxa5.

```diagrama
fen: r1bq1rk1/ppp1b1pp/3p4/n2Qp3/4P3/2P1BN2/PPB2PPP/R4RK1 b - - 1 1
arrows: d5-g8, d5-a5
squares: d5, a5
caption: Depois de Dd5+, as pretas precisam cuidar do rei, e o cavalo solto em a5 cai.
```

Esse tipo de ataque duplo é explicado em detalhe no post sobre o [garfo no xadrez](/blog/garfo-no-xadrez).

**Como corrigir:** depois de escolher o lance, confira se alguma peça sua ficou sem defesa. Se ficou, procure outro lance ou proteja a peça.

## 3. Sair com a dama cedo demais

A dama é a peça mais forte, então o iniciante quer usá-la logo. O problema é que ela vira alvo: cada peça menor que o adversário desenvolve atacando a dama ganha um tempo, e você gasta lances só para salvá-la.

```diagrama
fen: r1bqkbnr/pppp1ppp/2n5/8/3QP3/8/PPP2PPP/RNB1KBNR w KQkq - 1 4
arrows: c6-d4
squares: d4
caption: Depois de 1. e4 e5 2. d4 exd4 3. Dxd4 Cc6, o cavalo preto sai atacando a dama. As brancas precisam mexer a dama de novo.
```

**Como corrigir:** desenvolva primeiro cavalos e bispos. A dama costuma entrar no jogo depois que as peças menores saíram e o rei está seguro. O guia de [aberturas de xadrez](/blog/aberturas-de-xadrez) mostra esses princípios com exemplos.

## 4. Deixar o rei no centro

Com os meus alunos, o roque é o lance que mais fica para depois. O rei no centro fica exposto quando as colunas do meio se abrem, e as torres do adversário chegam rápido.

```diagrama
fen: rnbqkbnr/1pp2ppp/p2p4/8/2B5/2N2N2/PPP2PPP/R1BQR1K1 b kq - 1 7
arrows: e1-e8, c4-f7
squares: e8
caption: As brancas já rocaram e levaram a torre para a coluna e aberta. O rei preto leva xeque em e8, e as peças pretas nem saíram de casa.
```

**Como corrigir:** tente rocar até o 10º lance, quase sempre para o lado do rei. As regras do roque estão no post sobre [roque, en passant e promoção](/blog/roque-en-passant-promocao).

## 5. Mexer peões demais

Lance de peão não volta. Quem mexe 5 ou 6 peões na abertura atrasa as peças e, pior, abre caminho até o próprio rei. O exemplo extremo é o mate do louco, o mate mais rápido possível.

```diagrama
fen: rnb1kbnr/pppp1ppp/8/4p3/6Pq/5P2/PPPPP2P/RNBQKBNR w KQkq - 1 3
arrows: h4-e1
squares: e1
caption: Depois de 1. f3 e5 2. g4 Dh4, é mate. Os peões de f e g abriram a diagonal até o rei branco.
```

**Como corrigir:** na abertura, mexa 1 ou 2 peões centrais e depois desenvolva as peças. Cuidado especial com os peões da frente do rei.

## 6. Trocar peças sem contar

Muitos iniciantes capturam só porque a captura está disponível. Antes de trocar, você precisa contar quantas peças atacam a casa e quantas defendem, e comparar o valor do que entra e do que sai.

| Peça | Valor aproximado |
|---|---|
| Peão | 1 |
| Cavalo | 3 |
| Bispo | 3 |
| Torre | 5 |
| Dama | 9 |

Se você tem 2 peças atacando uma casa e o adversário tem 2 defendendo, quem defende faz a última captura da sequência. E trocar um bispo por um peão é perder 2 pontos, mesmo que a captura pareça ativa.

**Como corrigir:** antes de capturar, conte atacantes e defensores e some os valores da sequência toda, não só do primeiro lance.

## 7. Esquecer xeques, capturas e ameaças

Muitos lances decisivos estão escondidos entre os xeques e as capturas, e o iniciante simplesmente não olha para eles. Isso vale para os seus lances e para os do adversário.

**Como corrigir:** antes de cada lance, faça uma varredura em 3 passos: todos os xeques possíveis, todas as capturas possíveis e todas as ameaças. Os padrões que aparecem nessa varredura estão no guia de [táticas de xadrez](/blog/taticas-de-xadrez).

## 8. Jogar rápido demais

Partidas de 1 ou 3 minutos são divertidas, mas ensinam pouco a quem está começando. Sem tempo, você não faz as perguntas dos itens anteriores e repete os mesmos erros.

**Como corrigir:** jogue a maior parte das partidas com pelo menos 15 minutos para cada lado. Use o relógio para pensar nos lances difíceis, não para jogar mais rápido que o adversário.

## 9. Desistir cedo demais e não conhecer o afogamento

Entre iniciantes, partidas viram o tempo todo, então abandonar com uma peça a menos costuma ser cedo demais. E o erro contrário também acontece: o lado que está ganhando tranca o rei adversário sem dar xeque, e a partida termina empatada.

```diagrama
fen: k7/8/1Q6/8/8/8/8/6K1 b - - 1 1
squares: a8
caption: As brancas jogaram Db6 achando que estavam fechando o rei. As pretas não estão em xeque e não têm nenhum lance legal: é afogamento, e a partida termina empatada.
```

Aqui o certo era trazer o rei branco para perto antes de apertar com a dama. Por exemplo, com o rei branco em b6 e a dama em d7, o lance Da7 é mate.

**Como corrigir:** quando estiver perdendo, continue procurando chances. Quando estiver ganhando, antes de cada lance confira se o rei adversário ainda tem pelo menos 1 casa ou se o seu lance dá xeque.

## 10. Não rever as próprias partidas

Quem só joga e nunca revisa tende a repetir os mesmos erros por meses. Uma partida perdida é a melhor aula que você pode ter, porque mostra exatamente o que você ainda não enxerga.

**Como corrigir:** depois de cada partida mais lenta, encontre o lance em que a partida virou e anote o que você deveria ter visto. Faça isso antes de abrir o computador, e só depois confira com a análise.

## Os 10 erros numa tabela

| Erro | Correção |
|---|---|
| Ignorar a ameaça | Perguntar o que o último lance ameaça |
| Peças soltas | Conferir a defesa de cada peça |
| Dama cedo | Desenvolver cavalos e bispos antes |
| Rei no centro | Rocar cedo |
| Peões demais | 1 ou 2 peões centrais e depois peças |
| Trocar sem contar | Contar atacantes, defensores e valores |
| Esquecer xeques e capturas | Varredura em 3 passos |
| Jogar rápido | Partidas de 15 minutos ou mais |
| Afogamento e desistência | Checar as casas do rei e lutar até o fim |
| Não rever partidas | Achar o lance que virou a partida |

## Como treinar para não repetir esses erros

O melhor treino é juntar partidas lentas com revisão. No [app do Clube de Xadrez AJAX](https://app.ajaxclube.com.br), a análise de partidas em português aponta o lance em que você errou e explica o motivo, e os erros ficam guardados na lista "Meus erros" para você rever depois. Se quiser um roteiro completo, veja o plano de [como estudar xadrez sozinho](/blog/como-estudar-xadrez-sozinho).
