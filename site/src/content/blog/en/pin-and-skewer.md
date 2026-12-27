---
title: "Pin and skewer: the straight-line tactics in chess"
description: "What a pin in chess is, absolute vs relative pins, how to exploit a pin and get out of one, how the skewer works, and 2 challenges to practice."
lang: en
key: cravada
slug: pin-and-skewer
category: taticas-e-treino
date: 2026-12-29
pillar: false
fromClub: false
coverFen: "rnbqkb1r/ppp2ppp/4pn2/3p2B1/2PP4/2N5/PP2PPPP/R2QKBNR b KQkq - 3 4"
coverSquares: ["g5", "f6", "d8"]
tags: ["chess tactics", "pin", "skewer", "training", "beginners"]
faq:
  - q: "What is a pin in chess?"
    a: "A pin is when a bishop, rook or queen attacks an enemy piece that cannot move away, because behind it, on the same line, stands a more valuable piece or the king."
  - q: "What is the difference between a pin and a skewer?"
    a: "In a pin, the front piece is worth less and shields a more valuable piece behind it. In a skewer, the front piece is worth more, has to move out of the attack, and you capture the piece behind it."
  - q: "What is the difference between an absolute pin and a relative pin?"
    a: "In an absolute pin, the piece behind is the king, so the pinned piece cannot move at all, because the move would be illegal. In a relative pin, the piece behind is something else, so the pinned piece may move, but you lose the piece behind it."
  - q: "How do you get out of a pin?"
    a: "There are 4 ways: put a piece between the pinned piece and the one behind it, move the piece behind off the line, attack the pinning piece, or defend the pinned piece as many times as it is attacked."
---

<p class="resposta"><strong>A pin is when you attack a piece that cannot move away, because a more valuable piece stands behind it.</strong> A skewer is the reverse: the more valuable piece is in front, and when it steps out of the attack you capture the piece behind it. Both tactics happen along a straight line, and only bishops, rooks and queens can make them.</p>

Beginners often mix the 2 up, because the picture on the board looks the same: 3 pieces on one line. Here you will see absolute and relative pins, how to exploit a pin, how to break one, how the skewer works, a table comparing the 2 tactics and 2 challenges to practice. Both are part of the [chess tactics guide](/en/blog/chess-tactics), which covers the 10 patterns that decide the most games.

## Which pieces can pin and skewer?

Only the pieces that move along lines for several squares: the bishop on diagonals, the rook on files and ranks, and the queen in both directions. Knights, pawns and kings only attack nearby squares, so they have no line to pin anything along.

That gives you a practical tip. Whenever 2 of your pieces share a diagonal, file or rank, check whether an enemy bishop, rook or queen can get onto that line.

## What is an absolute pin?

In an absolute pin, the piece behind is the king. The pinned piece cannot leave the line, because that would put its own king in check, and that move is illegal.

```diagrama
fen: 4k3/ppp2ppp/8/8/4b3/8/PPP2PPP/4R1K1 w - - 0 1
arrows: e1-e8
squares: e4, e8
caption: The rook on e1 pins the bishop on e4 to the king on e8. The bishop cannot leave the file, so it has no legal move.
```

One consequence many players forget: a piece under an absolute pin does not defend anything either. It cannot capture, so the squares it seems to guard are really unguarded.

## What is a relative pin?

In a relative pin, the piece behind is valuable but is not the king. The pinned piece is allowed to move, but then you take the piece behind it.

```diagrama
fen: rnbqkb1r/ppp2ppp/4pn2/3p2B1/2PP4/2N5/PP2PPPP/R2QKBNR b KQkq - 3 4
arrows: g5-d8
squares: f6, d8
caption: In the Queen's Gambit Declined, after 1.d4 d5 2.c4 e6 3.Nc3 Nf6 4.Bg5, the bishop pins the f6 knight to the queen on d8.
```

If the knight leaves f6, White plays Bxd8 and wins the queen. This is one of the most common pins in all of chess, which is why Black usually answers 4...Be7, putting the bishop on the line.

## How do you exploit a pin?

A pinned piece is a stuck piece. It cannot run away, and often it cannot defend. These are the 3 most common ways to take advantage:

1. **Attack the pinned piece again.** If you have more attackers than your opponent has defenders, the piece falls. That is what happens in the Fried Liver Attack in the [Italian Game](/en/blog/italian-game), where the pinned knight on d5 ends up attacked 3 times.
2. **Attack it with a pawn.** A pawn is worth less than any piece, and the pinned piece cannot escape it.
3. **Do not rush.** The pinned piece is not going anywhere. Sometimes the best move is to bring one more piece into the attack before you capture.

