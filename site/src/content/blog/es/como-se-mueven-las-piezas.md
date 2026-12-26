---
title: "Cómo se mueven las piezas de ajedrez: rey, dama, torre, alfil, caballo y peón"
description: "Cómo se mueven las piezas de ajedrez, una por una: rey, dama, torre, alfil, caballo y peón, con diagramas, el valor de cada pieza y un ejercicio."
lang: es
key: pecas
slug: como-se-mueven-las-piezas
category: primeiros-passos
date: 2026-12-26
pillar: false
fromClub: false
coverFen: "rnbqkbnr/pppp1ppp/8/4p3/4P3/8/PPPP1PPP/RNBQKBNR w KQkq - 0 2"
coverSquares: ["g1", "f3", "h3"]
tags: ["piezas de ajedrez", "reglas del ajedrez", "principiantes", "caballo", "peón"]
faq:
  - q: "¿Cómo se mueven las piezas de ajedrez?"
    a: "El rey se mueve 1 casilla en cualquier dirección, la torre en línea recta, el alfil en diagonal, la dama en línea recta y en diagonal, el caballo en forma de L saltando piezas y el peón avanza hacia adelante y captura en diagonal."
  - q: "¿Qué pieza de ajedrez puede saltar sobre otras?"
    a: "Solo el caballo. Todas las demás piezas se detienen cuando encuentran otra pieza en su camino. La única excepción es el enroque, en el que la torre pasa por encima del rey."
  - q: "¿El peón puede retroceder en ajedrez?"
    a: "No. El peón es la única pieza que nunca vuelve atrás. Avanza 1 casilla, o 2 en su primera jugada, y captura 1 casilla en diagonal hacia adelante."
  - q: "¿Cuál es la pieza más fuerte del ajedrez?"
    a: "La dama, que vale unos 9 peones. Combina el movimiento de la torre y del alfil y puede controlar hasta 27 casillas en un tablero vacío."
---

<p class="resposta"><strong>Cada una de las 6 piezas de ajedrez tiene su propio movimiento: el rey avanza 1 casilla en cualquier dirección, la dama se mueve en línea recta y en diagonal, la torre en línea recta, el alfil en diagonal, el caballo en forma de L y el peón hacia adelante.</strong> Solo el caballo salta sobre otras piezas, y solo el peón captura de una forma distinta a como se mueve.</p>

Aquí vas a ver una pieza a la vez, cada una con un diagrama de una situación de partida y no con la pieza sola en el tablero. Al final hay una tabla con el valor de las piezas y un ejercicio corto para comprobar que el movimiento de cada una quedó claro.

Antes de empezar, 2 reglas valen para todas las piezas. Una pieza puede ir a una casilla vacía o capturar una pieza rival ocupando su casilla. Y ninguna pieza puede terminar en una casilla donde ya hay una pieza de su mismo color.

## ¿Cómo se mueve el rey?

El rey se mueve 1 casilla por vez, en cualquier dirección: hacia adelante, hacia atrás, hacia los lados y en diagonal. Es la pieza más importante, porque el objetivo del juego es darle jaque mate, pero no es la más fuerte.

La regla que más confunde a los principiantes es esta: **el rey nunca puede ir a una casilla atacada por una pieza rival.** Por eso los 2 reyes nunca quedan en casillas vecinas.

```diagrama
fen: 7k/8/8/r7/3K4/8/8/8 w - - 0 1
arrows: d4-c4, d4-e4, d4-c3, d4-d3, d4-e3
squares: c5, d5, e5
caption: El rey blanco en d4 tendría 8 casillas, pero la torre negra en a5 controla toda la fila 5. Le quedan las 5 casillas de las flechas.
```

El rey también participa en el enroque, la única jugada en la que 2 piezas se mueven juntas. Tiene reglas propias, que explico en [Enroque, captura al paso y coronación](/es/blog/enroque-al-paso-coronacion).

## ¿Cómo se mueve la dama?

La dama avanza todas las casillas que quiera en línea recta y en diagonal, en cualquiera de las 8 direcciones. Es como una torre y un alfil juntos en una sola pieza. Solo se detiene cuando encuentra otra pieza en el camino.

