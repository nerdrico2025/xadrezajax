---
title: "Cómo jugar ajedrez: guía completa para empezar desde cero"
description: "Cómo jugar ajedrez desde cero: el tablero, cómo se mueve cada pieza, jaque mate, enroque, captura al paso, coronación, valor de las piezas y tu primera partida."
lang: es
key: como-jogar
slug: como-jugar-ajedrez
category: primeiros-passos
date: 2026-12-26
pillar: true
fromClub: false
coverFen: "rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1"
coverSquares: ["d1", "d8"]
tags: ["reglas del ajedrez", "principiantes", "cómo jugar ajedrez", "movimiento de las piezas", "jaque mate"]
faq:
  - q: "¿Cómo se juega al ajedrez para principiantes?"
    a: "Coloca el tablero con la casilla blanca en la esquina derecha, aprende cómo se mueven las 6 piezas y juega con un objetivo: dar jaque mate al rey rival. Las blancas empiezan y cada jugador hace 1 jugada por turno."
  - q: "¿Cómo se acomoda el tablero de ajedrez?"
    a: "La casilla de la esquina derecha de cada jugador es blanca. Las torres van en las esquinas, luego los caballos y los alfiles, la dama en la casilla de su color y el rey a su lado. Los 8 peones ocupan la fila de adelante."
  - q: "¿Quién empieza en el ajedrez, blancas o negras?"
    a: "Las blancas siempre hacen la primera jugada. Después los jugadores se turnan, 1 jugada cada uno, y no se puede pasar el turno."
  - q: "¿Cuál es la diferencia entre jaque y jaque mate?"
    a: "Jaque es cuando el rey está atacado y todavía puede escapar. Jaque mate es cuando el rey está atacado y ninguna jugada lo saca del ataque. El jaque mate termina la partida."
  - q: "¿Cuánto vale cada pieza de ajedrez?"
    a: "Según los valores que se usan para orientar los cambios, el peón vale 1, el caballo y el alfil valen 3, la torre vale 5 y la dama vale 9. El rey no tiene valor, porque perderlo es perder la partida."
  - q: "¿Qué es el rey ahogado en ajedrez?"
    a: "El ahogado ocurre cuando el jugador al que le toca mover no está en jaque, pero no tiene ninguna jugada legal. La partida termina en tablas, aunque el otro bando tenga mucho más material."
---

<p class="resposta"><strong>Para jugar ajedrez, colocas el tablero con la casilla blanca en la esquina derecha, aprendes cómo se mueve cada una de las 6 piezas e intentas dar jaque mate al rey rival.</strong> Las blancas empiezan, cada jugador hace 1 jugada por turno y la partida termina cuando un rey queda atacado sin escapatoria, o en tablas.</p>

Esta guía recorre el camino completo, en el orden en que se lo enseño a mis alumnos: el tablero, la posición inicial, cómo se mueve cada pieza, el jaque y el jaque mate, las 3 reglas especiales, cómo termina una partida, el valor de las piezas, los principios de la apertura y una primera partida corta, con el mate que más sorprende a los principiantes y la forma de evitarlo. Al final hay 2 problemas para que pongas a prueba lo aprendido.

## ¿Cómo es el tablero de ajedrez?

El tablero tiene 64 casillas, 32 claras y 32 oscuras, en 8 filas de 8. Por convención, las casillas claras se llaman blancas y las oscuras negras, sea cual sea el color real de tu tablero.

El error más común es colocar mal el tablero. **La casilla de la esquina derecha de cada jugador tiene que ser blanca.** Una frase ayuda a recordarlo: "blanca a la derecha". Si la esquina derecha es oscura, gira el tablero antes de poner las piezas.

### Columnas, filas y el nombre de las casillas

Las líneas verticales se llaman **columnas** y llevan letras de la a a la h, de izquierda a derecha desde el lado de las blancas. Las líneas horizontales se llaman **filas** y llevan números del 1 al 8, empezando por el lado de las blancas. Las casillas del mismo color unidas por las esquinas forman las **diagonales**.

