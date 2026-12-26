---
title: "Táticas de xadrez: os 10 padrões que mais decidem partidas"
description: "Os 10 padrões de táticas de xadrez que mais aparecem nas partidas, do garfo ao mate do corredor, com exemplo, problema resolvido e um jeito simples de treinar."
lang: pt
key: taticas
slug: taticas-de-xadrez
category: taticas-e-treino
date: 2026-12-26
pillar: true
fromClub: false
coverFen: "8/6pp/2q3k1/4N3/8/8/5PPP/6K1 b - - 0 1"
coverSquares: ["e5", "g6", "c6"]
tags: ["táticas", "treino", "combinações", "problemas de xadrez", "padrões táticos"]
faq:
  - q: "O que são táticas no xadrez?"
    a: "Táticas são lances ou sequências curtas de lances que ganham material ou dão mate porque exploram um problema concreto da posição do adversário, como uma peça sem defesa ou um rei sem casas de fuga."
  - q: "Quais são as táticas de xadrez mais importantes?"
    a: "Os padrões que mais decidem partidas são o garfo, a cravada, o espeto, o ataque descoberto, o xeque duplo, a eliminação do defensor, o desvio, a atração, o mate do corredor e a sobrecarga."
  - q: "Qual é a diferença entre tática e estratégia no xadrez?"
    a: "A estratégia é o plano de longo prazo, como melhorar as peças ou atacar uma fraqueza. A tática é o golpe concreto de poucos lances que resolve a partida ou ganha material agora."
  - q: "Quantos problemas de tática devo resolver por dia?"
    a: "Entre 5 e 10 problemas por dia, resolvidos com calma e com a variante calculada até o fim, rendem mais do que dezenas de problemas feitos no chute."
  - q: "Como enxergar táticas durante a partida?"
    a: "Antes de cada lance, olhe primeiro os xeques, depois as capturas e depois as ameaças, para você e para o adversário. A maior parte das táticas começa com um desses 3 tipos de lance."
---

<p class="resposta"><strong>Táticas de xadrez são golpes curtos que ganham material ou dão mate porque exploram um defeito concreto da posição do adversário.</strong> Os 10 padrões que mais decidem partidas são o garfo, a cravada, o espeto, o ataque descoberto, o xeque duplo, a eliminação do defensor, o desvio, a atração, o mate do corredor e a sobrecarga. Quem reconhece esses 10 desenhos no tabuleiro ganha muitas partidas que antes terminavam empatadas ou perdidas.</p>

Este guia mostra cada padrão com uma definição curta, um diagrama com a ideia e, na maioria deles, um problema para você resolver, com a solução explicada logo depois. No final há uma tabela que resume os 10 padrões e um método simples para treinar táticas todos os dias.

## O que são táticas no xadrez?

Uma tática é um lance, ou uma sequência curta de lances, que obriga o adversário a escolher entre 2 coisas ruins. Quase sempre a tática nasce de um defeito na posição: uma peça solta, um rei sem casas de fuga, 2 peças na mesma linha ou uma peça que tem trabalho demais.

Nos meus anos ensinando xadrez, percebi que os alunos que mais evoluem não são os que decoram mais aberturas. São os que aprendem a enxergar esses defeitos. Por isso eu sempre começo pelos padrões: eles se repetem em milhares de partidas, só mudam de lugar no tabuleiro.

### Qual é a diferença entre tática e estratégia?

A estratégia responde à pergunta "qual é o meu plano?". A tática responde à pergunta "o que acontece agora, nos próximos 2 ou 3 lances?". Um bom plano estratégico costuma criar as condições para a tática aparecer, mas é a tática que ganha a peça ou dá o mate.

## 1. O que é o garfo?

**Garfo** é o lance em que uma peça ataca 2 peças do adversário ao mesmo tempo. Como ele só consegue salvar uma, você ganha a outra. O cavalo é o rei dos garfos, porque ataca em direções que as outras peças não cobrem.

```diagrama
fen: 8/6pp/2q3k1/4N3/8/8/5PPP/6K1 b - - 0 1
arrows: e5-g6, e5-c6
squares: e5
caption: O cavalo saiu de d3 para e5 com xeque no rei em g6 e ataque à dama em c6. O rei precisa sair do xeque e a dama cai.
```

