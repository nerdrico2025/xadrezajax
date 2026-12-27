---
title: "Basic chess endgames: the 5 every player needs to know"
description: "The 5 chess endgames every player needs to know: queen mate, rook mate, opposition, the rule of the square and the Lucena position, with a plan for each one."
lang: en
key: finais
slug: basic-endgames
category: taticas-e-treino
date: 2027-01-10
pillar: false
fromClub: false
coverFen: "3K4/3P2k1/8/8/8/8/2r5/5R2 w - - 0 1"
coverSquares: ["d7", "d8"]
tags: ["chess endgames", "basic endgames", "opposition", "rule of the square", "Lucena position"]
faq:
  - q: "Which chess endgames should I learn first?"
    a: "The king and queen and the king and rook checkmates against a lone king, the opposition in king and pawn endings, the rule of the square and the Lucena position in rook endgames."
  - q: "What is the opposition in chess?"
    a: "It is when the 2 kings stand on the same file or rank with 1 square between them. The side that has to move must give way, and that decides many king and pawn endgames."
  - q: "How does the rule of the square work?"
    a: "Picture a square from the pawn's square up to the promotion rank. If the defending king is inside that square, or can step into it on its move, it catches the pawn. If not, the pawn promotes."
  - q: "Is king and pawn versus king always a win?"
    a: "No. It depends on where the kings are and whose move it is. With the stronger side's king in front of the pawn and the opposition, it is usually a win. With the defending king in front of the pawn, it is usually a draw."
---

<p class="resposta"><strong>The 5 basic endgames every chess player needs to know are king and queen against king, king and rook against king, the opposition in king and pawn endings, the rule of the square and the Lucena position.</strong> They show up at the end of many games and decide whether an advantage becomes a win. Each one has a short plan you can learn in a few days.</p>

In class, I teach these endgames in this order, because each one uses an idea from the one before. Below you will find the plan for each endgame in steps, with a diagram, and at the end a king and pawn challenge to test your grasp of the opposition.

## How do you checkmate with king and queen?

The queen cannot mate on its own: it drives the enemy king to the edge, and your king helps with the final blow. The plan has 4 steps.

1. **Put the king in a box.** A simple way is to keep your queen a knight's move away from the enemy king.
2. **Shrink the box.** Each time the king moves, the queen follows and keeps that distance, until the king reaches the edge.
3. **Bring your king.** With the enemy king stuck on the edge, the queen waits and your king walks over.
4. **Deliver mate.** The queen gives check protected by your king, or checks along the edge while your king covers the squares on the next rank.

```diagrama
fen: 8/k7/2Q5/8/8/8/8/6K1 w - - 0 1
squares: a7, b8
caption: The queen on c6 is a knight's move away from the black king, which is stuck between a7 and b8. Now the white king sets off from g1 to help.
```

The danger here is stalemate. Once the enemy king reaches the corner, the knight's move rule stops working: with the black king on a8, a queen on b6 or c7 takes all its squares without giving check. That is stalemate, and the game is a draw. Before each move, make sure the enemy king still has at least 1 free square or is in check. The post on [checkmate and stalemate](/en/blog/checkmate-and-stalemate) has more examples of the difference.

## How do you checkmate with king and rook?

With the rook, you use the box method. The rook controls a file and a rank, and the enemy king cannot cross either of them. It is trapped in a rectangle, and your job is to make that rectangle smaller.

1. **Build the box.** Place the rook so the enemy king is shut into one corner of the board.
2. **Bring your king.** The rook alone cannot shrink the box, because the enemy king can attack it. Your king comes over to protect the rook.
3. **Shrink the box 1 file or 1 rank at a time.** Whenever the rook can step closer without being left undefended, do it.
4. **Mate on the edge.** With the enemy king on the edge and the 2 kings facing each other, the rook checks along the edge rank.

```diagrama
fen: 8/8/8/4k3/2R5/8/8/4K3 w - - 0 1
squares: c4
caption: The rook on c4 controls the c-file and the 4th rank. The black king is trapped in the rectangle from d5 to h8, and White will shrink it with the king's help.
```

If the enemy king comes close to your rook, move the rook to the far side of the board without leaving the file or rank it controls. That way the box does not grow.

```diagrama
fen: R3k3/8/4K3/8/8/8/8/8 b - - 0 1
arrows: a8-e8
squares: e8
caption: The final mate. The kings face each other, the white king covers d7, e7 and f7, and the rook checks along the whole 8th rank.
```

## What is the opposition in king and pawn endgames?

The opposition is when the 2 kings stand on the same file or rank with 1 square between them. Neither can step forward, because kings can never stand next to each other. Whoever has to move must step aside, and the other king gets through.

