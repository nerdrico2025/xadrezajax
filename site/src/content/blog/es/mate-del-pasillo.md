---
title: "Mate del pasillo y otros 4 mates que tienes que conocer"
description: "Qué es el mate del pasillo y cómo evitarlo, más el mate de la coz, el mate de Anastasia, el mate árabe y el mate de Boden, cada uno con un problema para entrenar."
lang: es
key: mates
slug: mate-del-pasillo
category: taticas-e-treino
date: 2027-01-04
pillar: false
fromClub: false
coverFen: "3Q2k1/5ppp/8/8/8/8/5PPP/6K1 b - - 0 1"
coverSquares: ["d8", "g8"]
tags: ["mate del pasillo", "patrones de mate", "tácticas de ajedrez", "mate de la coz", "problemas de ajedrez"]
faq:
  - q: "¿Qué es el mate del pasillo?"
    a: "Es el jaque mate que da una torre o la dama en la última fila, cuando el rey está atrapado detrás de sus propios peones y no tiene casilla de escape."
  - q: "¿Cómo se evita el mate del pasillo?"
    a: "Abre una casilla de escape para el rey, avanzando uno de los peones que tiene delante, como h3 con blancas o ...h6 con negras, cuando haya tiempo. También ayuda dejar una torre o la dama vigilando la última fila."
  - q: "¿Qué es el mate de la coz?"
    a: "Es el mate que da el caballo cuando el rey está rodeado por sus propias piezas y no tiene ninguna casilla libre. El ejemplo más común es el rey en h8, la torre en g8, los peones en g7 y h7 y el caballo blanco en f7."
  - q: "¿Cuáles son los patrones de mate más comunes?"
    a: "Entre principiantes, los que más aparecen son el mate del pasillo, el mate de la coz, el mate de Anastasia, el mate árabe y el mate de Boden, además de los mates básicos con dama y con torre."
---

<p class="resposta"><strong>El mate del pasillo es el jaque mate que da una torre o la dama en la última fila, cuando el rey está atrapado detrás de sus propios peones.</strong> Es el mate más común entre principiantes. Junto con el mate de la coz, el mate de Anastasia, el mate árabe y el mate de Boden, forma un grupo de patrones que decide muchas partidas.</p>

Cada patrón viene con el dibujo final del mate y un problema para que encuentres la jugada. Intenta resolverlo antes de leer la solución. Si la idea de jaque mate todavía no está firme, empieza por la guía de [jaque mate y ahogado](/es/blog/jaque-mate-y-ahogado).

## ¿Qué es el mate del pasillo?

El rey enrocado suele quedar detrás de 3 peones. Eso lo protege de los ataques de frente, pero lo deja sin salida cuando una torre o la dama llega a la última fila.

```diagrama
fen: 3Q2k1/5ppp/8/8/8/8/5PPP/6K1 b - - 0 1
arrows: d8-g8
squares: d8, g8
caption: La dama en d8 da jaque por la octava fila. El rey no puede ir a f8 ni a h8, que la dama también vigila, y sus propios peones tapan f7, g7 y h7.
```

La defensa es abrir una "ventana": avanzar un peón de delante del rey, como h3 con blancas o ...h6 con negras, en un momento tranquilo de la partida. Con la casilla de escape, la última fila deja de ser una trampa.

### Problema: las blancas juegan y dan mate en 2

```diagrama
fen: 1q4k1/pp3ppp/8/8/4Q3/8/PP3PPP/4R1K1 w - - 0 1
squares: e4, e1
caption: Las blancas juegan y dan mate en 2 jugadas.
```

**Solución:** 1. De8+. La dama se ofrece en e8, apoyada por la torre de e1. La dama negra es la única pieza que vigila la última fila y está obligada a capturar: 1... Dxe8. Ahora entra la torre con 2. Txe8#. La dama de b8 no podía cumplir las 2 tareas a la vez.

## ¿Qué es el mate de la coz?

En el mate de la coz, el rey está tan rodeado por sus propias piezas que no tiene ninguna casilla libre. Alcanza con un jaque de caballo, que no se puede tapar.

```diagrama
fen: kr6/ppN5/8/8/8/8/5PPP/6K1 b - - 0 1
arrows: c7-a8
squares: c7, a8
caption: El caballo en c7 da mate. El rey en a8 está encerrado por la torre en b8 y los peones en a7 y b7.
```

La versión más conocida es en el otro rincón, con el rey en h8 y la torre en g8. La combinación clásica con sacrificio de dama, el mate de Philidor, aparece en la guía de [tácticas de ajedrez](/es/blog/tacticas-de-ajedrez).

### Problema: las blancas juegan y dan mate en 1

```diagrama
fen: 6rk/pp4pp/3N4/2q5/8/8/PP3PPP/4Q1K1 w - - 0 1
squares: d6, h8
caption: Las blancas juegan y dan mate en 1 jugada.
```

**Solución:** 1. Cf7#. El caballo da jaque al rey en h8. La torre en g8 y los peones en g7 y h7 le quitan todas las casillas al rey, y ninguna pieza negra llega a f7. La dama blanca ni siquiera tuvo que intervenir.

## ¿Qué es el mate de Anastasia?

El mate de Anastasia junta un caballo y una torre (o la dama) contra el rey en la columna h. El caballo en e7 vigila g8 y g6, el peón de g7 tapa la última salida y la torre da el jaque por la columna.

```diagrama
fen: 5r2/4N1pk/8/7R/8/8/5PPP/6K1 b - - 0 1
arrows: h5-h7, e7-g8, e7-g6
squares: h7
caption: La torre en h5 da mate. El caballo en e7 cubre g8 y g6, y el peón en g7 es del propio bando negro.
```