Por ser tan fuerte, la dama es también la pieza que el principiante pierde con más frecuencia. Ataca muchas cosas a la vez, pero cada pieza menor que la amenaza la obliga a escapar.

```diagrama
fen: rnbqkbnr/pppp1ppp/8/4p2Q/4P3/8/PPPP1PPP/RNB1KBNR b KQkq - 1 2
arrows: h5-e5, h5-f7, h5-h7
squares: h5
caption: Después de 1. e4 e5 2. Dh5, la dama ataca el peón de e5, que no tiene defensa, el peón de f7 y el peón de h7 por la columna h.
```

En esta posición las negras defienden el peón de e5 con 2... Cc6. El peón de f7 está protegido por el rey y el de h7 por la torre de h8, así que la dama todavía no gana nada. Cuando conozcas los principios de la apertura, vas a entender por qué sacar la dama tan temprano suele traer problemas.

## ¿Cómo se mueve la torre?

La torre avanza todas las casillas que quiera por las columnas y las filas, hacia adelante, hacia atrás y hacia los lados. Nunca se mueve en diagonal.

```diagrama
fen: 7k/8/4P3/8/1n2R3/8/8/6K1 w - - 0 1
arrows: e4-e5, e4-e1, e4-b4, e4-h4
squares: e4
caption: La torre en e4 sube solo hasta e5, porque su propio peón está en e6. Hacia la izquierda puede capturar el caballo de b4, pero no sigue hasta a4.
```

Fíjate en las 2 formas de detenerse. Frente a una pieza propia, la torre se queda en la casilla anterior. Frente a una pieza rival, puede capturarla y ocupar su casilla, y ahí termina el movimiento.

## ¿Cómo se mueve el alfil?

El alfil avanza todas las casillas que quiera en diagonal. Como las diagonales unen casillas del mismo color, **el alfil nunca cambia de color**. Cada jugador empieza con 2 alfiles: uno recorre solo las casillas claras y el otro solo las oscuras.

```diagrama
fen: 1r4k1/8/8/8/5B2/8/8/6K1 w - - 0 1
arrows: f4-b8, f4-h6, f4-c1, f4-h2
squares: f4
caption: El alfil en f4 está en una casilla oscura y va a quedarse en ellas toda la partida. Por la diagonal larga ataca la torre de b8.
```

Por eso, cuando pierdes un alfil, la mitad del tablero se queda sin esa vigilancia. Los alfiles rinden más cuando las diagonales están abiertas, sin peones en el camino.

## ¿Cómo se mueve el caballo?

El caballo se mueve en forma de L: 2 casillas en línea recta y luego 1 hacia el costado. Otra forma de verlo es que va a la casilla más cercana que no está en la misma columna, fila o diagonal que la suya.

Es la única pieza que **salta por encima de las demás**, tanto las propias como las rivales. Por eso es la única que puede salir antes de que muevas un peón.

```diagrama
fen: rnbqkbnr/pppp1ppp/8/4p3/4P3/8/PPPP1PPP/RNBQKBNR w KQkq - 0 2
arrows: g1-f3, g1-h3, g1-e2
squares: g1
caption: El caballo de g1 salta los peones y puede ir a f3, h3 o e2. La jugada más común aquí es 2. Cf3, que ataca el peón de e5.
```

Un detalle ayuda mucho a ver las jugadas del caballo: **en cada salto cambia de color de casilla.** Si está en una casilla clara, todas las casillas a las que llega son oscuras.

```diagrama
fen: 4k3/8/2ppp3/3N4/2PPP3/8/8/4K3 w - - 0 1
squares: b6, c7, e7, f6, f4, e3, c3, b4
caption: Rodeado por 6 peones, el caballo en d5 sigue libre. Está en una casilla clara y llega a las 8 casillas marcadas, todas oscuras.
```

Ese salto en L es lo que convierte al caballo en la pieza del ataque doble. Para verlo en la práctica, la guía sobre la [horquilla en ajedrez](/es/blog/horquilla-ajedrez) muestra cómo una sola jugada de caballo puede atacar al rey y a la dama a la vez.