Cada casilla tiene un nombre: la letra de la columna más el número de la fila. La esquina izquierda de las blancas es a1, la derecha es h1 y el centro está formado por d4, e4, d5 y e5. Conocer el nombre de las casillas es lo que te permite leer libros, seguir clases y anotar tus partidas. La notación tendrá su propia guía en este blog, pero por ahora basta con saber que "Cf3" significa "el caballo va a f3".

## ¿Cómo se colocan las piezas de ajedrez?

Cada jugador empieza con 16 piezas: 1 rey, 1 dama, 2 torres, 2 alfiles, 2 caballos y 8 peones. Siempre se colocan en el mismo orden, desde las esquinas hacia el centro.

1. Las **torres** van en las esquinas: a1 y h1 para las blancas, a8 y h8 para las negras.
2. Los **caballos** van al lado de las torres: b1 y g1, b8 y g8.
3. Los **alfiles** van al lado de los caballos: c1 y f1, c8 y f8.
4. La **dama** va en la casilla de su color: la dama blanca en d1, que es blanca, y la dama negra en d8, que es negra.
5. El **rey** ocupa la casilla que queda, junto a la dama: e1 y e8.
6. Los **8 peones** llenan la fila de adelante: la fila 2 para las blancas y la 7 para las negras.

```diagrama
fen: rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1
squares: h1, d1, d8
caption: La posición inicial. La casilla h1, en la esquina derecha de las blancas, es blanca. Cada dama empieza en la casilla de su color: la blanca en d1 y la negra en d8.
```

Fíjate en que las damas quedan frente a frente en la columna d y los reyes frente a frente en la columna e. Si tu rey quedó delante de la dama rival, algo está mal colocado.

## ¿Cómo se mueve cada pieza de ajedrez?

Todas las piezas, menos el caballo, se mueven en línea y no pueden saltar sobre otras piezas. Una pieza puede ir a una casilla vacía o a una casilla ocupada por una pieza rival, y en ese caso la captura. Nunca puede terminar en una casilla ocupada por una pieza de su mismo color. La guía [Cómo se mueve cada pieza](/es/blog/como-se-mueven-las-piezas) muestra cada una con más detalle. Aquí va lo esencial de cada una.

### Torre

La torre se mueve en línea recta por columnas y filas, todas las casillas que quiera: hacia adelante, hacia atrás y hacia los lados.

```diagrama
fen: 4k3/8/8/8/3R4/8/8/4K3 w - - 0 1
arrows: d4-d8, d4-d1, d4-a4, d4-h4
squares: d4
caption: La torre en d4 controla toda la columna d y toda la fila 4, 14 casillas en total.
```

### Alfil

El alfil se mueve en diagonal, todas las casillas que quiera. Por eso pasa la partida entera en casillas de un solo color: cada jugador tiene un alfil de casillas blancas y otro de casillas negras.

```diagrama
fen: 4k3/8/8/8/3B4/8/8/4K3 w - - 0 1
arrows: d4-a7, d4-h8, d4-a1, d4-g1
squares: d4
caption: El alfil en d4 recorre las 2 diagonales que pasan por esa casilla, todas de casillas negras.
```

### Dama

La dama combina la torre y el alfil: se mueve en línea recta y en diagonal, todas las casillas que quiera. Es la pieza más fuerte del juego, y por eso perderla temprano suele decidir la partida.

```diagrama
fen: 4k3/8/8/8/3Q4/8/8/4K3 w - - 0 1
arrows: d4-d8, d4-h8, d4-h4, d4-g1, d4-d1, d4-a1, d4-a4, d4-a7
squares: d4
caption: Desde el centro, la dama alcanza 27 casillas en 8 direcciones.
```

### Rey

El rey se mueve 1 casilla en cualquier dirección. Es la pieza más importante, pero nunca puede ir a una casilla atacada por una pieza rival. Por eso los 2 reyes nunca pueden quedar uno al lado del otro.

