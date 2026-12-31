---
title: "Notación de ajedrez: cómo leer y anotar una partida"
description: "Cómo funciona la notación de ajedrez: nombres de las casillas, letras de las piezas, captura, jaque, enroque, coronación, los signos ! y ? y una partida comentada."
lang: es
key: notacao
slug: notacion-de-ajedrez
category: primeiros-passos
date: 2027-01-09
pillar: false
fromClub: false
coverFen: "r1bqkb1r/pp3ppp/2n1pn2/2pp4/3P4/2PBPN2/PP3PPP/RNBQK2R w KQkq - 1 6"
coverSquares: ["b1", "f3", "d2"]
tags: ["notación de ajedrez", "reglas del ajedrez", "principiantes", "notación algebraica"]
faq:
  - q: "¿Cómo se lee la notación de ajedrez?"
    a: "Cada jugada lleva la letra de la pieza y la casilla de llegada. Cf3 quiere decir caballo a f3. Las jugadas de peón no llevan letra: e4 es el peón que va a e4. La x indica captura, + es jaque y # es mate."
  - q: "¿Cuáles son las letras de las piezas en español?"
    a: "R es el rey, D la dama, T la torre, A el alfil y C el caballo. El peón no tiene letra. En inglés las letras cambian: K, Q, R, B y N."
  - q: "¿Qué significan O-O y O-O-O?"
    a: "O-O es el enroque corto, con la torre del lado del rey. O-O-O es el enroque largo, con la torre del lado de la dama. Muchos libros y planillas lo escriben con ceros, 0-0 y 0-0-0, y significa lo mismo."
  - q: "¿Qué significan ! y ? en una partida de ajedrez?"
    a: "Son comentarios sobre la jugada. ! es una buena jugada y !! una jugada brillante. ? es un error y ?? un error grave. !? es una jugada interesante y ?! una jugada dudosa."
---

<p class="resposta"><strong>La notación de ajedrez escribe cada jugada con la letra de la pieza y la casilla de llegada: Cf3 quiere decir "caballo a f3" y e4 quiere decir "peón a e4".</strong> Algunos signos completan la jugada: x para la captura, + para el jaque, # para el mate, O-O para el enroque y = para la coronación. Con esto puedes leer cualquier libro, cualquier partida de este blog y anotar las tuyas.</p>

El sistema que se usa hoy se llama notación algebraica. Aquí muestro los nombres de las casillas, las letras de las piezas en español, inglés y portugués, todos los signos que aparecen en una partida y una partida corta comentada para practicar la lectura.

## ¿Cómo se llaman las casillas del tablero?

El tablero tiene 8 columnas, de la **a** a la **h**, y 8 filas, de la **1** a la **8**. El nombre de cada casilla es la letra de la columna más el número de la fila, siempre desde el punto de vista de las blancas. Las blancas empiezan en las filas 1 y 2, y las negras en las filas 7 y 8.

```diagrama
fen: 4k3/8/8/8/8/8/8/4K3 w - - 0 1
squares: a1, h1, e4, a8, h8
caption: a1 es la esquina inferior izquierda de las blancas y h8 la esquina opuesta. El rey blanco empieza en e1 y el negro en e8. La casilla marcada en el centro es e4.
```

Un truco para no equivocarse: la casilla h1, en la esquina derecha de las blancas, siempre es blanca. Si el tablero está colocado al revés, los nombres de las casillas no coinciden con la notación.

## ¿Cuáles son las letras de las piezas?

Cada pieza tiene una letra mayúscula, y la letra cambia según el idioma. El peón es la única pieza sin letra en todos ellos.

| Pieza | Español | Inglés | Portugués |
|---|---|---|---|
| Rey | R | K (King) | R (Rei) |
| Dama | D | Q (Queen) | D (Dama) |
| Torre | T | R (Rook) | T (Torre) |
| Alfil | A | B (Bishop) | B (Bispo) |
| Caballo | C | N (Knight) | C (Cavalo) |
| Peón | sin letra | sin letra | sin letra |

El mayor cuidado es con los libros en inglés: allí la R es la torre, no el rey, y el caballo es N, porque la K ya es del rey. Los programas de ajedrez y el formato PGN usan las letras en inglés.

## ¿Cómo se anota una jugada?

Una jugada normal tiene 2 partes: la letra de la pieza y la casilla adonde llega. La casilla de salida no aparece, porque casi siempre solo una pieza de ese tipo puede ir a esa casilla.

1. **Ac4**: el alfil va a c4.
2. **e4**: el peón va a e4. Sin letra, es peón.
3. **Dh5**: la dama va a h5.

Las jugadas se numeran por pares. "1. e4 e5" quiere decir que las blancas jugaron e4 y las negras respondieron e5. Cuando una línea empieza con una jugada de las negras, el número lleva puntos suspensivos: "4... Dg5" es la 4ª jugada de las negras.

## ¿Cómo se anotan la captura, el jaque y el mate?

La captura lleva una **x** entre la pieza y la casilla. En la captura de peón, en lugar de la letra va la columna de donde salió el peón: exd5 quiere decir que el peón de la columna e capturó en d5.

El **+** al final de la jugada marca el jaque, y el **#** marca el jaque mate. Algunas publicaciones usan ++ para el mate, pero el # es el más común.

```diagrama
fen: rnbqk1nr/ppp1bppp/3p4/4p3/2B1P3/5N2/PPPP1PPP/RNBQK2R w KQkq - 2 4
arrows: c4-f7
squares: c4, f7
caption: Después de 1. e4 e5 2. Cf3 d6 3. Ac4 Ae7, la jugada Axf7+ se lee así: el alfil captura en f7 y da jaque. Aquí sirve solo como ejemplo de notación.
```

