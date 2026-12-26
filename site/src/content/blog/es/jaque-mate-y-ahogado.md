---
title: "Jaque, jaque mate y tablas: cómo termina una partida de ajedrez"
description: "Qué es el jaque, las 3 formas de salir de él, el jaque mate y todas las tablas, con foco en el ahogado en ajedrez y las trampas que convierten victorias en empate."
lang: es
key: xeque-mate
slug: jaque-mate-y-ahogado
category: primeiros-passos
date: 2027-01-02
pillar: false
fromClub: false
coverFen: "8/8/8/8/8/6Q1/5K2/7k b - - 1 1"
coverSquares: ["h1", "g3"]
tags: ["jaque mate", "ahogado", "tablas", "reglas del ajedrez", "principiantes"]
faq:
  - q: "¿Qué es el ahogado en ajedrez?"
    a: "El ahogado ocurre cuando el jugador que tiene el turno no está en jaque y no tiene ninguna jugada legal. La partida termina en tablas en ese momento, aunque el otro bando tenga mucho más material."
  - q: "¿Cuál es la diferencia entre jaque mate y ahogado?"
    a: "En los 2 casos el jugador no tiene jugadas legales. En el jaque mate el rey está en jaque y gana quien dio el mate. En el ahogado el rey no está en jaque y la partida es tablas."
  - q: "¿Cómo funciona la regla de las 50 jugadas?"
    a: "Si cada jugador hizo 50 jugadas seguidas sin ninguna captura y sin mover ningún peón, el jugador que tiene el turno puede reclamar tablas. Con 75 jugadas en esa situación, las tablas son automáticas."
  - q: "¿Repetir la posición 3 veces son tablas automáticas?"
    a: "No. Según las Leyes de la FIDE, el jugador que tiene el turno reclama las tablas cuando la misma posición aparece por 3ª vez, o va a aparecer con la jugada que anota. Solo la 5ª repetición termina la partida de forma automática."
---

<p class="resposta"><strong>Una partida de ajedrez termina con jaque mate, cuando el rey está atacado y no tiene escapatoria, o en tablas.</strong> Las tablas son el ahogado, el acuerdo entre los jugadores, la triple repetición, la regla de las 50 jugadas y las posiciones en las que nadie puede dar mate. El ahogado es el que más engaña: el jugador con el turno no está en jaque, no tiene ninguna jugada legal, y quien iba ganando se queda con medio punto.</p>

Aquí explico el jaque y las 3 formas de salir de él, qué convierte un jaque en mate y cada tipo de tablas tal como lo describen las Leyes de la FIDE. La mayor parte del texto trata del ahogado, con 3 trampas reales de final y un problema en el que el bando perdedor salva la partida.

## ¿Qué es el jaque y cómo se sale de él?

El jaque es el ataque al rey. Cuando tu rey está en jaque, tienes que resolverlo en esa misma jugada. No se puede pasar ni jugar otra cosa, y ninguna jugada puede dejar a tu propio rey en jaque.

Hay solo 3 formas de salir del jaque:

1. **Mover el rey** a una casilla que no esté atacada.
2. **Capturar** la pieza que da jaque, con cualquier pieza, incluso con el rey si la pieza no está protegida.
3. **Interponer** una pieza entre el rey y la pieza atacante. Esto solo funciona contra la dama, la torre y el alfil, porque el jaque de caballo y el de peón no tienen casilla en medio.

```diagrama
fen: 4k3/pp4pp/2n5/8/1b6/8/5PPP/4R1K1 b - - 0 1
arrows: e1-e8, b4-e1, c6-e7, b4-e7
squares: e8
caption: La torre de e1 da jaque por la columna e. Las negras pueden mover el rey (Rd8, Rf8, Rd7 o Rf7), capturar con Axe1 o interponer con Ce7, Ce5 o Ae7. Re7 no vale, porque la casilla sigue en la columna de la torre.
```