Neste exemplo, o lance Ce5+ funciona porque nenhuma peça preta defende a casa e5 e porque o rei e a dama estão a um salto de cavalo da mesma casa. O garfo tem muitas variações, com peão, dama e até rei, e eu explico todas elas no [guia completo do garfo](/blog/garfo-no-xadrez), que traz também um problema só sobre esse tema.

## 2. O que é a cravada?

**Cravada** é quando uma peça sua ataca uma peça do adversário que não pode sair do lugar, porque atrás dela está uma peça mais valiosa. Se atrás estiver o rei, a cravada é absoluta: a peça cravada nem pode se mexer, porque seria um lance ilegal.

```diagrama
fen: 4k3/pp3ppp/2n5/1B6/8/8/5PPP/6K1 b - - 0 1
arrows: b5-e8
squares: c6
caption: O bispo em b5 crava o cavalo em c6 contra o rei em e8. O cavalo não tem nenhum lance legal.
```

Quando atrás da peça cravada está a dama ou uma torre, a cravada é relativa. A peça pode até sair, mas aí você captura a peça maior. A cravada vai ganhar um guia próprio aqui no blog, junto com o espeto, porque os 2 temas têm muitos detalhes.

### Problema: as brancas jogam e ganham

As brancas têm um lance que ganha a dama preta. Procure uma diagonal onde a dama e o rei estejam alinhados.

```diagrama
fen: 7k/pp4qp/6p1/8/8/2P5/5BPP/6K1 w - - 0 1
squares: f2
caption: As brancas jogam e ganham a dama.
```

**Solução:** 1. Bd4. O bispo entra na diagonal que vai de d4 até h8 e crava a dama em g7 contra o rei. A dama só pode andar por essa diagonal, e qualquer casa dela é atacada pelo bispo. O melhor que as pretas conseguem é 1... Dxd4+ 2. cxd4, entregando a dama por um bispo. O peão em c3 é o detalhe que faz a tática funcionar: ele defende a casa d4.

## 3. O que é o espeto?

**Espeto** é a cravada ao contrário. A peça mais valiosa fica na frente e a menos valiosa atrás. Quando a da frente sai do ataque, você captura a que estava atrás. O espeto mais forte começa com um xeque, porque o rei é obrigado a sair.

```diagrama
fen: 6r1/8/4k3/8/2B5/8/5PPP/6K1 b - - 0 1
arrows: c4-g8
squares: e6, g8
caption: O bispo foi de e2 para c4 com xeque. O rei em e6 precisa sair da diagonal e o bispo captura a torre em g8.
```

Repare que o rei preto não pode fugir para d5 nem para f7, porque essas casas continuam na mesma diagonal. Qualquer lance de rei deixa a torre em g8 sem proteção. Torres e damas também dão espetos, sobretudo em colunas e fileiras abertas nos finais.

## 4. O que é o ataque descoberto?

**Ataque descoberto** acontece quando você move uma peça e, ao sair do caminho, ela libera o ataque de outra peça sua que estava atrás. Se o ataque liberado for contra o rei, o nome é **xeque descoberto**. O perigo é que a peça que se moveu fica livre para fazer o que quiser, inclusive capturar.

```diagrama
fen: r3k3/5ppp/8/8/4B3/8/5PPP/4R1K1 w - - 0 1
arrows: e4-a8, e1-e8
squares: e4
caption: O bispo em e4 tapa a coluna da torre. Com Bxa8+, ele captura a torre preta e a torre branca em e1 dá xeque descoberto.
```

### Problema: as brancas jogam e ganham

A dama branca em d1 e a dama preta em d8 estão na mesma coluna. Só uma peça branca está no meio do caminho.

```diagrama
fen: 2bq2k1/pp3ppp/8/8/8/3B4/PP3PPP/3Q2K1 w - - 0 1
squares: d3
caption: As brancas jogam e ganham a dama.
```

**Solução:** 1. Bxh7+. O bispo sai da coluna d com xeque e captura um peão. As pretas precisam cuidar do rei e não têm tempo de salvar a dama. Depois de 1... Rxh7 2. Dxd8, as brancas entregaram um bispo e ganharam dama e peão. A chave é o xeque: sem ele, as pretas simplesmente tirariam a dama da coluna.

