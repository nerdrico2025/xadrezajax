---
title: "Check, checkmate and draws: how a chess game ends"
description: "What check is, the 3 ways out of it, checkmate and every draw in chess, with a focus on stalemate in chess and the traps that turn wins into draws."
lang: en
key: xeque-mate
slug: checkmate-and-stalemate
category: primeiros-passos
date: 2027-01-02
pillar: false
fromClub: false
coverFen: "8/8/8/8/8/6Q1/5K2/7k b - - 1 1"
coverSquares: ["h1", "g3"]
tags: ["checkmate", "stalemate", "draw", "chess rules", "beginners"]
faq:
  - q: "What is stalemate in chess?"
    a: "Stalemate is when the player to move is not in check and has no legal move. The game ends at once in a draw, even if the other side has far more material."
  - q: "What is the difference between checkmate and stalemate?"
    a: "In both cases the player has no legal move. In checkmate the king is in check, and the side that gave mate wins. In stalemate the king is not in check, and the game is a draw."
  - q: "How does the 50-move rule work?"
    a: "If each player has made 50 moves in a row with no capture and no pawn move, the player to move can claim a draw. After 75 such moves, the draw is automatic."
  - q: "Is threefold repetition an automatic draw?"
    a: "No. Under the FIDE Laws, the player to move claims the draw when the same position appears for the 3rd time, or is about to appear with the move they write down. Only the 5th repetition ends the game automatically."
---

<p class="resposta"><strong>A chess game ends in checkmate, when the king is attacked and has no way out, or in a draw.</strong> The draws are stalemate, agreement between the players, threefold repetition, the 50-move rule and positions where neither side can give mate. Stalemate is the one that catches people out: the player to move is not in check, has no legal move, and the side that was winning only gets half a point.</p>

This guide covers check and the 3 ways out of it, what turns a check into mate, and each kind of draw as the FIDE Laws describe it. Most of the text is about stalemate, with 3 real endgame traps and a challenge where the losing side saves the game.

## What is check and how do you get out of it?

Check is an attack on the king. When your king is in check, you must deal with it on that very move. You cannot pass or play something else, and no move may leave your own king in check.

There are only 3 ways out of check:

1. **Move the king** to a square that is not attacked.
2. **Capture** the checking piece, with any piece, the king included if the piece is unprotected.
3. **Block** by putting a piece between the king and the attacker. This only works against a queen, rook or bishop, because a knight check or a pawn check has no square in between.

```diagrama
fen: 4k3/pp4pp/2n5/8/1b6/8/5PPP/4R1K1 b - - 0 1
arrows: e1-e8, b4-e1, c6-e7, b4-e7
squares: e8
caption: The rook on e1 gives check down the e-file. Black can move the king (Kd8, Kf8, Kd7 or Kf7), capture with Bxe1, or block with Ne7, Ne5 or Be7. Ke7 is illegal because the square is still on the rook's file.
```

There is one special case: **double check**, when 2 pieces give check at once. No single move can capture or block 2 pieces, so the only answer is to move the king.

## What is checkmate?

Checkmate is a check with none of the 3 escapes: the king has no free square, the attacker cannot be captured and the check cannot be blocked. The game ends immediately and the side that gave mate wins. The king is never actually captured.

```diagrama
fen: 5rk1/5p1Q/6p1/6N1/8/8/5PPP/6K1 b - - 0 1
arrows: h7-g8, g5-h7
squares: g8, h7
caption: The queen on h7 gives check, protected by the knight on g5. The king cannot take the queen, h8 and g7 are covered by it, and f8 and f7 hold Black's own pieces. It is mate.
```

Mates follow patterns that repeat, such as the back rank mate, explained in the guide [back rank mate and other mates](/en/blog/back-rank-mate).

## What are the ways to draw a chess game?

The FIDE Laws give 5 routes to a draw. Notice that some happen on their own and others depend on a claim by a player.

| Draw | When it happens | Automatic? |
|---|---|---|
| Stalemate | The player to move is not in check and has no legal move | Yes |
| Agreement | One player offers and the other accepts | Up to both |
| Threefold repetition | The same position appears 3 times | No, the player to move claims it. Automatic on the 5th time |
| 50-move rule | 50 moves by each side with no capture and no pawn move | No, the player to move claims it. Automatic after 75 moves |
| Insufficient material | Neither side can mate by any series of legal moves | Yes |

### How does threefold repetition work?

