---
title: "Cómo analizar tus partidas y convertir los errores en entrenamiento"
description: "Cómo analizar partidas de ajedrez: primero sin motor, con 3 preguntas en cada momento crítico, luego con el motor, y cómo convertir cada error en entrenamiento."
lang: es
key: analisar
slug: como-analizar-partidas
category: taticas-e-treino
date: 2027-01-11
pillar: false
fromClub: true
coverFen: "r2qk2r/ppp2ppp/2npbn2/3P4/2B1P3/5N2/PP1N1PPP/R2Q1RK1 b kq - 0 10"
coverSquares: ["d5", "c6", "e6"]
tags: ["cómo analizar partidas de ajedrez", "análisis de partidas", "entrenamiento de ajedrez", "errores en ajedrez", "táctica"]
faq:
  - q: "¿Cómo se analiza una partida de ajedrez?"
    a: "Empieza sin motor: anota lo que pensaste, encuentra la jugada en la que cambió la partida y hazte 3 preguntas en cada momento crítico. Después compara con el motor y convierte cada error en un ejercicio."
  - q: "¿Debo usar un motor para analizar mis partidas?"
    a: "Sí, pero después de analizar solo. Si abres el motor primero, ves la respuesta sin entender qué se te pasó, y el mismo error vuelve en la siguiente partida."
  - q: "¿Cuánto tiempo lleva analizar una partida?"
    a: "Para una partida lenta bastan de 15 a 30 minutos. Dedica el tiempo a los 2 o 3 momentos en que cambió la partida, no a cada jugada."
  - q: "¿Qué hago con los errores que encuentro?"
    a: "Guarda la posición de cada error con la idea correcta en 1 frase e intenta resolverla otra vez unos días después. Los errores que se repiten muestran el tema que necesitas entrenar."
---

<p class="resposta"><strong>Para analizar una partida de ajedrez, empieza sin motor: anota lo que pensabas durante el juego, encuentra la jugada en la que cambió la partida y hazte 3 preguntas en cada momento crítico.</strong> Solo después compara con el motor y convierte cada error en un ejercicio de entrenamiento. Eso es lo que evita que la misma derrota se repita.</p>

Con mis alumnos, el error que más veo al analizar es abrir el motor justo después de la partida. La barra de evaluación muestra dónde se perdió la partida, pero no por qué no viste la jugada. Abajo está el método que enseño, en 5 pasos, aplicado a una partida corta que armé con 2 errores muy comunes.

## ¿Por qué analizar primero sin motor?

El motor responde a la pregunta "cuál era la mejor jugada". La pregunta que te hace mejorar es otra: "qué estaba pensando cuando elegí mi jugada". Si no respondes esa antes, la respuesta del motor queda como un dato, y en la siguiente partida el mismo patrón se te vuelve a escapar.

Analizar solo también entrena el cálculo. Cada variante que pruebas en el tablero sin ayuda es un ejercicio de visualización en una posición que conoces bien, porque la jugaste tú.

## ¿Cuáles son los pasos del análisis?

1. **Anota lo que pensaste, justo después de la partida.** En 5 minutos, escribe los planes que tenías, las jugadas que consideraste y dónde dudaste. Unas horas después, la memoria ya lo mezcla todo.
2. **Encuentra el momento clave.** Busca la jugada en la que la partida cambió de dueño: una pieza perdida, un ataque que empezó, un final que se torció. Casi siempre son 1 o 2 momentos.
3. **Hazte las 3 preguntas en cada momento crítico.** Están explicadas justo abajo.
4. **Compara con el motor.** Contrasta lo que muestra el motor con tus notas. Donde no coinciden está lo que todavía no ves.
5. **Convierte el error en entrenamiento.** Guarda la posición, escribe la idea correcta en 1 frase y decide cómo vas a entrenar ese tema.

Para el paso 1 necesitas tener las jugadas anotadas. El artículo sobre [notación de ajedrez](/es/blog/notacion-de-ajedrez) explica cómo hacerlo sin perder tiempo en el reloj.

## ¿Qué preguntas hacerte en cada momento crítico?

