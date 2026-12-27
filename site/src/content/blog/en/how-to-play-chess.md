---
title: "How to play chess: a complete beginner's guide from zero"
description: "How to play chess from scratch: the board, how each piece moves, checkmate, castling, en passant, promotion, piece values and your first game."
lang: en
key: como-jogar
slug: how-to-play-chess
category: primeiros-passos
date: 2026-12-26
pillar: true
fromClub: false
coverFen: "rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1"
coverSquares: ["d1", "d8"]
tags: ["chess rules", "beginners", "how to play chess", "chess pieces", "checkmate"]
faq:
  - q: "How do you play chess for beginners?"
    a: "Set up the board with a light square in the right-hand corner, learn how the 6 pieces move, and play with one goal: checkmate the other king. White moves first and each player makes 1 move per turn."
  - q: "How do you set up a chess board correctly?"
    a: "Each player has a light square in the right-hand corner. Rooks go in the corners, then knights and bishops, the queen on her own colour and the king next to her. The 8 pawns fill the row in front."
  - q: "Who goes first in chess, white or black?"
    a: "White always makes the first move. After that the players take turns, 1 move each, and you are not allowed to skip a turn."
  - q: "What is the difference between check and checkmate?"
    a: "Check means the king is under attack but can still escape. Checkmate means the king is under attack and no move gets it out. Checkmate ends the game."
  - q: "How much is each chess piece worth?"
    a: "In the standard point values used to judge trades, a pawn is worth 1, a knight and a bishop 3 each, a rook 5 and a queen 9. The king has no value, because losing it means losing the game."
  - q: "What is stalemate in chess?"
    a: "Stalemate happens when the player to move is not in check but has no legal move. The game is a draw, even if the other side has far more material."
---

<p class="resposta"><strong>To play chess, you set up the board with a light square in the right-hand corner, learn how each of the 6 pieces moves, and try to checkmate your opponent's king.</strong> White moves first, players take turns making 1 move each, and the game ends when a king is attacked with no way out, or in a draw.</p>

This guide covers the whole path, in the order I teach it to my students: the board, the starting position, how every piece moves, check and checkmate, the 3 special rules, how a game ends, piece values, opening principles, and a short first game featuring the checkmate that catches most beginners, plus how to stop it. At the end there are 2 challenges so you can test yourself.

## What does a chess board look like?

A chess board has 64 squares, 32 light and 32 dark, arranged in 8 rows of 8. By convention the light squares are called white squares and the dark ones black squares, whatever colour your board actually is.

The most common beginner mistake is turning the board the wrong way. **Each player must have a light square in the right-hand corner.** The rhyme English-speaking teachers use is "light on the right". If your right-hand corner is dark, rotate the board before you put the pieces on.

### Files, ranks and square names

The vertical columns are called **files** and are lettered a to h, from left to right as White sees the board. The horizontal rows are called **ranks** and are numbered 1 to 8, starting from White's side. Squares of the same colour that touch at the corners form the **diagonals**.

Every square has a name: the file letter followed by the rank number. White's bottom-left corner is a1, the bottom-right corner is h1, and the 4 centre squares are d4, e4, d5 and e5. Knowing square names is what lets you read books, follow lessons and write down your games. Chess notation gets its own guide on this blog, but for now all you need is that "Nf3" means "knight moves to f3".

## How do you set up the chess pieces?

Each player starts with 16 pieces: 1 king, 1 queen, 2 rooks, 2 bishops, 2 knights and 8 pawns. You always set them up in the same order, working in from the corners.

1. The **rooks** go in the corners: a1 and h1 for White, a8 and h8 for Black.
2. The **knights** go next to the rooks: b1 and g1, b8 and g8.
3. The **bishops** go next to the knights: c1 and f1, c8 and f8.
4. The **queen** goes on her own colour: the white queen on d1, a light square, and the black queen on d8, a dark square.
5. The **king** takes the last square, next to the queen: e1 and e8.
6. The **8 pawns** fill the row in front: the 2nd rank for White and the 7th for Black.

```diagrama
fen: rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1
squares: h1, d1, d8
caption: The starting position. The h1 square in White's right-hand corner is light. Each queen starts on her own colour: White's on d1, Black's on d8.
```

Notice that the queens face each other on the d-file and the kings face each other on the e-file. If your king is standing opposite the enemy queen, something went wrong in the setup.

## How does each chess piece move?

Every piece except the knight moves in straight lines and cannot jump over other pieces. A piece can move to an empty square or to a square held by an enemy piece, capturing it. It can never land on a square held by a piece of its own colour. The guide [How each chess piece moves](/en/blog/how-chess-pieces-move) covers each one in more detail. Here is what you need to start.

### Rook

The rook moves in a straight line along files and ranks, as many squares as it likes: forward, backward and sideways.