## ¿Cómo se mueve el peón?

El peón es la pieza con más reglas y la única que nunca retrocede.

1. Avanza **1 casilla hacia adelante**, siempre por la misma columna.
2. En su **primera jugada**, puede avanzar 1 o 2 casillas.
3. **Captura en diagonal**, 1 casilla hacia adelante, a la derecha o a la izquierda.
4. Si hay cualquier pieza en la casilla de enfrente, queda **bloqueado**, porque no captura hacia adelante.

```diagrama
fen: 4k3/8/8/3pp3/4P3/8/1P6/4K3 w - - 0 1
arrows: b2-b3, b2-b4, e4-d5
squares: e4, e5
caption: El peón de b2 nunca se movió y puede avanzar 1 o 2 casillas. El peón de e4 está bloqueado por el peón de e5, pero puede capturar el de d5 en diagonal.
```

El peón tiene 2 reglas especiales más. Cuando llega a la última fila se convierte en otra pieza, lo que se llama coronación. Y existe una captura que solo hacen los peones, la captura al paso. Las 2 están explicadas con ejemplos en [Enroque, captura al paso y coronación](/es/blog/enroque-al-paso-coronacion).

## ¿Cuánto vale cada pieza de ajedrez?

Estos valores no son una regla, son una referencia para decidir cambios. Entregar una torre por un caballo, por ejemplo, suele ser un mal negocio.

| Pieza | Cómo se mueve | Cómo captura | Valor aproximado |
|---|---|---|---|
| Rey | 1 casilla en cualquier dirección | Igual que se mueve | Sin valor: perderlo es perder la partida |
| Dama | Línea recta y diagonal, sin límite | Igual que se mueve | 9 |
| Torre | Línea recta, sin límite | Igual que se mueve | 5 |
| Alfil | Diagonal, sin límite | Igual que se mueve | 3 |
| Caballo | En L, saltando piezas | Igual que se mueve | 3 |
| Peón | 1 casilla hacia adelante, o 2 en su primera jugada | 1 casilla en diagonal hacia adelante | 1 |

## Problema: ¿qué pieza blanca puede capturar la dama?

La dama negra está en e5 y juegan las blancas. Cuatro piezas blancas parecen apuntarle, pero solo una puede capturarla de verdad. Revisa el movimiento de cada una antes de leer la solución.

```diagrama
fen: 6k1/5ppp/8/R1p1q3/4P3/2P2N2/5PPP/B5K1 w - - 0 1
squares: e5
caption: Juegan las blancas. Torre en a5, alfil en a1, peón en e4 y caballo en f3: ¿quién captura la dama?
```

**Solución:** 1. Cxe5. El caballo de f3 salta en L a e5 y gana la dama. Las otras 3 piezas no pueden:

- La **torre** de a5 está en la misma fila que la dama, pero el peón negro de c5 está en el camino.
- El **alfil** de a1 está en la misma diagonal, pero el propio peón blanco de c3 cierra el paso.
- El **peón** de e4 está justo delante de la dama, y el peón no captura hacia adelante, solo en diagonal.

Si acertaste, ya dominas el movimiento de las piezas. Si no, vuelve a la sección de la pieza que te confundió.

## Cómo practicar el movimiento de las piezas

El movimiento de las piezas solo se vuelve automático jugando. En tus primeras partidas, antes de cada jugada, pregúntate a qué casillas llega la pieza que vas a mover y qué casillas atacan las piezas rivales. En poco tiempo deja de ser una cuenta y se vuelve un hábito.

Si juegas en la app AJAX, en [app.ajaxclube.com.br](https://app.ajaxclube.com.br), las partidas contra la IA te dejan jugar a tu ritmo, y el análisis de la partida te muestra qué jugada te costó material. Para el paso siguiente, que es armar el tablero, entender el jaque y el jaque mate y jugar una primera partida, la guía completa es [Cómo jugar ajedrez](/es/blog/como-jugar-ajedrez).