## 5. O que é o xeque duplo?

**Xeque duplo** é um ataque descoberto em que as 2 peças dão xeque ao mesmo tempo: a que se moveu e a que foi liberada. É o lance mais forçante do xadrez, porque nenhuma captura ou bloqueio resolve 2 xeques de uma vez. A única defesa é mover o rei.

```diagrama
fen: 7k/5N1p/4q3/8/8/8/1B6/6K1 b - - 0 1
arrows: f7-h8, b2-h8
squares: h8
caption: O cavalo saltou de e5 para f7 com xeque e abriu a diagonal do bispo em b2. A dama em e6 poderia capturar o cavalo, mas no xeque duplo só o rei pode se mexer.
```

### Problema: as brancas jogam e dão mate em 1

O rei preto está cercado pelas próprias peças. Encontre o lance que dá 2 xeques ao mesmo tempo.

```diagrama
fen: 3qkb2/3p1p2/3P4/8/4N3/8/5PPP/4R1K1 w - - 0 1
squares: e4
caption: As brancas jogam e dão mate em 1 lance.
```

**Solução:** 1. Cf6#. O cavalo dá xeque de f6 e libera a coluna e para a torre, que também dá xeque. O rei não tem para onde ir: d8, f8, d7 e f7 estão ocupadas pelas peças pretas, e e7 é atacada pela torre e pelo peão em d6. Compare com 1. Cg5+: aí é só um xeque descoberto, e as pretas se defendem colocando a dama ou o bispo em e7.

## 6. O que é a eliminação do defensor?

**Eliminação do defensor** é capturar, ou trocar, a peça que protege um alvo importante. Depois que o defensor sai do tabuleiro, o alvo fica indefeso. O alvo pode ser uma peça ou uma casa de mate.

```diagrama
fen: 5rk1/5pp1/5n2/6B1/8/3B3Q/5PPP/6K1 w - - 0 1
arrows: g5-f6, f6-h7
squares: f6, h7
caption: O cavalo em f6 é o único defensor de h7. Depois de 1. Bxf6 gxf6, a dama entra em h7 com mate, apoiada pelo bispo em d3.
```

Se as brancas jogassem Dh7+ direto, o cavalo simplesmente capturaria a dama. Por isso o primeiro lance é tirar o defensor, e só depois atacar o alvo.

### Problema: as brancas jogam e ganham

O bispo preto em e5 é atacado pela torre. Ele tem só 1 defensor.

```diagrama
fen: 8/pp1k1ppp/2n5/1B2b3/8/8/PP3PPP/4R1K1 w - - 0 1
squares: c6, e5
caption: As brancas jogam e ganham uma peça.
```

**Solução:** 1. Bxc6+. O bispo captura o cavalo, que era o único defensor de e5, e ainda dá xeque. Se 1... Rxc6 ou 1... bxc6, as brancas jogam 2. Txe5 e ficam com uma peça a mais. Se as pretas defenderem o bispo com o rei, com 1... Rd6, as brancas jogam 2. Bxb7 e também ficam com uma peça a mais. O xeque é importante: ele tira das pretas o tempo de salvar o bispo.

## 7. O que é o desvio?

**Desvio** é obrigar uma peça do adversário a sair da casa ou da linha que ela está defendendo. Normalmente o desvio usa um xeque ou uma oferta de peça que o adversário não pode recusar. O defensor sai, e a casa que ele cuidava fica livre.

```diagrama
fen: 8/5Pk1/4K3/8/8/8/8/r6R w - - 0 1
arrows: h1-h7
squares: g7, f8
caption: O rei em g7 vigia a casa de coroação f8. Com Th7+, as brancas tiram o rei dali: se Rxh7, o peão coroa com f8=D.
```

### Problema: as brancas jogam e ganham

O peão branco em e7 está a 1 passo de virar dama. A torre preta em e8 é a única peça que impede isso.

```diagrama
fen: 4r3/4P1pk/7p/2B5/8/8/5PPP/3R2K1 w - - 0 1
squares: e8
caption: As brancas jogam e ganham a torre ou fazem uma dama.
```