Go back to the first diagram. White plays 1.f3, and the pawn attacks the pinned bishop. If Black defends with 1...f5, then 2.fxe4 fxe4 3.Rxe4+ leaves White a bishop up.

## How do you get out of a pin?

The pinned side has 4 ways out. The best time to use any of them is before your opponent attacks the pinned piece again.

1. **Put a piece in between.** That is 4...Be7 in the Queen's Gambit Declined.
2. **Move the piece behind off the line.** Moving the king or queen ends the pin.
3. **Attack the pinning piece.** In the same Queen's Gambit Declined, 4...h6 asks the g5 bishop what it intends to do.
4. **Defend the pinned piece.** If it has as many defenders as attackers, your opponent gains nothing by capturing.

## Challenge 1: Black to move and win material

The game went 1.d4 d5 2.c4 e6 3.Nc3 Nf6 4.Bg5 Nbd7 5.cxd5 exd5 6.Nxd5. White believed the f6 knight was pinned and grabbed a pawn. Find Black's move.

```diagrama
fen: r1bqkb1r/pppn1ppp/5n2/3N2B1/3P4/8/PP2PPPP/R2QKBNR b KQkq - 0 6
squares: d5, f6
caption: Black to move and win material.
```

**Solution:** 6...Nxd5. The knight leaves f6 and gives up the queen. After 7.Bxd8, Black plays 7...Bb4+, and White's only legal move is 8.Qd2. Then 8...Bxd2+ 9.Kxd2 Kxd8 leaves Black a piece up for a pawn. This sequence is known as the Elephant Trap.

```diagrama
fen: r1bBk2r/pppn1ppp/8/3n4/1b1P4/8/PP2PPPP/R2QKBNR w KQkq - 1 8
arrows: b4-e1
squares: b4, e1
caption: After 7.Bxd8 Bb4+, White has to give the queen back on d2, and Black recovers everything with a piece to spare.
```

And if White does not take the queen on move 7, they have simply lost a knight for a pawn. The lesson: a relative pin does not really hold a piece in place. Before you rely on one, check whether your opponent wins something bigger by stepping off the line.

## What is a skewer?

In a skewer, the front piece is the more valuable one. It is forced to move out of the attack, and you capture the piece that was behind it. The strongest skewers start with a check, because the king has no choice.

```diagrama
fen: 8/8/8/8/R1k4r/8/8/6K1 b - - 1 1
arrows: a4-h4
squares: c4, h4
caption: After Ra4+, the king on c4 has to leave the fourth rank, and the white rook takes the rook on h4.
```

There are also skewers without check, for example a bishop that attacks the queen with a rook behind it on the same diagonal. The queen moves, and the rook behind it falls.

## What is the difference between a pin and a skewer?

| | Pin | Skewer |
|---|---|---|
| Front piece | The less valuable one | The more valuable one |
| Piece behind | The more valuable one, or the king | The less valuable one |
| What the defender wants | The front piece to stay put | The front piece to move away |
| How you win material | Attacking the front piece again | Capturing the piece behind |
| Pieces that do it | Bishop, rook and queen | Bishop, rook and queen |
| Common example | Bg5 against a knight on f6 and a queen on d8 | A rook check with another piece behind the king |

## Challenge 2: White to move and win the queen

Look for a diagonal where the black king and queen line up.

```diagrama
fen: 6q1/1p6/8/3k4/8/8/5PPP/3B2K1 w - - 0 1
squares: d1, d5, g8
caption: White to move and win the queen.
```

**Solution:** 1.Bb3+. The bishop checks the king on d5 along the diagonal that runs to g8. The king has to leave that diagonal, the queen cannot block the check, and next comes 2.Bxg8.

```diagrama
fen: 6q1/1p6/8/3k4/8/1B6/5PPP/6K1 b - - 1 1
arrows: b3-g8
squares: d5, g8
caption: After Bb3+, the king steps off the diagonal and the bishop takes the queen on g8.
```

Notice that 1.Bf3+ also gives check, but behind the king on that diagonal there is only a pawn. A skewer only pays when the piece behind is worth taking.

## How to practice pins and skewers

The habit that helps most is looking for lines: before every move, check which of your pieces share a diagonal, file or rank, and do the same for your opponent's pieces. A few challenges a day build that eye faster than one long session a week.

In the AJAX app ([app.ajaxclube.com.br](https://app.ajaxclube.com.br)), the daily challenge and guided training help you build that habit, and the analysis of your games explains the mistake when a pin or a skewer slipped past you.
