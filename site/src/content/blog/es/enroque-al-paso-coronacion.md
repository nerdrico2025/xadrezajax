---
title: "Enroque, captura al paso y coronación: las 3 reglas especiales del ajedrez"
description: "Cómo funciona el enroque en ajedrez y cuándo no se permite, qué es la captura al paso y cómo es la coronación del peón, con diagramas y un problema."
lang: es
key: regras-especiais
slug: enroque-al-paso-coronacion
category: primeiros-passos
date: 2026-12-27
pillar: false
fromClub: false
coverFen: "r1bqkb1r/pppp1ppp/2n2n2/1B2p3/4P3/5N2/PPPP1PPP/RNBQK2R w KQkq - 4 4"
coverSquares: ["e1", "g1", "f1"]
tags: ["enroque", "captura al paso", "coronación", "reglas del ajedrez", "principiantes"]
faq:
  - q: "¿Cómo funciona el enroque en ajedrez?"
    a: "El rey avanza 2 casillas hacia una de las torres y esa torre salta a la casilla de al lado del rey, del otro lado. Es la única jugada en la que 2 piezas se mueven al mismo tiempo."
  - q: "¿Se puede enrocar estando en jaque?"
    a: "No. El enroque está prohibido cuando el rey está en jaque, cuando pasa por una casilla atacada y cuando termina en una casilla atacada. Después de salir del jaque puedes enrocar más adelante, si el rey y esa torre no se han movido."
  - q: "¿Cuándo se puede capturar al paso?"
    a: "Solo en la jugada siguiente a que un peón rival avance 2 casillas y quede al lado de tu peón. Si haces otra jugada, pierdes el derecho a capturar ese peón al paso."
  - q: "¿El peón puede coronar dama si todavía tengo la mía?"
    a: "Sí. Al llegar a la última fila, el peón se convierte en dama, torre, alfil o caballo de su mismo color, a tu elección, aunque todavía tengas tu dama. Lo único que no puede ser es rey."
---

<p class="resposta"><strong>El enroque, la captura al paso y la coronación son las 3 reglas especiales del ajedrez: en el enroque el rey avanza 2 casillas y la torre pasa al otro lado de él, en la captura al paso un peón captura a otro que acaba de avanzar 2 casillas, y en la coronación el peón que llega a la última fila se convierte en otra pieza.</strong> Cada una tiene condiciones precisas, y casi todas las discusiones entre principiantes salen de los casos en que la regla no se aplica.</p>

En mis años enseñando ajedrez, estas 3 reglas son las que más provocan un "eso no se puede" en medio de la partida. Aquí explico cada una con diagramas de cuándo vale y cuándo no. Al final hay un problema de coronación que engaña a mucha gente.

## ¿Cómo funciona el enroque en ajedrez?

El enroque es la única jugada en la que mueves 2 piezas a la vez: el rey y una torre. Sirve para 2 cosas al mismo tiempo: sacar al rey del centro, donde queda expuesto, y poner la torre en juego.

1. El rey avanza **2 casillas** hacia una de las torres.
2. La torre **salta por encima del rey** y queda en la casilla de al lado, del otro lado.

Hay 2 enroques. El **enroque corto** se hace con la torre del flanco del rey y se anota O-O. El **enroque largo** se hace con la torre del flanco de la dama y se anota O-O-O.

```diagrama
fen: r1bqkb1r/pppp1ppp/2n2n2/1B2p3/4P3/5N2/PPPP1PPP/RNBQK2R w KQkq - 4 4
arrows: e1-g1, h1-f1
squares: e1, h1
caption: Después de 1. e4 e5 2. Cf3 Cc6 3. Ab5 Cf6, la Defensa Berlinesa, las blancas pueden jugar 4. O-O: el rey va de e1 a g1 y la torre de h1 a f1.
```

En esta posición el enroque largo todavía no es posible, porque la dama, el alfil y el caballo siguen entre el rey y la torre de a1. Por eso el enroque corto suele llegar primero: en ese flanco hay solo 2 piezas que sacar del camino.

En las partidas oficiales, el enroque se considera una jugada de rey. El hábito correcto es mover primero el rey y luego la torre, con la misma mano.