Son las mismas 3 preguntas que pido a mis alumnos durante la partida. En el análisis, muestran cuál olvidaste.

- **¿Cuál era la amenaza del rival?** Antes de pensar en tu jugada, mira qué cambió su última jugada: qué ataca ahora, qué casillas ganó, qué pieza quedó sin defensa.
- **¿Cuáles eran mis jaques, capturas y amenazas?** Míralos todos, incluso los que parecen malos. La mayoría de las tácticas perdidas está en una jugada forzada que se descartó sin calcular.
- **¿Cuál era mi plan?** Si no sabías qué querías hacer, anótalo también. Las jugadas sin plan suelen abrirle espacio a la táctica del rival.

## Una partida para analizar

La partida de abajo es una [Apertura Italiana](/es/blog/apertura-italiana) armada para mostrar el método. Las blancas son el jugador que hace el análisis.

1. e4 e5 2. Cf3 Cc6 3. Ac4 Ac5 4. c3 Cf6 5. d4 exd4 6. cxd4 Ab4+ 7. Ad2 Axd2+ 8. Cbxd2 d6 9. O-O Ae6

Hasta aquí, los 2 bandos desarrollaron sus piezas de forma natural. La última jugada de las negras ofrece el cambio de alfiles, pero deja una táctica en el tablero.

**Problema: juegan las blancas y ganan material.**

```diagrama
fen: r2qk2r/ppp2ppp/2npbn2/8/2BPP3/5N2/PP1N1PPP/R2Q1RK1 w kq - 2 10
squares: c6, e6
caption: Posición después de 9... Ae6. El caballo de c6 y el alfil de e6 están uno al lado del otro, con la casilla d5 justo delante de los 2.
```

En la partida, las blancas jugaron 10. Axe6 fxe6 y siguieron con 11. Db3 Dd7 12. Tac1 O-O. El cambio parece natural, pero fue la primera oportunidad perdida.

**Solución:** 10. d5. El peón ataca el caballo de c6 y el alfil de e6 a la vez, y está protegido por el peón de e4 y el alfil de c4. Las negras solo pueden salvar una de las 2 piezas. Si 10... Axd5, entonces 11. exd5, y el caballo de c6 sigue atacado. Con cualquier defensa, las blancas ganan una pieza por un peón.

```diagrama
fen: r2qk2r/ppp2ppp/2npbn2/3P4/2B1P3/5N2/PP1N1PPP/R2Q1RK1 b kq - 0 10
arrows: d5-c6, d5-e6, c4-d5
squares: d5
caption: Después de 10. d5, el peón ataca 2 piezas y está protegido por el alfil de c4 y el peón de e4.
```

Es una horquilla de peón, el mismo patrón del artículo sobre la [horquilla en ajedrez](/es/blog/horquilla-ajedrez). En el análisis, la pregunta que habría encontrado la jugada es la segunda: ¿cuáles eran mis jaques, capturas y amenazas? El avance d5 amenaza 2 piezas, y quien solo pensaba en cambiar alfiles ni lo miró.

## ¿Dónde cambió la partida?

Después del cambio, la posición quedó igualada. El momento clave llegó en la jugada 13.

```diagrama
fen: r4rk1/pppq2pp/2nppn2/8/3PP3/1Q3N2/PP1N1PPP/2R2RK1 w - - 4 13
squares: b3, c4, a5
caption: Juegan las blancas. La casilla c4 parece buena para la torre, pero un caballo negro en a5 atacaría b3 y c4 a la vez.
```

Las blancas jugaron 13. Tc4, con la idea de doblar torres en la columna c. La respuesta fue 13... Ca5.

```diagrama
fen: r4rk1/pppq2pp/3ppn2/n7/2RPP3/1Q3N2/PP1N1PPP/5RK1 w - - 6 14
arrows: a5-b3, a5-c4
squares: a5
caption: Después de 13... Ca5, el caballo ataca la dama en b3 y la torre en c4. La dama tiene que moverse, y las negras ganan la calidad.
```