```diagrama
fen: 4k3/8/8/8/3R4/8/8/4K3 w - - 0 1
arrows: d4-d8, d4-d1, d4-a4, d4-h4
squares: d4
caption: The rook on d4 covers the whole d-file and the whole 4th rank, 14 squares in total.
```

### Bishop

The bishop moves diagonally, as many squares as it likes. That means it spends the entire game on squares of one colour: each player has a light-squared bishop and a dark-squared bishop.

```diagrama
fen: 4k3/8/8/8/3B4/8/8/4K3 w - - 0 1
arrows: d4-a7, d4-h8, d4-a1, d4-g1
squares: d4
caption: The bishop on d4 moves along the 2 diagonals that cross that square, all of them dark squares.
```

### Queen

The queen combines the rook and the bishop: she moves in straight lines and diagonally, as far as she likes. She is the strongest piece on the board, which is why losing her early usually decides the game.

```diagrama
fen: 4k3/8/8/8/3Q4/8/8/4K3 w - - 0 1
arrows: d4-d8, d4-h8, d4-h4, d4-g1, d4-d1, d4-a1, d4-a4, d4-a7
squares: d4
caption: From the centre, the queen reaches 27 squares in 8 directions.
```

### King

The king moves 1 square in any direction. He is the most important piece, but he can never move onto a square attacked by an enemy piece. That is why the 2 kings can never stand next to each other.

```diagrama
fen: 4k3/8/8/8/3K4/8/8/8 w - - 0 1
squares: c3, c4, c5, d3, d5, e3, e4, e5
caption: The king on d4 can step to any of the 8 squares around him.
```

### Knight

The knight moves in an L shape: 2 squares in one direction and then 1 square to the side. It is the only piece that jumps over others. One detail helps a lot: a knight always lands on a square of the opposite colour to the one it left.

```diagrama
fen: 4k3/8/8/8/3N4/8/8/4K3 w - - 0 1
arrows: d4-b3, d4-b5, d4-c6, d4-e6, d4-f5, d4-f3, d4-e2, d4-c2
squares: d4
caption: From the centre the knight reaches 8 squares. It started on a dark square, and every square it can land on is light.
```

The knight is also the piece that forks most often, attacking 2 pieces at once. The guide to the [fork in chess](/en/blog/chess-fork) shows the patterns you will meet most.

### Pawn

The pawn is the only piece that can never move backward. It moves 1 square straight ahead, and on its very first move it may go 2. It captures differently, though: 1 square diagonally forward. If a piece stands directly in front of it, the pawn is blocked.

```diagrama
fen: 4k3/8/8/3p4/2P5/8/4P3/4K3 w - - 0 1
arrows: e2-e4, c4-d5
squares: d5
caption: The pawn on e2 has not moved yet, so it can go all the way to e4. The pawn on c4 can push to c5 or capture the black pawn on d5 diagonally.
```

### How do captures work?

To capture, you move onto the square of an enemy piece and take it off the board. Capturing is optional in chess, unlike in checkers. In notation an "x" marks a capture: "exd5" means the e-pawn captured on d5.

The king is the one piece that is never actually captured. The game ends in checkmate before that can happen.

## What is check, and how do you get out of it?

Check means your king is being attacked by an enemy piece. A player in check must deal with it on that very move. It is also illegal to make any move that leaves your own king in check.

There are only 3 ways out of check:

1. **Move the king** to a square that is not attacked.
2. **Capture** the piece giving check.
3. **Block** by putting a piece between your king and the attacker. Blocking does not work against a knight, which jumps, or against a piece standing right next to the king.

```diagrama
fen: 4k3/8/8/8/1b6/8/8/4RK2 b - - 0 1
arrows: e1-e8, b4-e1
squares: e8
caption: The rook on e1 gives check. Black can move the king, block with Be7, or capture the rook with Bxe1, which is the best move.
```

In this position Black has exactly 6 legal moves, and every one of them deals with the check: 4 king moves, the block and the capture. Any other move would be illegal.

## What is checkmate?

Checkmate, or simply mate, is a check with no way out: the king has no safe square, nothing can capture the attacker and nothing can block. Whoever delivers checkmate wins the game on the spot.

```diagrama
fen: 7k/6Q1/6K1/8/8/8/8/8 b - - 0 1
arrows: g6-g7
squares: h8
caption: Checkmate. The queen on g7 attacks the king and every escape square, and the white king protects her, so the black king cannot take her.
```

This king and queen mate against a lone king is one of the first checkmates every player needs to know. It comes up all the time at the end of games, after a pawn promotes to a queen.

## What are the special rules in chess?

