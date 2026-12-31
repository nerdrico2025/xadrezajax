---
title: "Back rank mate and 4 other checkmate patterns you need to know"
description: "What a back rank mate is and how to avoid it, plus the smothered mate, Anastasia's mate, the Arabian mate and Boden's mate, each with a challenge to solve."
lang: en
key: mates
slug: back-rank-mate
category: taticas-e-treino
date: 2027-01-03
pillar: false
fromClub: false
coverFen: "3Q2k1/5ppp/8/8/8/8/5PPP/6K1 b - - 0 1"
coverSquares: ["d8", "g8"]
tags: ["back rank mate", "checkmate patterns", "chess tactics", "smothered mate", "chess challenges"]
faq:
  - q: "What is a back rank mate?"
    a: "It is a checkmate by a rook or queen on the last rank, when the king is stuck behind its own pawns and has no square to escape to."
  - q: "How do you avoid a back rank mate?"
    a: "Make luft, an escape square for the king, by pushing one of the pawns in front of it, such as h3 for White or ...h6 for Black, when you have a quiet moment. Keeping a rook or the queen on guard of the back rank also helps."
  - q: "What is a smothered mate?"
    a: "It is a mate by a knight when the king is boxed in by its own pieces and has no free square. The most common picture is the king on h8, a rook on g8, pawns on g7 and h7 and a white knight landing on f7."
  - q: "What are the most common checkmate patterns?"
    a: "For beginners, the ones that come up most are the back rank mate, the smothered mate, Anastasia's mate, the Arabian mate and Boden's mate, along with the basic mates with queen and with rook."
---

<p class="resposta"><strong>A back rank mate is a checkmate by a rook or queen on the last rank, when the king is stuck behind its own pawns.</strong> It is the most common mate in beginner games. Together with the smothered mate, Anastasia's mate, the Arabian mate and Boden's mate, it makes up a set of patterns that decides a lot of games.</p>

Each pattern below comes with the final mating picture and a challenge where you find the move yourself. Try to solve it before you read the solution. If checkmate itself still feels shaky, start with the guide to [checkmate and stalemate](/en/blog/checkmate-and-stalemate).

## What is a back rank mate?

A castled king usually sits behind 3 pawns. That protects it from attacks from the front, but leaves it with no way out when a rook or queen reaches the back rank.

```diagrama
fen: 3Q2k1/5ppp/8/8/8/8/5PPP/6K1 b - - 0 1
arrows: d8-g8
squares: d8, g8
caption: The queen on d8 gives check along the 8th rank. The king cannot go to f8 or h8, which the queen also covers, and its own pawns block f7, g7 and h7.
```

The cure is luft: push a pawn in front of the king, such as h3 for White or ...h6 for Black, at a quiet moment in the game. Once the king has an escape square, the back rank is no longer a trap.

### Challenge: White to play and mate in 2

```diagrama
fen: 1q4k1/pp3ppp/8/8/4Q3/8/PP3PPP/4R1K1 w - - 0 1
squares: e4, e1
caption: White to play and mate in 2 moves.
```

**Solution:** 1. Qe8+. The queen offers itself on e8, backed up by the rook on e1. Black's queen is the only piece guarding the back rank and has to take: 1... Qxe8. Now the rook comes in with 2. Rxe8#. The b8 queen could not do both jobs at once.

## What is a smothered mate?

In a smothered mate, the king is so surrounded by its own pieces that it has no free square at all. A single knight check, which cannot be blocked, is enough.

```diagrama
fen: kr6/ppN5/8/8/8/8/5PPP/6K1 b - - 0 1
arrows: c7-a8
squares: c7, a8
caption: The knight on c7 gives mate. The king on a8 is boxed in by the rook on b8 and the pawns on a7 and b7.
```

The best-known version is in the other corner, with the king on h8 and the rook on g8. The classic queen sacrifice that leads to it, Philidor's Legacy, is shown in the [chess tactics guide](/en/blog/chess-tactics).

### Challenge: White to play and mate in 1

```diagrama
fen: 6rk/pp4pp/3N4/2q5/8/8/PP3PPP/4Q1K1 w - - 0 1
squares: d6, h8
caption: White to play and mate in 1 move.
```

**Solution:** 1. Nf7#. The knight checks the king on h8. The rook on g8 and the pawns on g7 and h7 take away every square, and no black piece can reach f7. The white queen did not even have to join in.

## What is Anastasia's mate?

Anastasia's mate brings a knight and a rook (or the queen) against a king on the h-file. The knight on e7 covers g8 and g6, the g7 pawn closes the last exit, and the rook gives check down the file.