The position has to match in every detail: the same pieces on the same squares, the same player to move and the same castling and en passant rights. The repetitions do not have to come one after another. The player to move makes the claim to the arbiter, either when the position has just appeared for the 3rd time or when they write down the move that will produce it.

### How does the 50-move rule work?

The count starts again after every capture and every pawn move. Once each player has completed 50 moves without either, the player to move can claim a draw. The rule stops one side from playing on forever in a position they do not know how to win.

### What counts as insufficient material?

These are the positions where mate is impossible: king against king, king and bishop against king, king and knight against king, and king and bishop against king and bishop with both bishops on the same color. King and 2 knights against king is not on the list. The mate cannot be forced, but it exists if the defender blunders, so the game goes on.

## What is stalemate in chess?

Stalemate is a position where the player to move is **not in check** and has **no legal move**. The king cannot step anywhere without walking into check, and any other pieces are stuck. The game ends in a draw on the spot.

Stalemate almost always happens to the side that is winning. They have an extra queen or rook, they squeeze the enemy king without giving check, and they take away its last move. That is why I tell people to learn the 3 traps below by heart.

### Trap 1: king and queen against king

```diagrama
fen: 8/8/8/8/8/3Q4/5K2/7k w - - 0 1
arrows: d3-h3, d3-g3
squares: h3, g3
caption: White to move. Qh3 is mate: check down the h-file, with g1, g2 and h2 covered. Qg3, just 1 square away, is stalemate.
```

The 2 moves look almost the same. With **1. Qh3#** the queen gives check and the white king covers g1 and g2. With **1. Qg3** the queen takes away h2, g2 and g1 but gives no check, and Black has no move. The mistake comes from rushing to box the king in.

### Trap 2: king and rook against king

```diagrama
fen: 7k/1R6/6K1/8/8/8/8/8 w - - 0 1
arrows: b7-b8, b7-g7
squares: b8, g7
caption: Rb8 is mate along the 8th rank. Rg7, protected by the king, takes g8 and h7 without check: stalemate.
```

The white king on g6 has already done its job, covering g7 and h7. All that is missing is the check: **1. Rb8#**. Playing **1. Rg7** to bring the rook next to the king leaves Black with no square and no check.

### Trap 3: the greedy capture

```diagrama
fen: 8/8/8/8/4Q2p/8/p1K5/k7 w - - 0 1
arrows: e4-h4, e4-e1
squares: h4, a1
caption: The h4 pawn is Black's only move. Qxh4 removes it and stalemates. Qe1, or Qe5, is mate.
```

This one is the sneakiest. The black king on a1 is already trapped: the white king covers b1 and b2, and the a2 pawn cannot move. The only thing still giving Black moves is the pawn on h4. If White plays **1. Qxh4**, Black has nothing left to move. The right move is **1. Qe1#**.

One habit covers all 3 traps. When the opponent has few pieces left, ask before every move: "after my move, do they have a legal move?" If the answer is no, your move has to be check.

## Challenge: Black to play and draw

Now the other side of the story. White has a queen against a rook and will win if nothing happens. Black has a move that saves the game.

```diagrama
fen: k5r1/p7/P7/4Q3/8/8/5P1P/7K b - - 0 1
squares: a8, g8
caption: Black to play and draw. Look at how many moves the black king has.
```

**Solution:** 1... Rg1+. The white king cannot go to g2, which the rook covers, or to h2, where its own pawn stands. The rook is unprotected, so the only move is 2. Kxg1.

```diagrama
fen: k7/p7/P7/4Q3/8/8/5P1P/6K1 b - - 0 2
squares: a8, b8, b7
caption: After 2. Kxg1, Black is to move and is not in check. b8 is covered by the queen, b7 by the a6 pawn, and the a7 pawn is blocked. It is stalemate.
```

The key was seeing that the black king already had no moves. The rook was the only piece that could move, and giving it away with check left Black with nothing.

## How to practise the end of the game

Practise the basic queen and rook mates against a lone king until you can mate without stalemating. The [basic endgames](/en/blog/basic-endgames) guide shows the method step by step, and [How to play chess](/en/blog/how-to-play-chess) has the full rules for beginners.

In the AJAX app at [app.ajaxclube.com.br](https://app.ajaxclube.com.br), games against the AI work well for this: play the ending through to mate, then check in the analysis whether any move left the enemy king without a move too early. Stalemate is also one of the [beginner chess mistakes](/en/blog/beginner-chess-mistakes) that cost the most points.
