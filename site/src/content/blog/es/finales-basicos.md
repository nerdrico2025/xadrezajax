---
title: "Finales básicos: los 5 que todo jugador necesita saber"
description: "Los 5 finales de ajedrez que todo jugador necesita saber: mate de dama, mate de torre, oposición, regla del cuadrado y posición de Lucena, con el plan de cada uno."
lang: es
key: finais
slug: finales-basicos
category: taticas-e-treino
date: 2027-01-10
pillar: false
fromClub: false
coverFen: "3K4/3P2k1/8/8/8/8/2r5/5R2 w - - 0 1"
coverSquares: ["d7", "d8"]
tags: ["finales de ajedrez", "finales básicos", "oposición", "regla del cuadrado", "posición de Lucena"]
faq:
  - q: "¿Qué finales de ajedrez estudiar primero?"
    a: "Los mates de rey y dama y de rey y torre contra el rey solo, la oposición en los finales de rey y peón, la regla del cuadrado y la posición de Lucena en los finales de torre."
  - q: "¿Qué es la oposición en ajedrez?"
    a: "Es cuando los 2 reyes están en la misma columna o fila con 1 casilla entre ellos. El que tiene que mover debe ceder el paso, y eso decide muchos finales de rey y peón."
  - q: "¿Cómo funciona la regla del cuadrado?"
    a: "Imagina un cuadrado desde la casilla del peón hasta la fila de coronación. Si el rey rival está dentro del cuadrado, o puede entrar en su jugada, alcanza al peón. Si no puede, el peón corona."
  - q: "¿Rey y peón contra rey es siempre victoria?"
    a: "No. Depende de dónde están los reyes y de a quién le toca mover. Con el rey del bando fuerte delante del peón y la oposición, suele ser victoria. Con el rey defensor delante del peón, suele ser tablas."
---

<p class="resposta"><strong>Los 5 finales básicos que todo jugador de ajedrez necesita saber son el mate de rey y dama contra rey, el mate de rey y torre contra rey, la oposición en el final de rey y peón, la regla del cuadrado y la posición de Lucena.</strong> Aparecen al final de muchas partidas y deciden si una ventaja se convierte en victoria. Cada uno tiene un plan corto que se aprende en pocos días.</p>

En clase enseño estos finales en este orden, porque cada uno usa una idea del anterior. Abajo está el plan de cada final en pasos, con un diagrama, y al final un problema de rey y peón para poner a prueba la oposición.

## ¿Cómo dar mate con rey y dama?

La dama sola no da mate: empuja al rey rival hacia el borde, y tu rey ayuda en el golpe final. El plan tiene 4 pasos.

1. **Encierra al rey en una caja.** Una forma sencilla es dejar la dama a un salto de caballo del rey rival.
2. **Achica la caja.** Cada vez que el rey se mueve, la dama lo sigue y mantiene esa distancia, hasta que el rey llega al borde.
3. **Acerca tu rey.** Con el rey rival atrapado en el borde, la dama espera y tu rey se acerca.
4. **Da el mate.** La dama da jaque protegida por tu rey, o da jaque en el borde mientras tu rey controla las casillas de la fila siguiente.

```diagrama
fen: 8/k7/2Q5/8/8/8/8/6K1 w - - 0 1
squares: a7, b8
caption: La dama en c6 está a un salto de caballo del rey negro, que queda atrapado entre a7 y b8. Ahora el rey blanco sale de g1 para ayudar.
```

El peligro aquí es el ahogado. Cuando el rey rival llega al rincón, el salto de caballo deja de servir: con el rey negro en a8, una dama en b6 o en c7 le quita todas sus casillas sin dar jaque. Es ahogado, y la partida termina en tablas. Antes de cada jugada, comprueba que el rey rival tiene al menos 1 casilla libre o está en jaque. El artículo sobre [jaque mate y ahogado](/es/blog/jaque-mate-y-ahogado) muestra más ejemplos de la diferencia.

## ¿Cómo dar mate con rey y torre?

Con la torre se usa el método de la caja. La torre controla una columna y una fila, y el rey rival no puede cruzar ninguna de las 2. Queda encerrado en un rectángulo, y tu trabajo es achicarlo.

1. **Arma la caja.** Coloca la torre de modo que el rey rival quede encerrado en un rincón del tablero.
2. **Acerca tu rey.** La torre sola no achica la caja, porque el rey rival puede atacarla. Tu rey viene a protegerla.
3. **Achica la caja 1 columna o 1 fila cada vez.** Siempre que la torre pueda avanzar sin quedar sin defensa, avanza.
4. **Da el mate en el borde.** Con el rey rival en el borde y los 2 reyes frente a frente, la torre da jaque en la fila del borde.

```diagrama
fen: 8/8/8/4k3/2R5/8/8/4K3 w - - 0 1
squares: c4
caption: La torre en c4 controla la columna c y la 4ª fila. El rey negro queda encerrado en el rectángulo de d5 a h8, y las blancas lo achicarán con ayuda del rey.
```

Si el rey rival se acerca a tu torre, aléjala hacia el otro lado del tablero sin dejar la columna o la fila que controla. Así la caja no crece.

```diagrama
fen: R3k3/8/4K3/8/8/8/8/8 b - - 0 1
arrows: a8-e8
squares: e8
caption: El mate final. Los reyes están frente a frente, el rey blanco controla d7, e7 y f7, y la torre da jaque en toda la 8ª fila.
```

## ¿Qué es la oposición en el final de rey y peón?

La oposición es cuando los 2 reyes están en la misma columna o fila con 1 casilla entre ellos. Ninguno puede avanzar, porque los reyes nunca pueden quedar uno al lado del otro. El que tiene que mover debe apartarse, y el otro rey pasa.

