---
title: "How chess pieces move: king, queen, rook, bishop, knight and pawn"
description: "How chess pieces move, one at a time: king, queen, rook, bishop, knight and pawn, with diagrams, the value of each piece and a quick exercise."
lang: en
key: pecas
slug: how-chess-pieces-move
category: primeiros-passos
date: 2026-12-26
pillar: false
fromClub: false
coverFen: "rnbqkbnr/pppp1ppp/8/4p3/4P3/8/PPPP1PPP/RNBQKBNR w KQkq - 0 2"
coverSquares: ["g1", "f3", "h3"]
tags: ["chess pieces", "chess rules", "beginners", "knight", "pawn"]
faq:
  - q: "How do chess pieces move?"
    a: "The king moves 1 square in any direction, the rook moves in straight lines, the bishop diagonally, the queen in straight lines and diagonally, the knight in an L shape jumping over pieces, and the pawn moves forward and captures diagonally."
  - q: "Which chess piece can jump over other pieces?"
    a: "Only the knight. Every other piece stops when it meets a piece in its path. The one exception is castling, where the rook passes over the king."
  - q: "Can a pawn move backwards in chess?"
    a: "No. The pawn is the only piece that never goes back. It moves 1 square forward, or 2 on its first move, and captures 1 square diagonally forward."
  - q: "What is the strongest piece in chess?"
    a: "The queen, worth about 9 pawns. It combines the moves of the rook and the bishop and can control up to 27 squares on an empty board."
---

<p class="resposta"><strong>Each of the 6 chess pieces has its own move: the king goes 1 square in any direction, the queen moves in straight lines and diagonals, the rook in straight lines, the bishop diagonally, the knight in an L shape and the pawn forward.</strong> Only the knight can jump over other pieces, and only the pawn captures differently from the way it moves.</p>

This guide takes one piece at a time, each with a diagram from a game-like position rather than a lone piece on an empty board. At the end you will find a table with the value of each piece and a short exercise to check that every move is clear.

First, 2 rules apply to every piece. A piece can move to an empty square or capture an enemy piece by taking its square. And no piece can ever land on a square already occupied by a piece of its own color.

## How does the king move?

The king moves 1 square at a time in any direction: forward, backward, sideways or diagonally. It is the most important piece, because the whole game is about checkmating it, but it is far from the strongest.

The rule beginners trip over most is this one: **the king can never move to a square attacked by an enemy piece.** That is also why the 2 kings can never stand on neighboring squares.

```diagrama
fen: 7k/8/8/r7/3K4/8/8/8 w - - 0 1
arrows: d4-c4, d4-e4, d4-c3, d4-d3, d4-e3
squares: c5, d5, e5
caption: The white king on d4 would normally have 8 squares, but the black rook on a5 controls the whole 5th rank. That leaves the 5 squares shown by the arrows.
```

The king also takes part in castling, the only move where 2 pieces move together. It has its own set of rules, covered in [Castling, en passant and promotion](/en/blog/castling-en-passant-promotion).

## How does the queen move?

The queen moves any number of squares in a straight line or along a diagonal, in all 8 directions. Think of it as a rook and a bishop rolled into one piece. It only stops when another piece gets in the way.

Because it is so strong, the queen is also the piece beginners lose most often. It attacks a lot at once, but every minor piece that threatens it forces it to run.

```diagrama
fen: rnbqkbnr/pppp1ppp/8/4p2Q/4P3/8/PPPP1PPP/RNB1KBNR b KQkq - 1 2
arrows: h5-e5, h5-f7, h5-h7
squares: h5
caption: After 1. e4 e5 2. Qh5, the queen hits the undefended pawn on e5, the pawn on f7 and the pawn on h7 down the h-file.
```

Black simply defends e5 with 2... Nc6. The f7 pawn is covered by the king and the h7 pawn by the rook on h8, so the queen wins nothing yet. Once you learn the opening principles, you will see why bringing the queen out this early usually costs you time.

## How does the rook move?

The rook moves any number of squares along files and ranks: forward, backward and sideways. It never moves diagonally.

```diagrama
fen: 7k/8/4P3/8/1n2R3/8/8/6K1 w - - 0 1
arrows: e4-e5, e4-e1, e4-b4, e4-h4
squares: e4
caption: The rook on e4 can only go up to e5, because its own pawn sits on e6. To the left it can capture the knight on b4, but it cannot continue to a4.
```

Notice the 2 ways a rook stops. In front of one of your own pieces, it stops on the square before. In front of an enemy piece, it can capture and take that square, and the move ends there.

## How does the bishop move?

The bishop moves any number of squares diagonally. Since a diagonal always connects squares of the same color, **a bishop never changes color**. Each player starts with 2 bishops: one travels only on light squares and the other only on dark squares.

