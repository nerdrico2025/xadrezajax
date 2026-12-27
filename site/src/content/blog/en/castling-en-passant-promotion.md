---
title: "Castling, en passant and promotion: the 3 special rules of chess"
description: "How castling in chess works and when you cannot castle, what en passant is and how pawn promotion works, with diagrams and a challenge."
lang: en
key: regras-especiais
slug: castling-en-passant-promotion
category: primeiros-passos
date: 2026-12-27
pillar: false
fromClub: false
coverFen: "r1bqkb1r/pppp1ppp/2n2n2/1B2p3/4P3/5N2/PPPP1PPP/RNBQK2R w KQkq - 4 4"
coverSquares: ["e1", "g1", "f1"]
tags: ["castling", "en passant", "promotion", "chess rules", "beginners"]
faq:
  - q: "How does castling work in chess?"
    a: "The king moves 2 squares toward one of the rooks, and that rook jumps over to the square right next to the king on the other side. It is the only move in which 2 pieces move at the same time."
  - q: "Can you castle when you are in check?"
    a: "No. You cannot castle while in check, through a square that is attacked, or into check. Once you get out of check, you can castle on a later move, as long as the king and that rook have not moved."
  - q: "When can you capture en passant?"
    a: "Only on the move right after an enemy pawn advances 2 squares and lands beside your pawn. If you play any other move, you lose the right to capture that pawn en passant."
  - q: "Can a pawn become a queen if I still have my queen?"
    a: "Yes. When it reaches the last rank, a pawn becomes a queen, rook, bishop or knight of the same color, your choice, even if you still have your original queen. It cannot become a king."
---

<p class="resposta"><strong>Castling, en passant and promotion are the 3 special rules of chess: in castling the king moves 2 squares and the rook crosses over to its other side, in en passant a pawn captures another pawn that has just moved 2 squares, and in promotion a pawn that reaches the last rank becomes another piece.</strong> Each rule has precise conditions, and nearly every argument between beginners comes from the cases where the rule does not apply.</p>

In my years teaching chess, these 3 rules cause more "you can't do that" moments than anything else. Below I explain each one with diagrams of when it works and when it does not. At the end there is a promotion challenge that catches a lot of people out.

## How does castling work in chess?

Castling is the only move in which you move 2 pieces at once: the king and a rook. It does 2 jobs in a single move. It takes the king away from the center, where it is exposed, and brings the rook into play.

1. The king moves **2 squares** toward one of the rooks.
2. The rook **jumps over the king** and lands on the square right next to it, on the other side.

There are 2 ways to castle. **Kingside castling**, also called castling short, uses the rook on the king's side and is written O-O. **Queenside castling**, or castling long, uses the rook on the queen's side and is written O-O-O.

```diagrama
fen: r1bqkb1r/pppp1ppp/2n2n2/1B2p3/4P3/5N2/PPPP1PPP/RNBQK2R w KQkq - 4 4
arrows: e1-g1, h1-f1
squares: e1, h1
caption: After 1. e4 e5 2. Nf3 Nc6 3. Bb5 Nf6, the Berlin Defense, White can play 4. O-O: the king goes from e1 to g1 and the rook from h1 to f1.
```

Queenside castling is not possible here yet, because the queen, bishop and knight still sit between the king and the a1 rook. That is why kingside castling usually comes first: there are only 2 pieces to clear on that side.

In official play, castling counts as a king move. The right habit is to move the king first and then the rook, with the same hand.

## When can you not castle?

Here is every case in which castling is illegal. Any one of them is enough to rule it out.

1. **The king has already moved** at some point in the game, even if it went back to its starting square.
2. **The rook on that side has already moved.** You may still castle with the other rook if it has never moved.
3. **There is any piece between the king and the rook**, yours or your opponent's.
4. **The king is in check.** You cannot escape a check by castling.
5. **The king passes through a square attacked** by your opponent.
6. **The king lands on an attacked square**, which would mean moving into check.

Notice that every rule about attacked squares is about the king. The rook may be under attack and may cross an attacked square. In queenside castling this matters: b1 (or b8 for Black) can be attacked, because only the rook passes over it.

```diagrama
fen: 1r2k3/8/b7/8/8/8/P1PP1PPP/R3K2R w KQ - 0 1
arrows: a6-f1, b8-b1
squares: f1, b1
caption: The bishop on a6 attacks f1, the square the king would cross when castling kingside, so O-O is illegal. The black rook attacks b1, but O-O-O is legal, because the king only uses d1 and c1.
```

The check rule has a detail too. Being in check right now stops you from castling on this move only. If you block the check or capture the checking piece without moving the king or that rook, you keep the right to castle later.

## What is en passant in chess?

En passant is French for "in passing". It is a capture that only a pawn can make, against another pawn, in one specific situation.

1. An enemy pawn leaves its starting square by moving **2 squares** at once.
2. It lands **right beside** your pawn, on the same rank.
3. On the **very next move**, and only then, your pawn may capture it as if it had moved just 1 square.