```diagrama
fen: 8/3k4/8/3K4/3P4/8/8/8 b - - 0 1
squares: d5, d7
caption: Los reyes están en oposición en la columna d. Si juegan las negras, el rey negro tiene que ceder el paso y ganan las blancas. Si juegan las blancas, son tablas.
```

Si juegan las negras, el rey negro se aparta: si 1... Rc7, entonces 2. Re6, y si 1... Re7, entonces 2. Rc6. En los 2 casos el rey blanco pasa y escolta al peón hasta la coronación.

Si juegan las blancas, son tablas si las negras aciertan cada jugada: 1. Re5 Re7 2. d5 Rd7 3. d6 Rd8 4. Re6 Re8 5. d7+ Rd8 6. Rd6, y el rey negro queda ahogado. Cualquier otra jugada de las negras en esa línea perdería.

Dos reglas ayudan a juzgar estos finales:

1. **Rey en la 6ª fila, delante del peón.** Si el rey blanco llega a la 6ª fila delante de su peón, con el rey negro enfrente, ganan las blancas juegue quien juegue. Vale para todos los peones menos los de las columnas a y h.
2. **Peón de torre.** Con el peón en la columna a o h, si el rey defensor llega al rincón, el final suele ser tablas, incluso con la oposición.

## ¿Cómo funciona la regla del cuadrado?

La regla del cuadrado responde a una pregunta rápida: ¿el rey rival alcanza al peón antes de que corone? Imagina un cuadrado con un lado que va desde el peón hasta su casilla de coronación. Si el rey rival está dentro del cuadrado, o puede entrar en su jugada, alcanza al peón.

```diagrama
fen: 8/8/8/7k/2P5/8/8/7K w - - 0 1
squares: c4, g4, g8, c8
caption: El cuadrado del peón de c4 va de c4 a g8. Si juegan las negras, Rg4, Rg5 o Rg6 entra en el cuadrado y alcanza al peón. Si juegan las blancas, 1. c5 achica el cuadrado y el rey negro ya no llega.
```

Si el peón todavía está en su casilla inicial, cuenta el cuadrado desde la 3ª fila, porque su primera jugada puede ser de 2 casillas. La regla vale cuando el rey del bando del peón no interviene. Con los 2 reyes cerca, hay que calcular.

## ¿Qué es la posición de Lucena?

Es el final de torre y peón contra torre más importante de la teoría. El peón está en la 7ª fila, su rey está en la casilla de coronación y el rey defensor está cortado por la torre, a por lo menos 1 columna de distancia. La dificultad es sacar al rey de delante del peón sin recibir jaques sin fin de la torre rival. La solución es **construir el puente**.

```diagrama
fen: 3K4/3P2k1/8/8/8/8/2r5/5R2 w - - 0 1
arrows: f1-f4
squares: d7, d8
caption: Posición de Lucena. El rey negro está cortado en la columna g. Las blancas juegan 1. Tf4, y la torre servirá de puente para proteger al rey de los jaques.
```

1. **Lleva la torre a la 4ª fila:** 1. Tf4. Supongamos que las negras esperan con 1... Tc1.
2. **Saca el rey hacia el lado del rey rival:** 2. Re7. La torre negra empieza los jaques: 2... Te1+.
3. **Acerca el rey a tu torre con cada jaque:** 3. Rd6 Td1+ 4. Re6 Te1+ 5. Rd5 Td1+.
4. **Cierra el puente:** 6. Td4. La torre tapa el último jaque, y el peón corona en la jugada siguiente.

Si el rey sale enseguida, sin el puente, la torre negra da jaques por detrás y el rey blanco no encuentra refugio. La torre en la 4ª fila es justamente ese refugio.

## Problema: juegan las blancas y ganan

Ahora te toca. Solo 1 jugada gana esta posición.

```diagrama
fen: 8/8/8/4k3/8/3K4/4P3/8 w - - 0 1
squares: d3, e5
caption: Juegan las blancas y ganan. El peón todavía está en e2.
```

**Solución:** 1. Re3. El rey blanco se coloca delante de su peón y toma la oposición. Si 1... Rd5, entonces 2. Rf4, y si 1... Rf5, entonces 2. Rd4: el rey blanco rodea al rey negro y avanza. Si el rey negro retrocede, 2. Re4 mantiene la oposición. Además, el peón en e2 guarda una jugada de reserva, que sirve para recuperar la oposición más adelante.

La jugada natural 1. e4 solo empata. El peón avanza demasiado pronto, el rey negro se queda delante de él y las blancas pierden la jugada de reserva.

## ¿Cómo entrenar los finales?

Juega cada final de los diagramas hasta el final, primero con el plan al lado y luego sin él, hasta ganar sin pensar. Repite la posición con el rey rival en otras casillas, porque en las partidas nunca está donde lo pone el libro. Los finales entran en el plan de [cómo estudiar ajedrez solo](/es/blog/como-estudiar-ajedrez-solo) desde la primera semana, y la coronación del peón está explicada en [enroque, captura al paso y coronación](/es/blog/enroque-al-paso-coronacion).

Para ver dónde se te escapan los finales, el análisis de partidas de la [app del Clube de Xadrez AJAX](https://app.ajaxclube.com.br) explica el error con palabras (en portugués), y el artículo sobre [cómo analizar partidas](/es/blog/como-analizar-partidas) muestra cómo convertir ese error en entrenamiento. Cuando quieras volver al cálculo con más piezas en el tablero, la guía de [táctica de ajedrez](/es/blog/tacticas-de-ajedrez) reúne los patrones que más partidas deciden.