## ¿Cómo se anotan el enroque y la coronación?

El enroque corto, con la torre del lado del rey, es **O-O**. El enroque largo, con la torre del lado de la dama, es **O-O-O**. En las planillas de torneo mucha gente lo escribe con ceros, 0-0 y 0-0-0, y las 2 formas valen.

La coronación usa el signo igual seguido de la pieza elegida. **e8=D** quiere decir que el peón llegó a e8 y se convirtió en dama, y **g8=D+** quiere decir que la nueva dama ya da jaque. Las reglas completas de las 2 jugadas están en [enroque, captura al paso y coronación](/es/blog/enroque-al-paso-coronacion).

## ¿Y si 2 piezas pueden ir a la misma casilla?

A veces 2 piezas iguales llegan a la misma casilla. En ese caso se añade la columna de donde sale la pieza, justo después de la letra. Si las 2 están en la misma columna, se usa la fila.

```diagrama
fen: r1bqkb1r/pp3ppp/2n1pn2/2pp4/3P4/2PBPN2/PP3PPP/RNBQK2R w KQkq - 1 6
arrows: b1-d2, f3-d2
squares: d2
caption: Los 2 caballos blancos pueden ir a d2. Cbd2 es el caballo que sale de b1 y Cfd2 el que sale de f3. Escribir solo Cd2 sería ambiguo.
```

Lo mismo pasa con las torres. Con torres en a1 y f1, se escribe Tad1 o Tfd1. Con torres en e1 y e3, las 2 en la columna e, se escribe T1e2 o T3e2.

## ¿Qué significan los signos ! y ?

Después de la jugada, quien comenta la partida puede añadir un signo con su opinión. Estos signos no forman parte de la jugada, son un comentario.

| Signo | Significado |
|---|---|
| ! | Buena jugada |
| !! | Jugada brillante, difícil de encontrar |
| ? | Error |
| ?? | Error grave, que suele perder la partida |
| !? | Jugada interesante, digna de probarse |
| ?! | Jugada dudosa |

Al final de la partida va el resultado: **1-0** cuando ganan las blancas, **0-1** cuando ganan las negras y **½-½** en caso de tablas.

## Una partida corta para practicar la lectura

Esta secuencia es una trampa conocida, el Gambito Blackburne Shilling. Es corta, usa casi todos los signos de esta guía y muestra cómo una sola jugada codiciosa puede decidirlo todo.

**1. e4 e5 2. Cf3 Cc6 3. Ac4 Cd4?! 4. Cxe5? Dg5! 5. Cxf7?? Dxg2 6. Tf1 Dxe4+ 7. Ae2 Cf3# 0-1**

Jugada a jugada: en la 3ª jugada las negras dejan el peón de e5 sin defensa, lo que es dudoso. Las blancas capturan con 4. Cxe5?, y las negras responden 4... Dg5!, que ataca el caballo y el peón de g2 a la vez.

```diagrama
fen: r1b1kbnr/pppp1ppp/8/4N1q1/2BnP3/8/PPPP1PPP/RNBQK2R w KQkq - 1 5
arrows: g5-g2, g5-e5
squares: g5
caption: Después de 4... Dg5, la dama negra ataca el caballo de e5 y el peón de g2. Las blancas eligen 5. Cxf7??, que ataca la dama y la torre de h8, pero se olvida de su propio rey.
```

Después de 5... Dxg2, la torre de h1 está atacada y las blancas la salvan con 6. Tf1. Entonces llega 6... Dxe4+, jaque con captura, y 7. Ae2 tapa el jaque. La última jugada es 7... Cf3#.

```diagrama
fen: r1b1kbnr/pppp1Npp/8/8/4q3/5n2/PPPPBP1P/RNBQKR2 w Qkq - 2 8
arrows: f3-e1, e4-e2
squares: e1, f3
caption: Posición final. El caballo de f3 da jaque. El alfil de e2 no puede capturarlo porque está clavado por la dama en e4, y el rey no tiene casilla libre: es mate.
```

El alfil sujeto por la dama es una [clavada](/es/blog/clavada-y-pincho), tema de otra guía del blog.

## Problema: da mate y anótalo bien

Las blancas dan mate en 1 jugada. Encuentra la jugada y escríbela de la forma correcta.

```diagrama
fen: 6rk/6pp/3N4/q3N3/8/8/5PPP/6K1 w - - 0 1
squares: d6, e5, f7
caption: Juegan las blancas y dan mate en 1. Atención a la notación.
```

**Solución:** el caballo va a f7 y da el mate de la coz, porque el rey negro está encerrado por sus propias piezas. Los 2 caballos llegan a f7, así que "Cf7#" no basta. Lo correcto es **1. Cef7#** o **1. Cdf7#**: las 2 jugadas son mate.

```diagrama
fen: 6rk/5Npp/3N4/q7/8/8/5PPP/6K1 b - - 1 1
arrows: f7-h8
squares: f7, h8
caption: Después de 1. Cef7#, el caballo da jaque al rey en h8. g8, g7 y h7 están ocupadas por piezas negras y ninguna pieza negra alcanza f7.
```

## Cómo practicar la notación

La forma más rápida de aprender es reproducir partidas con un tablero al lado, jugada a jugada, como con la partida de arriba. Después, anota en papel tus partidas lentas, aunque sean amistosas. En poco tiempo leerás "Cbd2" sin pensar.

En la app AJAX, en [app.ajaxclube.com.br](https://app.ajaxclube.com.br), tus partidas quedan guardadas con todas las jugadas anotadas, y el análisis explica dónde estuvo el error. Si todavía estás aprendiendo los movimientos, empieza por la guía [Cómo jugar ajedrez](/es/blog/como-jugar-ajedrez).
