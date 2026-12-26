---
title: "Como analisar suas partidas e transformar erros em treino"
description: "Como analisar partidas de xadrez: primeiro sem computador, com 3 perguntas em cada momento crítico, depois com o motor, e como transformar cada erro em treino."
lang: pt
key: analisar
slug: como-analisar-partidas
category: taticas-e-treino
date: 2027-01-06
pillar: false
fromClub: true
coverFen: "r2qk2r/ppp2ppp/2npbn2/3P4/2B1P3/5N2/PP1N1PPP/R2Q1RK1 b kq - 0 10"
coverSquares: ["d5", "c6", "e6"]
tags: ["como analisar partidas", "análise de partidas", "treino de xadrez", "erros no xadrez", "táticas"]
faq:
  - q: "Como analisar uma partida de xadrez?"
    a: "Comece sem computador: anote o que você pensou, encontre o lance em que a partida virou e faça 3 perguntas em cada momento crítico. Depois confira com o motor e transforme cada erro em um exercício."
  - q: "Devo usar o computador para analisar minhas partidas?"
    a: "Sim, mas depois de analisar sozinho. Se você abre o motor primeiro, vê a resposta sem entender o que deixou de ver, e o mesmo erro volta na partida seguinte."
  - q: "Quanto tempo leva para analisar uma partida?"
    a: "Para uma partida lenta, de 15 a 30 minutos bastam. Gaste o tempo nos 2 ou 3 momentos em que a partida mudou, e não em cada lance."
  - q: "O que fazer com os erros encontrados na análise?"
    a: "Guarde a posição de cada erro com a ideia certa em 1 frase e tente resolver de novo depois de alguns dias. Os erros que se repetem mostram o tema que você precisa treinar."
---

<p class="resposta"><strong>Para analisar uma partida de xadrez, comece sem computador: anote o que você pensou durante o jogo, encontre o lance em que a partida virou e faça 3 perguntas em cada momento crítico.</strong> Só depois confira com o motor e transforme cada erro em um exercício de treino. É isso que impede a mesma derrota de se repetir.</p>

Com os meus alunos, o erro que mais vejo na análise é abrir o computador logo depois da partida. A barra de avaliação mostra onde a partida foi perdida, mas não mostra por que você não viu o lance. Abaixo está o método que eu ensino, em 5 passos, aplicado a uma partida curta que montei com 2 erros muito comuns.

## Por que analisar sem o computador primeiro?

O motor responde à pergunta "qual era o melhor lance". A pergunta que faz você melhorar é outra: "o que eu estava pensando quando escolhi o meu lance". Se você não responde essa antes, a resposta do computador vira só uma informação, e na próxima partida o mesmo padrão passa despercebido.

Analisar sozinho também treina o cálculo. Cada variante que você testa no tabuleiro sem ajuda é um exercício de visualização com uma posição que você conhece bem, porque foi você quem jogou.

## Quais são os passos da análise?

1. **Anote o que pensou, logo depois da partida.** Em 5 minutos, escreva os planos que tinha, os lances que considerou e onde ficou em dúvida. Depois de algumas horas, a memória já mistura tudo.
2. **Encontre o ponto de virada.** Procure o lance em que a partida mudou de dono: uma peça perdida, um ataque que começou, um final que ficou ruim. Quase sempre são 1 ou 2 momentos.
3. **Faça as 3 perguntas em cada momento crítico.** Elas estão explicadas logo abaixo.
4. **Confira com o motor.** Compare o que o computador mostra com as suas anotações. Onde vocês discordam está o que você ainda não enxerga.
5. **Transforme o erro em treino.** Guarde a posição, escreva a ideia certa em 1 frase e decida como vai treinar esse tema.

Para o passo 1, você precisa ter os lances anotados. O post sobre [notação de xadrez](/blog/notacao-de-xadrez) mostra como fazer isso sem perder tempo no relógio.

## Quais perguntas fazer em cada momento crítico?