## ¿Cuándo no se puede enrocar?

Estos son todos los casos en que el enroque está prohibido. Basta con uno para impedirlo.

1. **El rey ya se movió** en algún momento de la partida, aunque haya vuelto a su casilla inicial.
2. **La torre de ese flanco ya se movió.** Todavía puedes enrocar con la otra torre si nunca salió de su lugar.
3. **Hay alguna pieza entre el rey y la torre**, tuya o del rival.
4. **El rey está en jaque.** No se puede escapar del jaque enrocando.
5. **El rey pasa por una casilla atacada** por el rival.
6. **El rey termina en una casilla atacada**, lo que sería ponerse en jaque.

Fíjate en que todas las reglas sobre casillas atacadas hablan del rey. La torre puede estar atacada y puede pasar por una casilla atacada. En el enroque largo esto importa: la casilla b1 (o b8, para las negras) puede estar atacada, porque solo la torre pasa por ella.

```diagrama
fen: 1r2k3/8/b7/8/8/8/P1PP1PPP/R3K2R w KQ - 0 1
arrows: a6-f1, b8-b1
squares: f1, b1
caption: El alfil de a6 ataca f1, la casilla por donde pasaría el rey en el enroque corto, así que O-O está prohibido. La torre negra ataca b1, pero el enroque largo es legal, porque el rey solo usa d1 y c1.
```

El caso del jaque tiene un detalle más. Estar en jaque ahora impide enrocar solo en esta jugada. Si sales del jaque con otra pieza, sin mover el rey ni esa torre, el derecho a enrocar sigue vigente para después.

## ¿Qué es la captura al paso?

La captura al paso, también llamada en passant, que en francés significa "de paso", es una captura que solo puede hacer un peón, contra otro peón, en una situación muy concreta.

1. Un peón rival sale de su casilla inicial avanzando **2 casillas** de una vez.
2. Queda **justo al lado** de tu peón, en la misma fila.
3. En la **jugada siguiente**, y solo en ella, tu peón puede capturarlo como si hubiera avanzado 1 sola casilla.

Tu peón va a la casilla que el rival "saltó" y el peón capturado sale del tablero. Es la única captura del ajedrez en la que la pieza que captura no termina en la casilla de la pieza capturada.

```diagrama
fen: rnbqkb1r/ppp1pppp/5n2/3pP3/8/8/PPPP1PPP/RNBQKBNR w KQkq d6 0 3
arrows: e5-d6
squares: d5, d6
caption: Después de 1. e4 Cf6 2. e5 d5, el peón negro avanzó 2 casillas y quedó al lado del peón de e5. Las blancas pueden jugar 3. exd6 al paso, y el peón de d5 sale del tablero.
```

Esta apertura es la Defensa Alekhine, y la captura al paso en d6 es una posibilidad real en esta línea. La captura al paso nunca es obligatoria, salvo cuando es la única jugada legal de la posición, algo poco frecuente.

## ¿Cuándo no vale la captura al paso?

Estos son los casos que más discusiones provocan.

- **Si dejas pasar la jugada, pierdes el derecho.** Si haces cualquier otra jugada, ya no puedes capturar ese peón al paso.
- **El peón tiene que haber avanzado 2 casillas de una vez.** Un peón que avanzó 1 casilla y luego otra más no se puede capturar al paso.
- **Solo un peón captura y solo un peón es capturado.** Ninguna otra pieza hace ni sufre la captura al paso.
- **Tu peón tiene que estar en su 5.ª fila** (la 4.ª, para las negras). Es la única fila desde la que puede quedar al lado de un peón que avanzó 2 casillas.

```diagrama
fen: rn1qkb1r/ppp1pppp/5n2/3pPb2/3P4/8/PPP2PPP/RNBQKBNR w KQkq - 1 4
squares: d5, e5
caption: La misma apertura, pero las blancas jugaron 3. d4 y las negras 3... Af5. Ahora exd6 es ilegal: el derecho a capturar al paso existía solo en la jugada anterior.
```

## ¿Cómo funciona la coronación del peón?