```diagrama
fen: 4k3/8/8/8/3K4/8/8/8 w - - 0 1
squares: c3, c4, c5, d3, d5, e3, e4, e5
caption: El rey en d4 puede ir a cualquiera de las 8 casillas que lo rodean.
```

### Caballo

El caballo se mueve en forma de L: 2 casillas en una dirección y 1 hacia el costado. Es la única pieza que salta sobre las demás. Un detalle ayuda mucho: el caballo siempre termina su jugada en una casilla de color distinto al de la casilla de salida.

```diagrama
fen: 4k3/8/8/8/3N4/8/8/4K3 w - - 0 1
arrows: d4-b3, d4-b5, d4-c6, d4-e6, d4-f5, d4-f3, d4-e2, d4-c2
squares: d4
caption: Desde el centro, el caballo alcanza 8 casillas. Salió de una casilla negra y todas las casillas de llegada son blancas.
```

El caballo es también la pieza que más horquillas hace, es decir, ataques a 2 piezas a la vez. La guía de la [horquilla en ajedrez](/es/blog/horquilla-ajedrez) muestra los casos que más vas a encontrar.

### Peón

El peón es la única pieza que nunca retrocede. Avanza 1 casilla hacia adelante, y en su primera jugada puede avanzar 2. Pero captura de otra manera: en diagonal, 1 casilla hacia adelante. Si hay una pieza justo delante de él, el peón queda bloqueado.

```diagrama
fen: 4k3/8/8/3p4/2P5/8/4P3/4K3 w - - 0 1
arrows: e2-e4, c4-d5
squares: d5
caption: El peón de e2 todavía no se movió y puede llegar hasta e4. El peón de c4 puede avanzar a c5 o capturar en diagonal el peón negro de d5.
```

### ¿Cómo funciona la captura?

Capturar es ir a la casilla de una pieza rival y sacarla del tablero. En el ajedrez la captura no es obligatoria, a diferencia de las damas. En la notación, la "x" marca la captura: "exd5" significa que el peón de la columna e capturó en d5.

El rey es la única pieza que nunca se captura. Antes de que eso pase, la partida ya terminó en jaque mate.

## ¿Qué es el jaque y cómo se sale de él?

Jaque es cuando el rey está atacado por una pieza rival. El jugador en jaque está obligado a resolverlo en esa misma jugada. Tampoco se permite ninguna jugada que deje al propio rey en jaque.

Solo hay 3 formas de salir del jaque:

1. **Mover el rey** a una casilla que no esté atacada.
2. **Capturar** la pieza que da el jaque.
3. **Interponer** una pieza entre el rey y la pieza que ataca. Esto no sirve contra el caballo, que salta, ni contra una pieza pegada al rey.

```diagrama
fen: 4k3/8/8/8/1b6/8/8/4RK2 b - - 0 1
arrows: e1-e8, b4-e1
squares: e8
caption: La torre en e1 da jaque al rey negro. Las negras pueden mover el rey, interponer con Ae7 o capturar la torre con Axe1, que es la mejor jugada.
```

En esta posición las negras tienen exactamente 6 jugadas legales, y todas resuelven el jaque: 4 jugadas de rey, la interposición y la captura. Cualquier otra jugada sería ilegal.

## ¿Qué es el jaque mate?

El jaque mate, o simplemente mate, es el jaque del que no hay salida: el rey no tiene casilla libre, nadie puede capturar al atacante y nadie puede interponerse. Quien da el mate gana la partida en ese momento.

```diagrama
fen: 7k/6Q1/6K1/8/8/8/8/8 b - - 0 1
arrows: g6-g7
squares: h8
caption: Jaque mate. La dama en g7 ataca al rey y a todas sus casillas de escape, y el rey blanco la protege, así que el rey negro no puede capturarla.
```

Este mate de rey y dama contra rey solo es uno de los primeros que todo jugador tiene que saber dar. Aparece muchísimo al final de las partidas, después de que un peón corona.

## ¿Cuáles son las reglas especiales del ajedrez?