Your pawn moves to the square the enemy pawn skipped over, and the captured pawn is removed. It is the only capture in chess where the capturing piece does not land on the captured piece's square.

```diagrama
fen: rnbqkb1r/ppp1pppp/5n2/3pP3/8/8/PPPP1PPP/RNBQKBNR w KQkq d6 0 3
arrows: e5-d6
squares: d5, d6
caption: After 1. e4 Nf6 2. e5 d5, the black pawn moved 2 squares and stopped next to the pawn on e5. White can play 3. exd6 en passant, and the d5 pawn is removed.
```

This opening is the Alekhine Defense, and the en passant capture on d6 is a real option in this line. En passant is never compulsory, unless it happens to be the only legal move in the position, which is rare.

## When is en passant not allowed?

These are the cases that start the most arguments.

- **Wait one move and the chance is gone.** If you play anything else, you can no longer take that pawn en passant.
- **The pawn must have moved 2 squares in one go.** A pawn that moved 1 square and then 1 more cannot be taken en passant.
- **Only a pawn can capture, and only a pawn can be captured.** No other piece takes or is taken en passant.
- **Your pawn must be on its 5th rank** (the 4th for Black). That is the only rank where it can stand beside a pawn that just moved 2 squares.

```diagrama
fen: rn1qkb1r/ppp1pppp/5n2/3pPb2/3P4/8/PPP2PPP/RNBQKBNR w KQkq - 1 4
squares: d5, e5
caption: The same opening, but White played 3. d4 and Black 3... Bf5. Now exd6 is illegal: the en passant right only existed on the previous move.
```

## How does pawn promotion work?

When a pawn reaches the last rank (the 8th for White, the 1st for Black), it must be exchanged for another piece of the same color. The move is only complete once the new piece is on the board.

You are free to choose a **queen, rook, bishop or knight**. It cannot become a king, and it cannot stay a pawn. The choice does not depend on which pieces you have lost: you can have 2 queens or even more at the same time.

Almost always the choice is a queen, the strongest piece. In notation, promotion is shown with an equals sign: e8=Q means the pawn reached e8 and became a queen.

### What is underpromotion?

Underpromotion means promoting to anything other than a queen. It looks wasteful, but there are 2 situations where it is the best move: when a knight gives a check that a queen would not, and when a queen would stalemate the enemy king.

```diagrama
fen: 6br/5Ppk/7p/5P2/8/8/8/2K5 w - - 0 1
arrows: f7-f8
squares: f8, h7
caption: With f8=N, the new knight checks the king on h7. Black's own pieces fill g8, h8, g7 and h6, and g6 is covered: it is checkmate. With f8=Q there would not even be a check.
```

A knight reaches squares a queen cannot, so in some positions only the knight does the job. It is the same L-shaped jump that makes the knight the piece of the [fork](/en/blog/chess-fork).

## The 3 rules side by side

| Rule | Who does it | When it is allowed | When it is not |
|---|---|---|---|
| Castling | King and rook | Neither has moved, path is clear | King in check, crossing or landing on an attacked square |
| En passant | Pawn only | The move right after the neighboring pawn's 2-square advance | After any other move |
| Promotion | Pawn only | On reaching the last rank | Never a king, never stays a pawn |

## Challenge: White to play and win

The white pawn is 1 square from promoting. The natural move only draws. Find the winning move before you read the solution.

```diagrama
fen: 8/5P1k/5K2/8/8/8/8/8 w - - 0 1
squares: f7
caption: White to play and win. Watch out for the automatic move.
```

**Solution:** if White plays 1. f8=Q, the black king is not in check and has no free square: that is stalemate, and the game is drawn.

The right move is **1. f8=R**. The rook does not cover the diagonal the queen would, so the black king gets the h6 square. After 1... Kh6, Black's only move, White plays 2. Rh8#.

```diagrama
fen: 7R/8/5K1k/8/8/8/8/8 b - - 2 2
arrows: h8-h6
squares: h6
caption: After 1. f8=R Kh6 2. Rh8#, the rook checks down the h-file and the white king covers g5, g6 and g7. It is mate.
```

That is the practical reason to know underpromotion: in endings with little material left, a queen can take away every square from the enemy king without giving check.

## How to practice the special rules

The best way to lock these rules in is to play and look for them on purpose. Before castling, run through the 6 conditions. When an enemy pawn moves 2 squares next to yours, ask whether en passant is good right now. And every time you promote, check that a queen does not leave the enemy king without moves.

On the AJAX app at [app.ajaxclube.com.br](https://app.ajaxclube.com.br), games against the AI are a good place to do this, with no hurry and no arguments about the rules. If you are still unsure about a basic piece move, see [how chess pieces move](/en/blog/how-chess-pieces-move), and for the full path from setting up the board, read [How to play chess](/en/blog/how-to-play-chess).