São as mesmas 3 perguntas que eu peço para os alunos fazerem durante a partida. Na análise, elas mostram qual delas você esqueceu.

- **Qual era a ameaça do adversário?** Antes de pensar no seu lance, veja o que o último lance dele mudou: o que ele ataca agora, que casas ganhou, que peça ficou sem defesa.
- **Quais eram os meus xeques, capturas e ameaças?** Olhe todos, até os que parecem ruins. A maioria das táticas perdidas está num lance forçante que o jogador descartou sem calcular.
- **Qual era o meu plano?** Se você não sabia o que queria fazer, anote isso também. Lances sem plano costumam abrir espaço para as táticas do adversário.

## Uma partida para analisar

A partida abaixo é uma [Abertura Italiana](/blog/abertura-italiana) e foi montada para mostrar o método. As brancas são o jogador que faz a análise.

1. e4 e5 2. Cf3 Cc6 3. Bc4 Bc5 4. c3 Cf6 5. d4 exd4 6. cxd4 Bb4+ 7. Bd2 Bxd2+ 8. Cbxd2 d6 9. O-O Be6

Até aqui, os 2 lados desenvolveram as peças de forma natural. O último lance das pretas oferece a troca dos bispos, mas deixa uma tática no tabuleiro.

**Problema: as brancas jogam e ganham material.**

```diagrama
fen: r2qk2r/ppp2ppp/2npbn2/8/2BPP3/5N2/PP1N1PPP/R2Q1RK1 w kq - 2 10
squares: c6, e6
caption: Posição depois de 9... Be6. O cavalo de c6 e o bispo de e6 estão lado a lado, com a casa d5 logo à frente dos 2.
```

Na partida, as brancas jogaram 10. Bxe6 fxe6 e seguiram com 11. Db3 Dd7 12. Tac1 O-O. A troca parece natural, mas foi a primeira chance perdida.

**Solução:** 10. d5. O peão ataca o cavalo de c6 e o bispo de e6 ao mesmo tempo, e está protegido pelo peão de e4 e pelo bispo de c4. As pretas só conseguem salvar uma das 2 peças. Se 10... Bxd5, então 11. exd5, e o cavalo de c6 continua atacado. Em qualquer defesa, as brancas ganham uma peça por um peão.

```diagrama
fen: r2qk2r/ppp2ppp/2npbn2/3P4/2B1P3/5N2/PP1N1PPP/R2Q1RK1 b kq - 0 10
arrows: d5-c6, d5-e6, c4-d5
squares: d5
caption: Depois de 10. d5, o peão ataca 2 peças e está protegido pelo bispo de c4 e pelo peão de e4.
```

Esse é um garfo de peão, o mesmo padrão do post sobre o [garfo no xadrez](/blog/garfo-no-xadrez). Na análise, a pergunta que teria achado o lance é a segunda: quais eram os meus xeques, capturas e ameaças? O avanço d5 ameaça 2 peças, e quem só pensava em trocar os bispos nem chegou a olhar para ele.

## Onde a partida virou?

Depois da troca, a posição ficou equilibrada. O ponto de virada veio no 13º lance.

```diagrama
fen: r4rk1/pppq2pp/2nppn2/8/3PP3/1Q3N2/PP1N1PPP/2R2RK1 w - - 4 13
squares: b3, c4, a5
caption: As brancas jogam. A casa c4 parece boa para a torre, mas um cavalo preto em a5 atacaria b3 e c4 ao mesmo tempo.
```

As brancas jogaram 13. Tc4, com a ideia de dobrar as torres na coluna c. A resposta foi 13... Ca5.

```diagrama
fen: r4rk1/pppq2pp/3ppn2/n7/2RPP3/1Q3N2/PP1N1PPP/5RK1 w - - 6 14
arrows: a5-b3, a5-c4
squares: a5
caption: Depois de 13... Ca5, o cavalo ataca a dama em b3 e a torre em c4. A dama precisa sair, e as pretas ganham a qualidade.
```