### Problema: las blancas juegan y dan mate en 2

```diagrama
fen: 1q3r1k/pp2N1pp/8/7Q/8/3R4/PP3PPP/6K1 w - - 0 1
squares: e7, h7
caption: Las blancas juegan y dan mate en 2 jugadas.
```

**Solución:** 1. Dxh7+. La dama se entrega para abrir la columna h. La única jugada de las negras es 1... Rxh7. Entonces sigue 2. Th3#, con el caballo de e7 cubriendo g8 y g6. Fíjate que la torre de d3 necesitaba la tercera fila libre para llegar a h3.

## ¿Qué es el mate árabe?

El mate árabe es uno de los patrones más antiguos que se conocen. La torre da mate al lado del rey, en el rincón, y el caballo defiende la torre y vigila la casilla de enfrente.

```diagrama
fen: 7k/7R/5N2/8/8/8/5PPP/6K1 b - - 0 1
arrows: h7-h8, f6-g8, f6-h7
squares: h7, f6
caption: La torre en h7 da mate. El caballo en f6 defiende la torre y cubre g8. La casilla g7 está en la fila de la torre.
```

### Problema: las blancas juegan y dan mate en 2

```diagrama
fen: r6k/pp1R3p/8/8/4N3/8/5PPP/6K1 w - - 0 1
squares: d7, e4
caption: Las blancas juegan y dan mate en 2 jugadas.
```

**Solución:** 1. Cf6. No es jaque, pero no hay defensa. El caballo cubre g8 y h7, y la torre en la séptima fila cubre g7, así que el rey negro no puede moverse. La amenaza es 2. Txh7#. Si las negras avanzan el peón con 1... h6 o 1... h5, sigue 2. Th7#, con el mismo dibujo. Cualquier otra jugada permite 2. Txh7#.

## ¿Qué es el mate de Boden?

En el mate de Boden, 2 alfiles en diagonales cruzadas dan mate al rey que enrocó en el flanco de dama. El nombre viene del inglés Samuel Boden, que dio este mate en una partida contra Schulder, en Londres, en 1853.

```diagrama
fen: 2kr4/3p4/B7/8/5B2/8/5PPP/6K1 b - - 0 1
arrows: a6-c8, f4-b8
squares: a6, f4
caption: El alfil en a6 da jaque por la diagonal. El alfil en f4 cubre b8 y c7, y la torre y el peón negros tapan d8 y d7.
```

### Problema: las blancas juegan y dan mate en 2

```diagrama
fen: 2kr3r/pp3ppp/2n5/8/5B2/5Q2/PP2BPPP/3R2K1 w - - 0 1
squares: c6, c8
caption: Las blancas juegan y dan mate en 2 jugadas.
```

**Solución:** 1. Dxc6+. La dama se entrega en c6. El rey no puede ir a b8, que vigila el alfil de f4, ni a d7, que vigila la torre de d1, así que las negras están obligadas a jugar 1... bxc6. El peón salió de b7 y abrió la diagonal: 2. Aa6#.

## ¿Cómo reconocer cada patrón?

| Mate | Piezas que atacan | Señal en la posición |
|---|---|---|
| Pasillo | Torre o dama | Rey detrás de 3 peones, sin casilla de escape |
| Coz | Caballo | Rey en el rincón rodeado por sus propias piezas |
| Anastasia | Caballo y torre o dama | Rey en h7 con peón en g7 y caballo en e7 |
| Árabe | Torre y caballo | Rey en el rincón y caballo cubriendo la casilla de enfrente |
| Boden | 2 alfiles | Rey en c8 con las diagonales hacia c8 y b8 abiertas |

En muchos de estos mates, la jugada decisiva es un sacrificio de dama que saca a un defensor del camino. Cuando reconoces el dibujo final, es mucho más fácil encontrar el sacrificio que lleva hasta él.

## ¿Qué preguntas hacerte antes de cada jugada?

Conocer los dibujos sirve en los 2 lados del tablero: para dar mate y para no recibirlo. Antes de cada jugada, hazte estas 3 preguntas:

1. **¿Mi rey tiene casilla de escape?** Si está detrás de 3 peones y el rival tiene torre o dama, la última fila puede estar en peligro.
2. **¿Quién defiende mi última fila?** Si es una sola pieza, un sacrificio puede desviarla, como en el primer problema.
3. **¿Algún caballo rival se acerca a mi rey?** Un caballo en f7, e7 o f6 junto a un rey encerrado es la señal de alarma del mate de la coz, del mate de Anastasia y del mate árabe.

Hazte las mismas preguntas sobre el rey del rival. Muchas veces el mate ya está en el tablero y pasa desapercibido porque nadie lo miró.

## ¿Cómo entrenar los patrones de mate?

El secreto es repetir hasta reconocer el dibujo sin pensar. Arma cada posición final en un tablero, cambia las piezas de lugar y mira qué cambia. Después resuelve problemas cortos de mate en 1 y en 2, unos cuantos por día.

En la app AJAX ([app.ajaxclube.com.br](https://app.ajaxclube.com.br)), el problema del día y el entrenamiento guiado traen posiciones así, y la lista "Meus erros" guarda los mates que dejaste pasar en tus partidas para que los repases después. Para ver estos mates junto a los demás golpes, la guía de [tácticas de ajedrez](/es/blog/tacticas-de-ajedrez) reúne los 10 patrones que más deciden partidas.