```diagrama
fen: 8/3k4/8/3K4/3P4/8/8/8 b - - 0 1
squares: d5, d7
caption: The kings are in opposition on the d-file. With Black to move, the black king has to give way and White wins. With White to move, it is a draw.
```

With Black to move, the black king steps aside: if 1... Kc7, then 2. Ke6, and if 1... Ke7, then 2. Kc6. Either way, the white king gets through and escorts the pawn to promotion.

With White to move, it is a draw if Black finds every move: 1. Ke5 Ke7 2. d5 Kd7 3. d6 Kd8 4. Ke6 Ke8 5. d7+ Kd8 6. Kd6, and the black king is stalemated. Any other black move in that line would lose.

Two rules help you judge these endgames:

1. **King on the 6th rank in front of the pawn.** If the white king reaches the 6th rank in front of its pawn, with the black king facing it, White wins no matter who is to move. This works for every pawn except the a and h pawns.
2. **Rook pawn.** With a pawn on the a or h file, if the defending king reaches the corner, the endgame is usually a draw, even with the opposition.

## How does the rule of the square work?

The rule of the square answers a quick question: can the defending king catch the pawn before it promotes? Picture a square with one side running from the pawn up to its promotion square. If the defending king is inside the square, or can step into it on its move, it catches the pawn.

```diagrama
fen: 8/8/8/7k/2P5/8/8/7K w - - 0 1
squares: c4, g4, g8, c8
caption: The square of the c4 pawn runs from c4 to g8. With Black to move, Kg4, Kg5 or Kg6 steps into the square and catches the pawn. With White to move, 1. c5 shrinks the square and the black king no longer makes it.
```

If the pawn is still on its starting square, count the square from the 3rd rank, because its first move can be 2 squares. The rule works when the pawn's own king stays out of it. With both kings nearby, you have to calculate.

## What is the Lucena position?

It is the most important rook and pawn versus rook endgame in theory. The pawn is on the 7th rank, its king stands on the promotion square, and the defending king is cut off by the rook at least 1 file away. The problem is getting the king out from in front of the pawn without facing endless checks from the enemy rook. The answer is **building a bridge**.

```diagrama
fen: 3K4/3P2k1/8/8/8/8/2r5/5R2 w - - 0 1
arrows: f1-f4
squares: d7, d8
caption: The Lucena position. The black king is cut off on the g-file. White plays 1. Rf4, and the rook will act as a bridge that shields the king from checks.
```

1. **Bring the rook to the 4th rank:** 1. Rf4. Say Black waits with 1... Rc1.
2. **Walk the king out toward the enemy king's side:** 2. Ke7. The black rook starts checking: 2... Re1+.
3. **Bring the king closer to your rook with each check:** 3. Kd6 Rd1+ 4. Ke6 Re1+ 5. Kd5 Rd1+.
4. **Close the bridge:** 6. Rd4. The rook blocks the last check, and the pawn promotes on the next move.

If the king walks out at once, without the bridge, the black rook checks from behind and the white king finds no shelter. The rook on the 4th rank is exactly that shelter.

## Challenge: White to play and win

Your turn. Only 1 move wins this position.

```diagrama
fen: 8/8/8/4k3/8/3K4/4P3/8 w - - 0 1
squares: d3, e5
caption: White to play and win. The pawn is still on e2.
```

**Solution:** 1. Ke3. The white king steps in front of its pawn and takes the opposition. If 1... Kd5, then 2. Kf4, and if 1... Kf5, then 2. Kd4: the white king goes around the black king and moves up. If the black king retreats, 2. Ke4 keeps the opposition. The pawn on e2 also holds a spare move, which you can use to win the opposition back later.

The natural 1. e4 only draws. The pawn moves up too soon, the black king stays in front of it and White loses the chance to use the spare move.

## How should you practise endgames?

Play each endgame from the diagrams to the end, first with the plan beside you and then without it, until you win without thinking. Repeat the position with the enemy king on other squares, because in real games it is never where the book puts it. Endgames belong in your plan from the first week, as described in [how to study chess alone](/en/blog/how-to-study-chess-alone), and pawn promotion is explained in [castling, en passant and promotion](/en/blog/castling-en-passant-promotion).

To see where your endgames slip away, the game analysis in the [Clube de Xadrez AJAX app](https://app.ajaxclube.com.br) explains the mistake in plain words (in Portuguese), and the post on [how to analyze chess games](/en/blog/how-to-analyze-chess-games) shows how to turn that mistake into training. When you want to get back to calculation with more pieces on the board, the guide to [chess tactics](/en/blog/chess-tactics) collects the patterns that decide the most games.