Aqui a pergunta que faltou foi a primeira, feita de um jeito um pouco diferente: o que o adversário pode atacar depois do meu lance? Não havia ameaça imediata, mas 13. Tc4 colocou 2 peças valiosas ao alcance da mesma casa de cavalo. Na análise, escreva isso em 1 frase: "antes de mover uma peça, confira se a casa nova pode ser atacada junto com outra peça minha".

## O que fazer quando abrir o motor?

Com as anotações prontas, abra o motor e passe pelos momentos que você marcou. Nesta partida, ele confirmaria os 2 pontos: 10. d5 ganhava uma peça por um peão, e 13. Tc4 perdia a qualidade. Se as suas anotações já diziam isso, ótimo. Se não diziam, você encontrou exatamente o que precisa treinar.

Três cuidados nessa etapa:

1. **Não se preocupe com diferenças pequenas.** Uma avaliação que passa de 0,3 para 0,5 não é um erro que mereça treino. Procure as quedas grandes, que mudam o resultado.
2. **Jogue a ideia do motor no tabuleiro.** Se ele sugere um lance que você não entende, siga a continuação por alguns lances até a ideia aparecer.
3. **Deixe passar o que não faz sentido.** Nem todo lance de computador vira uma lição útil para o seu nível. Fique com os erros que você consegue explicar em 1 frase.

## Como transformar cada erro em treino?

Todo erro cai em um tipo, e cada tipo tem um treino próprio. A tabela abaixo é a que eu uso para organizar a lista de erros.

| Tipo de erro | Como reconhecer | Como treinar |
|---|---|---|
| Tática perdida | Havia um lance que ganhava material e você não viu, como 10. d5 | Problemas do mesmo padrão por alguns dias seguidos |
| Ameaça não vista | O adversário ganhou material com um lance que você não esperava, como 13... Ca5 | Antes de cada lance, perguntar o que o adversário pode atacar depois dele |
| Peça deixada sem defesa | Uma peça sua foi capturada de graça | Contar as peças soltas antes de cada lance |
| Plano errado | Você moveu peças sem objetivo e a posição piorou aos poucos | Estudar partidas de mestres com a mesma abertura e a mesma estrutura de peões |
| Final mal jogado | Você chegou ao final com vantagem e não ganhou | Treinar os [finais básicos](/blog/finais-basicos) até jogar sem pensar |
| Erro de relógio | Você errou com pouco tempo, depois de gastar muito na abertura | Partidas com incremento e decisões mais rápidas nos lances simples |

Guarde cada erro com a posição, o lance jogado, o lance certo e a ideia em 1 frase. Depois de 1 semana, tente resolver a posição de novo, como se fosse um problema. Se acertar, o erro sai da lista. Se errar, ele fica mais 1 semana.

Depois de 10 ou 15 partidas analisadas, a lista mostra um padrão. Se metade dos erros são ameaças não vistas, o treino da semana não é abertura: é o hábito das 3 perguntas, mais problemas de [táticas de xadrez](/blog/taticas-de-xadrez) com os padrões que apareceram. Muitos desses padrões também estão nos [erros mais comuns de iniciantes](/blog/erros-de-iniciantes).

## Como colocar a análise na rotina?

Analise as partidas lentas, aquelas em que você teve tempo para pensar. Partidas de 1 ou 3 minutos mostram mais os seus reflexos do que as suas ideias, e analisar todas elas toma um tempo que rende pouco. Uma boa regra é analisar 1 partida lenta para cada 2 ou 3 que jogar.

Se quiser um lugar para guardar tudo, o [app do Clube de Xadrez AJAX](https://app.ajaxclube.com.br) faz parte do trabalho dos passos 4 e 5: a análise de partidas em português explica o erro em palavras, e cada erro vai para a lista "Meus erros", que vira o material da revisão da semana. Os passos 1 a 3 continuam sendo seus, e são eles que fazem a diferença. Para encaixar a análise num plano completo de estudo, veja [como estudar xadrez sozinho](/blog/como-estudar-xadrez-sozinho).