There are 3 rules that confuse almost every newcomer: castling, en passant and promotion. All of them show up in real games, so it pays to know every detail. They have their own guide: [Castling, en passant and promotion](/en/blog/castling-en-passant-promotion).

### Castling

Castling is the only move where 2 pieces move at once: the king slides 2 squares toward a rook, and that rook jumps over to the square on the king's other side. It tucks the king away and brings the rook into play.

```diagrama
fen: 4k3/8/8/8/8/8/PPPPPPPP/R3K2R w KQ - 0 1
arrows: e1-g1, h1-f1, e1-c1, a1-d1
squares: e1
caption: Kingside castling (O-O) puts the king on g1 and the rook on f1. Queenside castling (O-O-O) puts the king on c1 and the rook on d1.
```

You may castle only when all of these are true:

1. Neither the king nor that rook has moved yet in the game.
2. There are no pieces between the king and the rook.
3. The king is not in check.
4. The king does not pass through or land on an attacked square.

The rook itself may be under attack, and in queenside castling the b1 square may be attacked too, because the king does not cross it. What matters is the king's path.

### En passant

When a pawn moves 2 squares on its first move and lands right beside an enemy pawn, that enemy pawn may capture it as if it had moved only 1 square. The en passant capture must be made immediately, on the very next move. If you wait, the right is gone.

```diagrama
fen: 4k3/8/8/3pP3/8/8/8/4K3 w - d6 0 1
arrows: e5-d6
squares: d5
caption: Black has just played d7-d5. The white pawn on e5 captures en passant: it moves to d6 and the pawn on d5 is removed. The move is written exd6 e.p.
```

### Promotion

When a pawn reaches the last rank, it is immediately exchanged for a queen, rook, bishop or knight of the same colour, the player's choice. Almost always the choice is a queen. You can have 2 or more queens on the board at the same time.

```diagrama
fen: 4k3/1P6/8/8/8/8/8/4K3 w - - 0 1
arrows: b7-b8
squares: b8
caption: The pawn on b7 advances to b8 and becomes a queen. The new queen gives check along the 8th rank straight away. The move is written b8=Q+.
```

## How does a chess game end?

A game ends either with a win for one side or in a draw. These are the most common ways.

| Ending | What happens | Result |
|---|---|---|
| Checkmate | The king is in check with no way out | The player who mates wins |
| Resignation | A player gives up the game | The opponent wins |
| Time | A player's clock runs out | Usually the opponent wins, but it is a draw if they have no way to checkmate |
| Stalemate | The player to move is not in check and has no legal move | Draw |
| Agreement | Both players agree to a draw | Draw |
| Repetition | The same position occurs 3 times | Draw, if a player claims it |
| 50-move rule | 50 moves by each side with no capture and no pawn move | Draw, if a player claims it |
| Insufficient material | Neither side can possibly mate, such as king against king | Draw |

Stalemate is the one that catches beginners, because it happens precisely when one side is winning easily. It will get its own guide on this blog too.

```diagrama
fen: k7/P7/1K6/8/8/8/8/8 b - - 0 1
squares: a8
caption: Stalemate. Black to move, and the king on a8 is not in check, but the pawn covers b8, the white king covers b7 and guards the pawn on a7. With no legal move, it is a draw.
```

## How much is each chess piece worth?

These values are not part of the rules. They are a guide players use to decide whether a trade is good, and they help a lot early on: before you capture or give up a piece, add up the points on both sides.

| Piece | Approximate value | Note |
|---|---|---|
| Pawn | 1 | Gets stronger the closer it is to promoting |
| Knight | 3 | Better in closed positions with many pieces |
| Bishop | 3 | Better in open positions; the bishop pair is an advantage |
| Rook | 5 | Strongest on open files and in endgames |
| Queen | 9 | The strongest piece, worth nearly 2 rooks |
| King | no value | Losing the king means losing the game |

With this table you can see at a glance that trading a knight for a rook wins 2 points, and that giving a rook for a bishop loses 2. The values shift with the position, but following the table early on saves you from a lot of mistakes.

## How should you start a chess game?

The opening is the first phase of the game, and each opening will get its own guides here. To begin with, 5 principles are enough:

1. **Take the centre** with your king and queen pawns, for example e4 and d4.
2. **Develop your knights and bishops** before moving the queen and rooks.
3. **Castle early** to get your king out of the centre.
4. **Do not move the same piece twice** in the opening without a reason.
5. **Do not bring the queen out too early**, because your opponent's minor pieces will chase her.

```diagrama
fen: r1bqk1nr/pppp1ppp/2n5/2b1p3/2B1P3/5N2/PPPP1PPP/RNBQK2R w KQkq - 4 4
arrows: c4-f7, c5-f2
squares: e4, e5
caption: After 1. e4 e5 2. Nf3 Nc6 3. Bc4 Bc5, both sides hold the centre, have developed a knight and a bishop, and are ready to castle.
```