Hay un caso especial: el **jaque doble**, cuando 2 piezas dan jaque a la vez. Ninguna jugada puede capturar o tapar 2 piezas al mismo tiempo, así que la única salida es mover el rey.

## ¿Qué es el jaque mate?

El jaque mate es un jaque sin ninguna de las 3 salidas: el rey no tiene casilla libre, la pieza atacante no se puede capturar y el jaque no se puede tapar. La partida termina en ese momento y gana quien dio el mate. El rey nunca se captura de verdad.

```diagrama
fen: 5rk1/5p1Q/6p1/6N1/8/8/5PPP/6K1 b - - 0 1
arrows: h7-g8, g5-h7
squares: g8, h7
caption: La dama en h7 da jaque, protegida por el caballo de g5. El rey no puede tomar la dama, h8 y g7 están cubiertas por ella, y f8 y f7 están ocupadas por piezas negras. Es mate.
```

Los mates siguen patrones que se repiten, como el mate del pasillo, explicado en la guía [mate del pasillo y otros mates](/es/blog/mate-del-pasillo).

## ¿Cuáles son las formas de tablas en ajedrez?

Las Leyes de la FIDE recogen 5 caminos hacia las tablas. Fíjate en que algunos ocurren solos y otros dependen de que un jugador los reclame.

| Tablas | Cuándo ocurren | ¿Son automáticas? |
|---|---|---|
| Ahogado | El jugador con el turno no está en jaque y no tiene jugadas legales | Sí |
| Acuerdo | Un jugador las ofrece y el otro acepta | Depende de los 2 |
| Triple repetición | La misma posición aparece 3 veces | No, las reclama el jugador con el turno. Con la 5ª vez son automáticas |
| Regla de las 50 jugadas | 50 jugadas de cada bando sin captura y sin mover peón | No, las reclama el jugador con el turno. Con 75 jugadas son automáticas |
| Material insuficiente | Ningún bando puede dar mate con ninguna serie de jugadas legales | Sí |

### ¿Cómo funciona la triple repetición?

La posición tiene que ser la misma en todos los detalles: las mismas piezas en las mismas casillas, el mismo jugador con el turno y los mismos derechos de enroque y de captura al paso. Las repeticiones no tienen que ser seguidas. Quien reclama es el jugador con el turno, ante el árbitro, cuando la posición acaba de aparecer por 3ª vez o cuando anota la jugada que la va a producir.

### ¿Cómo funciona la regla de las 50 jugadas?

La cuenta vuelve a cero con cada captura y con cada jugada de peón. Cuando cada jugador completa 50 jugadas sin ninguna de las 2 cosas, el jugador con el turno puede reclamar tablas. La regla existe para que un bando no siga jugando sin fin en una posición que no sabe ganar.

### ¿Qué es material insuficiente?

Son las posiciones en las que el mate es imposible: rey contra rey, rey y alfil contra rey, rey y caballo contra rey, y rey y alfil contra rey y alfil con los alfiles en casillas del mismo color. Rey y 2 caballos contra rey no está en la lista. El mate no se puede forzar, pero existe si el defensor se equivoca, así que la partida sigue.

## ¿Qué es el ahogado en ajedrez?

El ahogado es la posición en la que el jugador con el turno **no está en jaque** y **no tiene ninguna jugada legal**. El rey no puede moverse sin caer en jaque y las demás piezas, si las hay, están bloqueadas. La partida termina en tablas en el acto.

El ahogado casi siempre le pasa al bando que va ganando. Tiene una dama o una torre de más, encierra al rey rival sin darle jaque y le quita su última jugada. Por eso recomiendo aprenderse de memoria las 3 trampas que siguen.

### Trampa 1: rey y dama contra rey

