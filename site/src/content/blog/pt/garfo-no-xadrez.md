---
title: "Garfo no xadrez: como atacar 2 peças de uma vez"
description: "O que é o garfo no xadrez, os garfos de cavalo, peão e dama, como enxergar o garfo antes do adversário e um problema para treinar."
lang: pt
key: garfo
slug: garfo-no-xadrez
category: taticas-e-treino
date: 2026-12-26
pillar: false
coverFen: "r3k3/2N5/8/8/8/8/5PPP/6K1 b - - 0 1"
coverSquares: ["c7"]
tags: ["táticas", "garfo", "cavalo"]
faq:
  - q: "O que é garfo no xadrez?"
    a: "Garfo é o lance em que uma peça ataca 2 ou mais peças do adversário ao mesmo tempo. Como ele só consegue salvar uma, você ganha a outra."
  - q: "Qual peça dá mais garfos?"
    a: "O cavalo. Ele pula por cima das outras peças e ataca em direções que as outras peças não cobrem, por isso o garfo de cavalo é o mais comum nas partidas."
  - q: "O que é garfo real?"
    a: "É o garfo de cavalo que ataca o rei e a dama ao mesmo tempo. O rei precisa sair do xeque, e a dama é perdida."
  - q: "O peão também pode dar garfo?"
    a: "Pode. O peão ataca as 2 casas na diagonal à frente dele. Se houver uma peça do adversário em cada uma, é garfo, e o peão vale menos do que qualquer uma delas."
---

<p class="resposta"><strong>Garfo é o lance em que uma peça ataca 2 peças do adversário ao mesmo tempo.</strong> Como o adversário só consegue salvar uma, você ganha a outra. É a tática mais comum do xadrez, e o cavalo é a peça que mais dá garfos.</p>

Nas aulas, o garfo é quase sempre a primeira tática que os alunos aprendem a usar. E também é a primeira que eles aprendem a temer, porque um único lance de cavalo pode virar uma partida inteira. Neste guia você vai ver os 3 garfos que mais aparecem, como perceber o garfo do adversário antes que ele aconteça e um problema para treinar.

## Como funciona um garfo?

Todo garfo tem a mesma receita: uma peça sua vai para uma casa de onde ataca 2 alvos. O adversário tem 1 lance para responder e não consegue resolver os 2 problemas de uma vez.

O garfo fica ainda mais forte quando um dos alvos é o rei. Aí o adversário nem pode escolher: ele é obrigado a sair do xeque, e você captura a outra peça no lance seguinte.

## Garfo de cavalo: o mais perigoso

O cavalo anda em L e pula por cima das outras peças. Isso faz dele a peça ideal para o garfo: ele ataca casas que nenhuma outra peça cobre do mesmo jeito, e é difícil de enxergar quem vai chegar.

```diagrama
fen: r3k3/2N5/8/8/8/8/5PPP/6K1 b - - 0 1
arrows: c7-e8, c7-a8
squares: c7
caption: O cavalo em c7 dá xeque no rei e ataca a torre em a8. As pretas tiram o rei e perdem a torre.
```

Quando o cavalo ataca o rei e a dama ao mesmo tempo, o nome é **garfo real**. Quando ataca rei, dama e torre, alguns professores chamam de **garfo familiar**, porque pega a família inteira.

## Garfo de peão: o mais barato

O peão ataca as 2 casas na diagonal à frente dele. Se houver uma peça do adversário em cada uma delas, o peão dá garfo. E como o peão é a peça de menor valor, qualquer troca depois disso é lucro para você.

```diagrama
fen: 4k3/8/2n1b3/3P4/8/8/8/4K3 b - - 0 1
arrows: d5-c6, d5-e6
squares: d5
caption: O peão em d5 ataca o cavalo em c6 e o bispo em e6. Uma das 2 peças vai cair.
```

Esse garfo aparece muito na abertura, quando as peças pretas ficam lado a lado na frente dos peões brancos.

## Garfo de dama: ataque em 2 direções

A dama anda em linha reta e na diagonal, então pode atacar em até 8 direções. O garfo de dama mais comum junta um xeque com o ataque a uma peça solta, aquela que não tem nenhuma outra peça defendendo.

```diagrama
fen: 4k3/8/8/8/Q6n/8/5PPP/6K1 b - - 0 1
arrows: a4-e8, a4-h4
squares: a4
caption: A dama em a4 dá xeque pela diagonal e ataca o cavalo solto em h4.
```

## Quais peças podem dar garfo?

Qualquer peça pode dar garfo, mas cada uma tem o seu jeito.

| Peça | Como ataca 2 alvos | Quando mais aparece |
|---|---|---|
| Cavalo | Pulando em L para uma casa que toca os 2 alvos | Meio do jogo, contra rei e dama |
| Peão | Pelas 2 diagonais à frente | Abertura, contra peças lado a lado |
| Dama | Em linha e na diagonal ao mesmo tempo | Contra peças soltas e o rei exposto |
| Bispo | Pelas 2 diagonais que passam pela casa dele | Contra torres e o rei soltos nas diagonais |
| Torre | Pela coluna e pela fileira | Finais, contra peças na mesma fileira |
| Rei | Nas casas em volta dele | Finais, contra peões e peças próximas |

## Como perceber o garfo do adversário?

A maior parte dos garfos que os iniciantes sofrem poderia ser evitada com uma pergunta antes de cada lance: **quais casas o cavalo do adversário alcança no próximo lance?** Se uma dessas casas toca 2 peças suas, ou o seu rei e uma peça, você está a 1 lance de levar um garfo.

Três hábitos ajudam muito:

1. **Cuidado com rei e dama na mesma cor de casa.** O cavalo sempre ataca casas da cor oposta à que ele está, e rei e dama em casas do mesmo tipo são o alvo perfeito.
2. **Não deixe peças soltas.** Uma peça sem defesa é o segundo alvo ideal de qualquer garfo.
3. **Olhe as casas de xeque.** Todo xeque que o adversário pode dar é uma chance de garfo para ele.

## Problema: as brancas jogam e ganham

Agora é a sua vez. As brancas têm um lance que ganha a dama preta. Tente achar antes de ler a solução.

```diagrama
fen: 3q3k/6pp/8/4N3/8/8/5PPP/6K1 w - - 0 1
squares: e5
caption: As brancas jogam e ganham material.
```

**Solução:** 1. Cf7+. O cavalo dá xeque no rei em h8 e ataca a dama em d8 ao mesmo tempo. Depois de 1... Rg8, as brancas jogam 2. Cxd8 e ficam com uma dama a mais.

```diagrama
fen: 3q3k/5Npp/8/8/8/8/5PPP/6K1 b - - 0 1
arrows: f7-h8, f7-d8
squares: f7
caption: Depois de Cf7+, o rei precisa sair do xeque e a dama cai.
```

Repare na receita: o rei preto e a dama estavam no alcance da mesma casa, f7, e nenhuma peça preta defendia essa casa.

## Como treinar o garfo

O garfo é um padrão de reconhecimento: quanto mais posições você vê, mais rápido enxerga. Resolver alguns problemas de garfo por dia rende mais do que uma sessão longa por semana. No app AJAX, o problema do dia e a trilha de táticas trazem posições como essas, e a análise das suas partidas mostra os garfos que você deu, os que levou e os que deixou passar.

O garfo é um dos 10 padrões do guia [Táticas de xadrez: os 10 padrões que mais decidem partidas](/blog/taticas-de-xadrez), que mostra cada um com exemplo e problema.