Son 3 reglas que confunden a casi todos los que empiezan: el enroque, la captura al paso y la coronación. Todas aparecen en partidas reales, así que conviene conocer cada detalle. Tienen su propia guía: [Enroque, captura al paso y coronación](/es/blog/enroque-al-paso-coronacion).

### Enroque

El enroque es la única jugada en la que se mueven 2 piezas a la vez: el rey avanza 2 casillas hacia una torre, y esa torre salta al otro lado del rey. Sirve para proteger al rey y activar la torre.

```diagrama
fen: 4k3/8/8/8/8/8/PPPPPPPP/R3K2R w KQ - 0 1
arrows: e1-g1, h1-f1, e1-c1, a1-d1
squares: e1
caption: En el enroque corto (O-O) el rey va a g1 y la torre a f1. En el enroque largo (O-O-O) el rey va a c1 y la torre a d1.
```

Solo se puede enrocar cuando se cumple todo esto:

1. Ni el rey ni esa torre se movieron antes en la partida.
2. No hay ninguna pieza entre el rey y la torre.
3. El rey no está en jaque.
4. El rey no pasa por una casilla atacada ni termina en una casilla atacada.

La torre sí puede estar atacada, y en el enroque largo la casilla b1 también puede estarlo, porque el rey no pasa por ella. Lo que cuenta es el camino del rey.

### Captura al paso

Cuando un peón avanza 2 casillas en su primera jugada y queda al lado de un peón rival, ese peón rival puede capturarlo como si hubiera avanzado solo 1 casilla. Esta captura, llamada al paso o en passant, solo puede hacerse en la jugada inmediatamente siguiente. Si no la haces en ese momento, pierdes el derecho.

```diagrama
fen: 4k3/8/8/3pP3/8/8/8/4K3 w - d6 0 1
arrows: e5-d6
squares: d5
caption: Las negras acaban de jugar d7-d5. El peón blanco de e5 captura al paso: va a d6 y el peón de d5 sale del tablero. La jugada se escribe exd6 a.p.
```

### Coronación

Cuando un peón llega a la última fila, se cambia en ese mismo momento por una dama, una torre, un alfil o un caballo del mismo color, a elección del jugador. Casi siempre se elige la dama. Puedes tener 2 damas o más en el tablero al mismo tiempo.

```diagrama
fen: 4k3/1P6/8/8/8/8/8/4K3 w - - 0 1
arrows: b7-b8
squares: b8
caption: El peón de b7 avanza a b8 y corona dama. La nueva dama ya da jaque por la fila 8. La jugada se escribe b8=D+.
```

## ¿Cómo termina una partida de ajedrez?

Una partida puede terminar con la victoria de un bando o en tablas. Estas son las formas más comunes.

| Final | Qué ocurre | Resultado |
|---|---|---|
| Jaque mate | El rey está en jaque y no tiene salida | Gana quien da el mate |
| Abandono | Un jugador se rinde | Gana el rival |
| Tiempo | El reloj de un jugador llega a cero | Por regla general gana el rival, pero son tablas si no tiene material para dar mate |
| Ahogado | Al jugador que mueve no le dan jaque y no tiene jugadas legales | Tablas |
| Acuerdo | Los 2 jugadores acuerdan las tablas | Tablas |
| Repetición | La misma posición aparece 3 veces | Tablas, si un jugador las reclama |
| Regla de las 50 jugadas | 50 jugadas de cada bando sin capturas ni jugadas de peón | Tablas, si un jugador las reclama |
| Material insuficiente | Ningún bando puede dar mate, como rey contra rey | Tablas |

El ahogado es el que más sorprende a los principiantes, porque ocurre justo cuando un bando va ganando con holgura. También tendrá su propia guía en este blog.

```diagrama
fen: k7/P7/1K6/8/8/8/8/8 b - - 0 1
squares: a8
caption: Rey ahogado. Juegan las negras y el rey en a8 no está en jaque, pero el peón controla b8, el rey blanco controla b7 y protege al peón de a7. Sin jugadas legales, son tablas.
```