**Solução:** 1. Td8. A torre ataca a torre preta e se oferece. Se 1... Txd8, o peão captura e coroa: 2. exd8=D. Se 1... Txe7, o bispo em c5 retoma com 2. Bxe7 e as brancas ficam com uma torre a mais. Se a torre preta fugir pela 8ª fileira, o peão coroa em e8, e se ela capturar a dama nova, a torre em d8 retoma. Em todas as linhas a torre preta é desviada da casa e8.

## 8. O que é a atração?

**Atração** é o oposto do desvio. Em vez de tirar uma peça de uma casa, você puxa uma peça, quase sempre o rei, para uma casa ruim, em geral oferecendo material. Na casa nova, ela fica exposta a um garfo, a um espeto ou a um mate.

```diagrama
fen: 4r2k/6pp/7N/3Q4/8/8/5PPP/6K1 w - - 0 1
arrows: d5-g8
squares: g8
caption: Com Dg8+, a dama atrai a torre para g8, porque o rei não pode capturar a dama, que está defendida pelo cavalo. Depois de Txg8, Cf7 é mate sufocado.
```

Essa combinação é o famoso mate sufocado, que muita gente conhece como mate de Philidor. O rei fica preso pelas próprias peças, e o cavalo dá o mate sozinho.

### Problema: as brancas jogam e ganham

O cavalo branco quer chegar em f7, de onde atacaria o rei e a dama preta. Mas hoje o rei preto defende f7.

```diagrama
fen: 3q1bk1/5pp1/8/4N3/8/8/5PP1/6KR w - - 0 1
squares: h8, f7
caption: As brancas jogam e ganham a dama.
```

**Solução:** 1. Th8+. A torre se oferece com xeque, e o único lance das pretas é 1... Rxh8. Agora o rei está em h8, longe de f7, e vem o garfo: 2. Cxf7+. Depois de 2... Rg8 ou 2... Rh7, as brancas jogam 3. Cxd8 e trocam uma torre por dama e peão. Sem a atração, 1. Cxf7 não funciona, porque o rei captura o cavalo.

## 9. O que é o mate do corredor?

**Mate do corredor** é o mate dado por uma torre ou pela dama na última fileira, quando o rei está preso atrás dos próprios peões. É um dos mates mais comuns em partidas de todos os níveis, porque nasce de um descuido simples: deixar o rei sem casa de fuga.

```diagrama
fen: 6k1/5ppp/8/8/8/8/5PPP/3R2K1 w - - 0 1
arrows: d1-d8
squares: d8
caption: Os peões em f7, g7 e h7 prendem o próprio rei. Td8 é mate.
```

A defesa mais simples é abrir uma "janela" para o rei, avançando um dos peões da frente dele, como h6 ou g6, quando houver tempo. O mate do corredor também vai ganhar um guia próprio aqui no blog.

### Problema: as brancas jogam e dão mate em 2

A torre preta em c8 é a única peça que guarda a 8ª fileira. A dama preta em d7 a defende.

```diagrama
fen: 2r3k1/3q1ppp/8/8/8/8/2Q2PPP/2R3K1 w - - 0 1
squares: c8
caption: As brancas jogam e dão mate em 2 lances.
```

**Solução:** 1. Dxc8+. A dama branca se entrega e elimina a torre que guardava o corredor. Se 1... Dxc8, a torre branca entra com 2. Txc8#. Se as pretas tentarem bloquear com 1... Dd8 ou 1... De8, a dama branca captura com mate: 2. Dxd8# ou 2. Dxe8#. A torre em c1, atrás da dama, é o que faz a combinação funcionar.

## 10. O que é a sobrecarga?

**Sobrecarga** acontece quando uma peça do adversário tem 2 tarefas de defesa ao mesmo tempo. Você ataca uma das tarefas, e quando ela cumpre essa, abandona a outra.

```diagrama
fen: 6k1/6pp/4p3/3n1b2/2B4N/8/5PPP/6K1 w - - 0 1
arrows: c4-d5, h4-f5
squares: e6
caption: O peão em e6 defende sozinho o cavalo em d5 e o bispo em f5. Depois de 1. Bxd5 exd5, o cavalo captura em f5.
```

### Problema: as brancas jogam e ganham