This is the Italian Game, one of the best openings for beginners because it follows every principle above. Look at the bishops aiming at f7 and f2: at the start of the game those squares are defended only by the king, and they are the target of the checkmate coming next.

## What does a first full game look like?

The shortest game every coach shows is **Scholar's Mate**. It takes only 4 moves and shows development, an attack on a weak square and checkmate all at once. You will face it many times, so it is better to know it.

**1. e4 e5.** Both sides take the centre with the king's pawn.

**2. Bc4 Nc6.** White's bishop aims at f7. Black develops the knight, a good move.

**3. Qh5.** The queen comes out early and hits f7 for the second time, together with the bishop. She also attacks the e5 pawn, which the knight defends.

```diagrama
fen: r1bqkbnr/pppp1ppp/2n5/4p2Q/2B1P3/8/PPPP1PPP/RNB1K1NR b KQkq - 3 3
arrows: h5-f7, c4-f7
squares: f7
caption: After 3. Qh5, the queen and bishop both attack f7, which only the black king defends. White threatens Qxf7 mate.
```

**3... Nf6??** This is the classic blunder. The knight attacks the queen but does nothing for f7.

**4. Qxf7#.** The queen takes on f7, protected by the bishop. The king cannot capture her and has nowhere to go.

```diagrama
fen: r1bqkb1r/pppp1Qpp/2n2n2/4p3/2B1P3/8/PPPP1PPP/RNB1K1NR b KQkq - 0 4
arrows: c4-f7
squares: f7, e8
caption: Scholar's Mate. The queen on f7 gives check, the bishop on c4 protects her, and d7, e7 and f8 are either occupied or covered.
```

### How do you stop Scholar's Mate?

After 3. Qh5, Black has 2 simple defences:

- **3... g6**, attacking the queen. She has to move, and if she goes to f3 to renew the threat on f7, Black answers 4... Nf6, which shuts the f-file.
- **3... Qe7**, which guards f7 and the e5 pawn at the same time.

The lesson holds for the whole game: before every move, look at what your opponent's last move threatens. Players who fall for Scholar's Mate were almost always looking only at their own plan. And notice that bringing the queen out this early, against correct defence, leaves White behind in development.

## Challenge 1: White to play and mate

Use what you have learned so far. White has a move that ends the game.

```diagrama
fen: 6k1/5ppp/8/8/8/8/q4PPP/3R2K1 w - - 0 1
squares: d1
caption: White to play and mate in 1.
```

**Solution:** 1. Rd8#. The rook reaches the back rank and checks the king on g8. The king cannot escape, because its own pawns on f7, g7 and h7 block the squares in front of it, and no black piece can capture the rook or block on e8 or f8.

```diagrama
fen: 3R2k1/5ppp/8/8/8/8/q4PPP/6K1 b - - 1 1
arrows: d8-g8
squares: g8
caption: The back-rank mate. A king trapped behind its own pawns is one of the most common mating patterns in beginner games.
```

This is why many players give their king some "luft", an escape square, by pushing one of the pawns in front of the castled king when they have a spare move.

## Challenge 2: checkmate or stalemate?

White has king and queen against a lone king. One move mates at once, and another, very similar move throws away the win. Find the mate and the move you must avoid.

```diagrama
fen: 7k/8/5K2/8/8/8/8/6Q1 w - - 0 1
squares: g1
caption: White to play and mate in 1. Watch out for stalemate.
```

**Solution:** 1. Qg7#. The queen checks right next to the black king, protected by the white king on f6, and covers g8 and h7. The move to avoid is 1. Qg6, which looks even stronger: it takes away all 3 of the king's squares, but it is not check. Black has no legal move and the game is drawn by stalemate.

Whenever your opponent has only a king left, ask yourself before you move: after my move, do they have any legal move at all?

## How do you keep learning chess?

Knowing the rules is the first step. What really makes you better is playing and reviewing your own games. In my years teaching chess, the students who improve fastest follow a simple routine:

1. **Play slower games** at first, so you have time to look at the whole board before every move.
2. **Solve a few challenges every day.** Tactics like the [fork](/en/blog/chess-fork) are patterns, and you only start seeing them after many examples.
3. **Go over every loss** and find the move where the game turned. It is almost always a piece left undefended or a threat you did not notice.
4. **Learn the basic mates**: king and queen, king and rook, and the back-rank mate.

If you want to practise in one place, the Clube de Xadrez AJAX app at [app.ajaxclube.com.br](https://app.ajaxclube.com.br) has games against the AI at the level you choose, a daily challenge, a guided training path and a review of your games that shows where you went wrong and why. Start slowly, play with attention and come back to this guide whenever a rule gives you doubts.