```diagrama
fen: 5r2/4N1pk/8/7R/8/8/5PPP/6K1 b - - 0 1
arrows: h5-h7, e7-g8, e7-g6
squares: h7
caption: The rook on h5 gives mate. The knight on e7 covers g8 and g6, and the pawn on g7 belongs to the black king's own side.
```

### Challenge: White to play and mate in 2

```diagrama
fen: 1q3r1k/pp2N1pp/8/7Q/8/3R4/PP3PPP/6K1 w - - 0 1
squares: e7, h7
caption: White to play and mate in 2 moves.
```

**Solution:** 1. Qxh7+. The queen gives itself up to open the h-file. Black's only move is 1... Kxh7. Then comes 2. Rh3#, with the e7 knight covering g8 and g6. Notice that the d3 rook needed a clear 3rd rank to reach h3.

## What is the Arabian mate?

The Arabian mate is one of the oldest patterns known. The rook mates right next to the king in the corner, and the knight protects the rook and covers the square in front.

```diagrama
fen: 7k/7R/5N2/8/8/8/5PPP/6K1 b - - 0 1
arrows: h7-h8, f6-g8, f6-h7
squares: h7, f6
caption: The rook on h7 gives mate. The knight on f6 protects the rook and covers g8. The g7 square is on the rook's rank.
```

### Challenge: White to play and mate in 2

```diagrama
fen: r6k/pp1R3p/8/8/4N3/8/5PPP/6K1 w - - 0 1
squares: d7, e4
caption: White to play and mate in 2 moves.
```

**Solution:** 1. Nf6. It is not a check, but there is no defense. The knight covers g8 and h7, and the rook on the 7th rank covers g7, so the black king cannot move. The threat is 2. Rxh7#. If Black pushes the pawn with 1... h6 or 1... h5, then 2. Rh7# gives the same picture. Any other move allows 2. Rxh7#.

## What is Boden's mate?

In Boden's mate, 2 bishops on criss-crossing diagonals mate a king that has castled queenside. It is named after the English player Samuel Boden, who delivered it in a game against Schulder in London in 1853.

```diagrama
fen: 2kr4/3p4/B7/8/5B2/8/5PPP/6K1 b - - 0 1
arrows: a6-c8, f4-b8
squares: a6, f4
caption: The bishop on a6 gives check along the diagonal. The bishop on f4 covers b8 and c7, and Black's own rook and pawn block d8 and d7.
```

### Challenge: White to play and mate in 2

```diagrama
fen: 2kr3r/pp3ppp/2n5/8/5B2/5Q2/PP2BPPP/3R2K1 w - - 0 1
squares: c6, c8
caption: White to play and mate in 2 moves.
```

**Solution:** 1. Qxc6+. The queen gives itself up on c6. The king cannot go to b8, which the f4 bishop covers, or to d7, which the d1 rook covers, so Black has to play 1... bxc6. The pawn has left b7 and opened the diagonal: 2. Ba6#.

## How do you recognize each pattern?

| Mate | Attacking pieces | What to look for |
|---|---|---|
| Back rank | Rook or queen | King behind 3 pawns with no escape square |
| Smothered | Knight | King in the corner boxed in by its own pieces |
| Anastasia's | Knight and rook or queen | King on h7 with a pawn on g7 and a knight on e7 |
| Arabian | Rook and knight | King in the corner and a knight covering the square in front |
| Boden's | 2 bishops | King on c8 with the diagonals to c8 and b8 open |

In many of these mates, the decisive move is a queen sacrifice that pulls a defender out of the way. Once you know the final picture, the sacrifice that leads to it becomes much easier to find.

## Which questions should you ask before every move?

Knowing the pictures helps on both sides of the board: to give mate and to avoid getting mated. Before each move, ask these 3 questions:

1. **Does my king have an escape square?** If it sits behind 3 pawns and the opponent has a rook or queen, your back rank may be in danger.
2. **Who guards my back rank?** If it is a single piece, a sacrifice can pull it away, as in the first challenge.
3. **Is an enemy knight getting close to my king?** A knight on f7, e7 or f6 next to a boxed-in king is the warning sign of the smothered mate, Anastasia's mate and the Arabian mate.

Ask the same questions about your opponent's king. Very often the mate is already on the board and goes unnoticed because nobody looked.

## How do you train checkmate patterns?

The key is repetition until you see the picture without thinking. Set up each final position on a board, move the pieces around and see what changes. Then solve short mate in 1 and mate in 2 challenges, a few every day.

In the AJAX app ([app.ajaxclube.com.br](https://app.ajaxclube.com.br)), the daily challenge and the guided training bring positions like these, and the "Meus erros" list keeps the mates you missed in your own games so you can review them later. To see these mates next to the other tactics, the [chess tactics guide](/en/blog/chess-tactics) covers the 10 patterns that decide most games.