Aquí faltó la primera pregunta, hecha de otra forma: ¿qué puede atacar el rival después de mi jugada? No había amenaza inmediata, pero 13. Tc4 puso 2 piezas valiosas al alcance de la misma casilla de caballo. En tus notas, escríbelo en 1 frase: "antes de mover una pieza, compruebo si su nueva casilla puede ser atacada junto con otra pieza mía".

## ¿Qué hacer cuando abres el motor?

Con las notas listas, abre el motor y recorre los momentos que marcaste. En esta partida confirmaría los 2 puntos: 10. d5 ganaba una pieza por un peón, y 13. Tc4 perdía la calidad. Si tus notas ya lo decían, bien. Si no, encontraste justo lo que necesitas entrenar.

Tres cuidados en esta etapa:

1. **No te preocupes por diferencias pequeñas.** Una evaluación que pasa de 0,3 a 0,5 no es un error que merezca entrenamiento. Busca las caídas grandes, las que cambian el resultado.
2. **Juega la idea del motor en el tablero.** Si sugiere una jugada que no entiendes, sigue la línea unas jugadas hasta que aparezca la idea.
3. **Deja pasar lo que no tiene sentido.** No toda jugada de motor es una lección útil para tu nivel. Quédate con los errores que puedes explicar en 1 frase.

## ¿Cómo convertir cada error en entrenamiento?

Todo error cae en un tipo, y cada tipo tiene su entrenamiento. Esta es la tabla que uso para ordenar la lista de errores.

| Tipo de error | Cómo reconocerlo | Cómo entrenarlo |
|---|---|---|
| Táctica perdida | Había una jugada que ganaba material y no la viste, como 10. d5 | Problemas del mismo patrón varios días seguidos |
| Amenaza no vista | El rival ganó material con una jugada que no esperabas, como 13... Ca5 | Antes de cada jugada, preguntar qué puede atacar el rival después |
| Pieza sin defensa | Te capturaron una pieza gratis | Contar tus piezas sueltas antes de cada jugada |
| Plan equivocado | Moviste piezas sin objetivo y la posición empeoró poco a poco | Estudiar partidas de maestros con la misma apertura y estructura de peones |
| Final mal jugado | Llegaste al final con ventaja y no ganaste | Entrenar los [finales básicos](/es/blog/finales-basicos) hasta jugarlos sin pensar |
| Error de reloj | Fallaste con poco tiempo después de gastar mucho en la apertura | Partidas con incremento y decisiones más rápidas en las jugadas simples |

Guarda cada error con la posición, la jugada que hiciste, la correcta y la idea en 1 frase. Después de 1 semana, intenta resolver la posición otra vez como un problema. Si aciertas, el error sale de la lista. Si fallas, se queda otra semana.

Después de 10 o 15 partidas analizadas, la lista muestra un patrón. Si la mitad de los errores son amenazas no vistas, el entrenamiento de la semana no es de aperturas: es el hábito de las 3 preguntas, más problemas de [táctica de ajedrez](/es/blog/tacticas-de-ajedrez) con los patrones que aparecieron. Muchos de esos patrones están también entre los [errores más comunes de principiantes](/es/blog/errores-de-principiantes).

## ¿Cómo hacer del análisis una rutina?

Analiza tus partidas lentas, aquellas en las que tuviste tiempo para pensar. Las partidas de 1 o 3 minutos muestran más tus reflejos que tus ideas, y analizarlas todas lleva un tiempo que rinde poco. Una buena regla es analizar 1 partida lenta por cada 2 o 3 que juegues.

Si quieres un lugar para guardarlo todo, la [app del Clube de Xadrez AJAX](https://app.ajaxclube.com.br) se encarga de parte de los pasos 4 y 5: su análisis de partidas explica cada error con palabras (en portugués), y cada error va a la lista "Meus erros" (mis errores), que se convierte en el material de repaso de la semana. Los pasos 1 a 3 siguen siendo tuyos, y son los que marcan la diferencia. Para encajar el análisis en un plan de estudio completo, mira [cómo estudiar ajedrez solo](/es/blog/como-estudiar-ajedrez-solo).