A torre preta em d8 defende o bispo em d6 e também guarda a casa e8.

```diagrama
fen: 3r2k1/5ppp/3b4/8/8/8/5PPP/3RR1K1 w - - 0 1
squares: d8
caption: As brancas jogam e ganham.
```

**Solução:** 1. Txd6. Se 1... Txd6, a torre preta abandonou a 8ª fileira, e 2. Te8# é mate do corredor. Se as pretas não retomarem, ficam com um bispo a menos. Compare com 1. Te8+ direto: a torre em d8 captura com Txe8 e não sobra nada. Repare que esse problema junta 2 padrões, sobrecarga e mate do corredor, o que é muito comum nas partidas reais.

## Como os 10 padrões táticos se comparam?

| Padrão | O que faz | Peça que mais usa |
|---|---|---|
| Garfo | Ataca 2 alvos de uma vez | Cavalo |
| Cravada | Prende uma peça na frente de outra mais valiosa | Bispo |
| Espeto | Ataca a peça da frente para ganhar a de trás | Torre e bispo |
| Ataque descoberto | Move uma peça e libera o ataque de outra | Bispo e cavalo, na frente de torre ou dama |
| Xeque duplo | Dá 2 xeques ao mesmo tempo | Cavalo, com torre ou bispo |
| Eliminação do defensor | Captura quem protege o alvo | Bispo e torre |
| Desvio | Tira o defensor da casa que ele cuida | Torre |
| Atração | Puxa o rei ou uma peça para uma casa ruim | Dama e torre, com sacrifício |
| Mate do corredor | Mata o rei preso atrás dos peões | Torre e dama |
| Sobrecarga | Explora uma peça com 2 tarefas | Torre e dama |

Muitas combinações juntam 2 ou 3 desses padrões. A atração prepara um garfo, a eliminação do defensor prepara um mate do corredor, e assim por diante. Quanto melhor você conhecer cada peça isolada, mais rápido vai enxergar a combinação inteira.

## Como treinar táticas de xadrez?

Tática se aprende por repetição de padrões. O objetivo do treino não é decorar soluções, e sim fazer o seu olho reconhecer o desenho antes mesmo de calcular. Este é o método que uso com os meus alunos:

1. **Resolva poucos problemas por dia.** Entre 5 e 10 problemas, todos os dias, rendem mais do que 50 de uma vez no fim de semana.
2. **Calcule até o fim antes de mexer.** Escreva ou diga em voz alta a variante completa, incluindo a melhor defesa do adversário. Acertar o primeiro lance no chute não conta.
3. **Olhe xeques, capturas e ameaças, nessa ordem.** Em toda posição, liste primeiro todos os xeques possíveis, depois todas as capturas e depois as ameaças. A maior parte das táticas está nessa lista.
4. **Faça a mesma pergunta pelo adversário.** Antes de cada lance seu na partida, procure os xeques, capturas e ameaças que ele terá depois do seu lance.
5. **Revise os seus erros.** As táticas que você deixou passar nas suas próprias partidas ensinam mais do que qualquer livro, porque mostram exatamente os padrões que você ainda não enxerga.

### Quais sinais indicam que existe uma tática?

Alguns sinais aparecem antes de quase toda tática. Quando você notar um deles, pare e procure com mais cuidado:

- uma peça do adversário sem defesa;
- o rei do adversário sem casas de fuga ou com poucas peças em volta;
- 2 peças do adversário na mesma linha, coluna ou diagonal;
- 2 peças do adversário a um salto de cavalo da mesma casa;
- uma peça do adversário defendendo 2 coisas ao mesmo tempo.

## Onde praticar

O caminho mais simples é juntar os 2 lados do treino: problemas todos os dias e revisão das próprias partidas. No [app do Clube de Xadrez AJAX](https://app.ajaxclube.com.br), o problema do dia e a trilha de treino trazem posições com esses 10 padrões, e a análise das partidas em português mostra o lance em que a tática estava lá e guarda o erro na lista "Meus erros" para você rever depois.

Comece pelo garfo, a cravada e o mate do corredor, que são os 3 que mais aparecem nas partidas de quem está começando. Quando esses 3 ficarem automáticos, os outros 7 ficam bem mais fáceis de enxergar.