```diagrama
fen: 1r4k1/8/8/8/5B2/8/8/6K1 w - - 0 1
arrows: f4-b8, f4-h6, f4-c1, f4-h2
squares: f4
caption: The bishop on f4 stands on a dark square and will stay on dark squares for the whole game. Along the long diagonal it attacks the rook on b8.
```

So when you lose a bishop, half of the board loses that kind of coverage. Bishops are at their best when the diagonals are open, with no pawns in the way.

## How does the knight move?

The knight moves in an L shape: 2 squares in a straight line and then 1 square to the side. Another way to picture it: the knight goes to the nearest square that is not on the same file, rank or diagonal as the one it stands on.

It is the only piece that **jumps over other pieces**, yours and your opponent's alike. That is why it is the only piece that can come out before you move any pawns.

```diagrama
fen: rnbqkbnr/pppp1ppp/8/4p3/4P3/8/PPPP1PPP/RNBQKBNR w KQkq - 0 2
arrows: g1-f3, g1-h3, g1-e2
squares: g1
caption: The g1 knight jumps over the pawns and can go to f3, h3 or e2. The usual move here is 2. Nf3, which attacks the pawn on e5.
```

One detail makes knight moves much easier to see: **every jump lands on the opposite color.** If the knight stands on a light square, every square it can reach is dark.

```diagrama
fen: 4k3/8/2ppp3/3N4/2PPP3/8/8/4K3 w - - 0 1
squares: b6, c7, e7, f6, f4, e3, c3, b4
caption: Surrounded by 6 pawns, the knight on d5 is still free. It stands on a light square and reaches the 8 marked squares, all of them dark.
```

That L-shaped jump is what makes the knight the double-attack piece. To see it in action, the guide to the [chess fork](/en/blog/chess-fork) shows how a single knight move can hit the king and queen together.

## How does the pawn move?

The pawn has more rules than any other piece, and it is the only one that never moves backward.

1. It moves **1 square forward**, always on the same file.
2. On its **first move**, it may go 1 or 2 squares.
3. It **captures diagonally**, 1 square forward to the left or right.
4. If any piece stands directly in front of it, the pawn is **blocked**, because it cannot capture straight ahead.

```diagrama
fen: 4k3/8/8/3pp3/4P3/8/1P6/4K3 w - - 0 1
arrows: b2-b3, b2-b4, e4-d5
squares: e4, e5
caption: The b2 pawn has not moved yet, so it can go 1 or 2 squares. The e4 pawn is blocked by the pawn on e5, but it can capture the d5 pawn diagonally.
```

The pawn has 2 more special rules. When it reaches the last rank it turns into another piece, which is called promotion. And there is a capture only pawns can make, en passant. Both are explained with examples in [Castling, en passant and promotion](/en/blog/castling-en-passant-promotion).

## How much is each chess piece worth?

These values are not a rule. They are a guide for deciding trades. Giving a rook for a knight, for example, is usually a bad deal.

| Piece | How it moves | How it captures | Approximate value |
|---|---|---|---|
| King | 1 square in any direction | Same as it moves | No value: losing it loses the game |
| Queen | Straight lines and diagonals, any distance | Same as it moves | 9 |
| Rook | Straight lines, any distance | Same as it moves | 5 |
| Bishop | Diagonals, any distance | Same as it moves | 3 |
| Knight | L shape, jumping over pieces | Same as it moves | 3 |
| Pawn | 1 square forward, or 2 on its first move | 1 square diagonally forward | 1 |

## Challenge: which white piece can take the queen?

The black queen is on e5 and it is White to move. Four white pieces seem to be aiming at it, but only one can actually capture it. Check how each one moves before you read the answer.

```diagrama
fen: 6k1/5ppp/8/R1p1q3/4P3/2P2N2/5PPP/B5K1 w - - 0 1
squares: e5
caption: White to move. Rook on a5, bishop on a1, pawn on e4 and knight on f3: which one can take the queen?
```

**Solution:** 1. Nxe5. The knight on f3 jumps in an L to e5 and wins the queen. The other 3 pieces cannot:

- The **rook** on a5 is on the same rank as the queen, but the black pawn on c5 is in the way.
- The **bishop** on a1 is on the same diagonal, but White's own pawn on c3 blocks the path.
- The **pawn** on e4 stands right in front of the queen, and pawns never capture straight ahead, only diagonally.

If you got it right, you know how the pieces move. If not, go back to the section on the piece that fooled you.

## How to practice the piece moves

Piece moves only become automatic through playing. In your first games, before every move, ask which squares the piece you want to move can reach and which squares your opponent's pieces attack. Soon it stops being a calculation and becomes a habit.

If you play on the AJAX app at [app.ajaxclube.com.br](https://app.ajaxclube.com.br), games against the AI let you play at your own pace, and the game analysis points out which move cost you material. For the next step, setting up the board, understanding check and checkmate and playing a first game, the full guide is [How to play chess](/en/blog/how-to-play-chess).