Cuando un peón llega a la última fila del tablero (la 8.ª para las blancas, la 1.ª para las negras), tiene que cambiarse por otra pieza de su mismo color. La jugada termina solo cuando la nueva pieza está en el tablero.

Eliges libremente entre **dama, torre, alfil o caballo**. No puede convertirse en rey ni quedarse como peón. La elección no depende de las piezas que hayas perdido: puedes tener 2 damas, o incluso más, al mismo tiempo.

Casi siempre se elige la dama, que es la pieza más fuerte. En la notación, la coronación se indica con el signo igual: e8=D significa que el peón llegó a e8 y se convirtió en dama.

### ¿Qué es la subpromoción?

La subpromoción es coronar cualquier pieza que no sea la dama. Parece un desperdicio, pero hay 2 situaciones en las que es la mejor jugada: cuando el caballo da un jaque que la dama no daría y cuando la dama ahogaría al rey rival.

```diagrama
fen: 6br/5Ppk/7p/5P2/8/8/8/2K5 w - - 0 1
arrows: f7-f8
squares: f8, h7
caption: Con f8=C, el nuevo caballo da jaque al rey de h7. Las piezas negras ocupan g8, h8, g7 y h6, y g6 está cubierta: es jaque mate. Con f8=D ni siquiera habría jaque.
```

El caballo llega a casillas que la dama no alcanza, por eso hay posiciones en las que solo él resuelve. Es el mismo salto en L que convierte al caballo en la pieza de la [horquilla](/es/blog/horquilla-ajedrez).

## Las 3 reglas lado a lado

| Regla | Quién la hace | Cuándo vale | Cuándo no vale |
|---|---|---|---|
| Enroque | Rey y torre | Ninguno se movió y el camino está libre | Rey en jaque, pasando o llegando a una casilla atacada |
| Captura al paso | Solo el peón | La jugada siguiente al avance de 2 casillas del peón vecino | Después de cualquier otra jugada |
| Coronación | Solo el peón | Al llegar a la última fila | Nunca es rey ni sigue siendo peón |

## Problema: juegan las blancas y ganan

El peón blanco está a 1 casilla de coronar. La jugada más natural solo empata. Busca la jugada que gana antes de leer la solución.

```diagrama
fen: 8/5P1k/5K2/8/8/8/8/8 w - - 0 1
squares: f7
caption: Juegan las blancas y ganan. Cuidado con la jugada automática.
```

**Solución:** si las blancas juegan 1. f8=D, el rey negro no está en jaque y no tiene ninguna casilla libre: es ahogado, y la partida termina en tablas.

La jugada correcta es **1. f8=T**. La torre no controla la diagonal que controlaría la dama, y el rey negro recupera la casilla h6. Después de 1... Rh6, la única jugada de las negras, llega 2. Th8#.

```diagrama
fen: 7R/8/5K1k/8/8/8/8/8 b - - 2 2
arrows: h8-h6
squares: h6
caption: Después de 1. f8=T Rh6 2. Th8#, la torre da jaque por la columna h y el rey blanco cubre g5, g6 y g7. Es mate.
```

Ese es el motivo práctico para conocer la subpromoción: en finales con poco material, la dama puede quitarle todas las casillas al rey rival sin darle jaque.

## Cómo practicar las reglas especiales

La mejor forma de fijar estas reglas es jugar y buscarlas a propósito. Antes de enrocar, repasa las 6 condiciones. Cuando un peón rival avance 2 casillas al lado del tuyo, pregúntate si la captura al paso conviene en ese momento. Y cada vez que vayas a coronar, comprueba que la dama no deje al rey rival sin jugadas.

En la app AJAX, en [app.ajaxclube.com.br](https://app.ajaxclube.com.br), las partidas contra la IA son un buen lugar para hacerlo, sin apuro y sin discusiones sobre las reglas. Si todavía tienes dudas sobre el movimiento básico de alguna pieza, mira [cómo se mueven las piezas](/es/blog/como-se-mueven-las-piezas), y para el camino completo desde armar el tablero, la guía [Cómo jugar ajedrez](/es/blog/como-jugar-ajedrez).