## ¿Cuánto vale cada pieza de ajedrez?

Estos valores no forman parte del reglamento. Son una referencia que los jugadores usan para decidir si un cambio conviene, y ayudan mucho al principio: antes de capturar o entregar una pieza, suma los puntos de los 2 lados.

| Pieza | Valor aproximado | Observación |
|---|---|---|
| Peón | 1 | Se vuelve más fuerte cuanto más cerca está de coronar |
| Caballo | 3 | Mejor en posiciones cerradas, con muchas piezas |
| Alfil | 3 | Mejor en posiciones abiertas; la pareja de alfiles es una ventaja |
| Torre | 5 | Gana fuerza en las columnas abiertas y en los finales |
| Dama | 9 | La pieza más fuerte, vale casi 2 torres |
| Rey | sin valor | Perder el rey es perder la partida |

Con esta tabla es fácil ver que cambiar un caballo por una torre gana 2 puntos, y que dar una torre por un alfil pierde 2. Los valores cambian según la posición, pero seguir la tabla al principio evita muchos errores.

## ¿Cómo empezar bien una partida?

La apertura es la fase de las primeras jugadas, y cada apertura tendrá sus propias guías en el blog. Para empezar, alcanza con 5 principios:

1. **Ocupa el centro** con los peones del rey y de la dama, como e4 y d4.
2. **Desarrolla caballos y alfiles** antes de mover la dama y las torres.
3. **Enroca pronto** para sacar al rey del centro.
4. **No muevas la misma pieza 2 veces** en la apertura sin un motivo.
5. **No saques la dama demasiado pronto**, porque las piezas menores del rival la van a perseguir.

```diagrama
fen: r1bqk1nr/pppp1ppp/2n5/2b1p3/2B1P3/5N2/PPPP1PPP/RNBQK2R w KQkq - 4 4
arrows: c4-f7, c5-f2
squares: e4, e5
caption: Después de 1. e4 e5 2. Cf3 Cc6 3. Ac4 Ac5, los 2 bandos ocupan el centro, desarrollaron un caballo y un alfil y están listos para enrocar.
```

Esta posición es la Apertura Italiana, una de las mejores para principiantes porque sigue todos los principios anteriores. Mira los alfiles apuntando a f7 y f2: al comienzo de la partida esas casillas solo las defiende el rey, y son el blanco del mate que viene a continuación.

## ¿Cómo sería una primera partida completa?

La partida más corta que todo profesor muestra es el **mate del pastor**. Tiene solo 4 jugadas y enseña de una vez el desarrollo, el ataque a una casilla débil y el jaque mate. Te lo van a intentar muchas veces, así que mejor conocerlo.

**1. e4 e5.** Los 2 bandos ocupan el centro con el peón del rey.

**2. Ac4 Cc6.** El alfil blanco apunta a f7. Las negras desarrollan el caballo, una buena jugada.

**3. Dh5.** La dama sale temprano y ataca f7 por segunda vez, junto con el alfil. También ataca el peón de e5, que está defendido por el caballo.

```diagrama
fen: r1bqkbnr/pppp1ppp/2n5/4p2Q/2B1P3/8/PPPP1PPP/RNB1K1NR b KQkq - 3 3
arrows: h5-f7, c4-f7
squares: f7
caption: Después de 3. Dh5, la dama y el alfil atacan f7, que solo defiende el rey negro. Las blancas amenazan Dxf7 mate.
```

**3... Cf6??** Es el error clásico. El caballo ataca a la dama, pero no defiende f7.

**4. Dxf7#.** La dama captura en f7, protegida por el alfil. El rey no puede capturarla y no tiene adónde ir.

```diagrama
fen: r1bqkb1r/pppp1Qpp/2n2n2/4p3/2B1P3/8/PPPP1PPP/RNB1K1NR b KQkq - 0 4
arrows: c4-f7
squares: f7, e8
caption: Mate del pastor. La dama en f7 da jaque, el alfil de c4 la protege y las casillas d7, e7 y f8 están ocupadas o atacadas.
```