```diagrama
fen: 8/8/8/8/8/3Q4/5K2/7k w - - 0 1
arrows: d3-h3, d3-g3
squares: h3, g3
caption: Juegan las blancas. Dh3 es mate: jaque por la columna h, con g1, g2 y h2 cubiertas. Dg3, a 1 casilla de distancia, es ahogado.
```

Las 2 jugadas se parecen mucho. Con **1. Dh3#** la dama da jaque y el rey blanco cubre g1 y g2. Con **1. Dg3** la dama quita h2, g2 y g1, pero no da jaque, y las negras no tienen jugada. El error nace de la prisa por encerrar al rey.

### Trampa 2: rey y torre contra rey

```diagrama
fen: 7k/1R6/6K1/8/8/8/8/8 w - - 0 1
arrows: b7-b8, b7-g7
squares: b8, g7
caption: Tb8 es mate por la octava fila. Tg7, protegida por el rey, quita g8 y h7 sin dar jaque: ahogado.
```

El rey blanco en g6 ya hizo su trabajo y cubre g7 y h7. Solo falta el jaque: **1. Tb8#**. Quien juega **1. Tg7** para pegar la torre al rey deja a las negras sin casilla y sin jaque.

### Trampa 3: la captura golosa

```diagrama
fen: 8/8/8/8/4Q2p/8/p1K5/k7 w - - 0 1
arrows: e4-h4, e4-e1
squares: h4, a1
caption: El peón de h4 es la única jugada de las negras. Dxh4 se la quita y ahoga. De1, o De5, es mate.
```

Esta es la más traicionera. El rey negro en a1 ya está atrapado: el rey blanco cubre b1 y b2, y el peón de a2 no puede avanzar. Lo único que todavía da jugadas a las negras es el peón de h4. Si las blancas juegan **1. Dxh4**, a las negras no les queda nada que mover. Lo correcto es **1. De1#**.

Un solo hábito resuelve las 3 trampas. Cuando el rival tiene pocas piezas, pregúntate antes de cada jugada: "¿después de mi jugada, le queda alguna jugada legal?". Si la respuesta es no, tu jugada tiene que ser jaque.

## Problema: juegan las negras y hacen tablas

Ahora la otra cara de la moneda. Las blancas tienen dama contra torre y van a ganar si no pasa nada. Las negras tienen una jugada que salva la partida.

```diagrama
fen: k5r1/p7/P7/4Q3/8/8/5P1P/7K b - - 0 1
squares: a8, g8
caption: Juegan las negras y hacen tablas. Mira cuántas jugadas tiene el rey negro.
```

**Solución:** 1... Tg1+. El rey blanco no puede ir a g2, que cubre la torre, ni a h2, donde está su propio peón. La torre no está protegida, así que la única jugada es 2. Rxg1.

```diagrama
fen: k7/p7/P7/4Q3/8/8/5P1P/6K1 b - - 0 2
squares: a8, b8, b7
caption: Después de 2. Rxg1, juegan las negras y no están en jaque. b8 está cubierta por la dama, b7 por el peón de a6 y el peón de a7 está bloqueado. Es ahogado.
```

La clave fue ver que el rey negro ya no tenía jugadas. La torre era la única pieza que podía moverse, y entregarla con jaque dejó a las negras sin nada.

## Cómo practicar el final de la partida

Practica los mates básicos de dama y de torre contra el rey solo hasta dar mate sin ahogar. Los [finales básicos](/es/blog/finales-basicos) muestran el método paso a paso, y la guía [Cómo jugar ajedrez](/es/blog/como-jugar-ajedrez) tiene las reglas completas para quien empieza.

En la app AJAX, en [app.ajaxclube.com.br](https://app.ajaxclube.com.br), las partidas contra la IA sirven bien para esto: juega el final hasta el mate y revisa en el análisis si alguna jugada dejó al rey rival sin jugadas antes de tiempo. El ahogado también está entre los [errores de principiantes](/es/blog/errores-de-principiantes) que más puntos cuestan.