### ¿Cómo defenderse del mate del pastor?

Después de 3. Dh5, las negras tienen 2 defensas sencillas:

- **3... g6**, atacando a la dama. Ella tiene que moverse, y si va a f3 para renovar la amenaza sobre f7, las negras responden 4... Cf6, que tapa la columna f.
- **3... De7**, que defiende f7 y el peón de e5 al mismo tiempo.

La lección vale para toda la partida: antes de cada jugada, mira qué amenaza la última jugada del rival. Quien recibe el mate del pastor casi siempre estaba mirando solo su propio plan. Y fíjate en que sacar la dama tan pronto, contra una defensa correcta, deja a las blancas atrasadas en el desarrollo.

## Problema 1: juegan las blancas y dan mate

Usa lo que viste hasta aquí. Las blancas tienen una jugada que termina la partida.

```diagrama
fen: 6k1/5ppp/8/8/8/8/q4PPP/3R2K1 w - - 0 1
squares: d1
caption: Juegan las blancas y dan mate en 1.
```

**Solución:** 1. Td8#. La torre entra en la última fila y da jaque al rey en g8. El rey no puede escapar, porque sus propios peones en f7, g7 y h7 le tapan las casillas de adelante, y ninguna pieza negra puede capturar la torre ni interponerse en e8 o f8.

```diagrama
fen: 3R2k1/5ppp/8/8/8/8/q4PPP/6K1 b - - 1 1
arrows: d8-g8
squares: g8
caption: El mate del pasillo. El rey encerrado detrás de sus propios peones es uno de los mates más comunes en partidas de principiantes.
```

Por eso muchos jugadores le abren una "ventana" al rey, avanzando uno de los peones del enroque cuando tienen una jugada libre.

## Problema 2: ¿mate o ahogado?

Las blancas tienen rey y dama contra rey solo. Hay una jugada que da mate de inmediato y otra, muy parecida, que regala las tablas. Encuentra el mate y la jugada que tienes que evitar.

```diagrama
fen: 7k/8/5K2/8/8/8/8/6Q1 w - - 0 1
squares: g1
caption: Juegan las blancas y dan mate en 1. Cuidado con el ahogado.
```

**Solución:** 1. Dg7#. La dama da jaque pegada al rey negro, protegida por el rey blanco en f6, y controla g8 y h7. La jugada que hay que evitar es 1. Dg6, que parece todavía más fuerte: le quita al rey sus 3 casillas, pero no da jaque. Las negras se quedan sin jugadas legales y la partida termina en tablas por ahogado.

Cada vez que a tu rival le quede solo el rey, hazte esta pregunta antes de mover: después de mi jugada, ¿tiene alguna jugada legal?

## ¿Cómo seguir aprendiendo ajedrez?

Saber las reglas es el primer paso. Lo que de verdad te hace mejorar es jugar y revisar tus propias partidas. En mis años enseñando ajedrez, los alumnos que más avanzan siguen una rutina sencilla:

1. **Juega partidas más lentas** al principio, para tener tiempo de mirar todo el tablero antes de cada jugada.
2. **Resuelve algunos problemas cada día.** Tácticas como la [horquilla](/es/blog/horquilla-ajedrez) son patrones, y solo empiezas a verlas después de muchos ejemplos.
3. **Revisa cada derrota** y busca la jugada en la que cambió la partida. Casi siempre es una pieza que quedó sin defensa o una amenaza que no viste.
4. **Aprende los mates básicos**: rey y dama, rey y torre, y el mate del pasillo.

Si quieres practicar en un solo lugar, la app del Clube de Xadrez AJAX, en [app.ajaxclube.com.br](https://app.ajaxclube.com.br), tiene partidas contra la IA en el nivel que elijas, el problema del día, un camino de entrenamiento guiado y el análisis de tus partidas, que muestra dónde te equivocaste y por qué. Empieza con calma, juega con atención y vuelve a esta guía cada vez que una regla te genere dudas.
