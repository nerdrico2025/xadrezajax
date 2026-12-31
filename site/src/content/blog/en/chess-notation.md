---
title: "Chess notation: how to read and write down a game"
description: "How chess notation works: square names, piece letters, captures, check, castling, promotion, the ! and ? symbols and a short annotated game to practise on."
lang: en
key: notacao
slug: chess-notation
category: primeiros-passos
date: 2027-01-09
pillar: false
fromClub: false
coverFen: "r1bqkb1r/pp3ppp/2n1pn2/2pp4/3P4/2PBPN2/PP3PPP/RNBQK2R w KQkq - 1 6"
coverSquares: ["b1", "f3", "d2"]
tags: ["chess notation", "chess rules", "beginners", "algebraic notation"]
faq:
  - q: "How do you read chess notation?"
    a: "Each move shows the piece letter and the square it lands on. Nf3 means knight to f3. Pawn moves have no letter: e4 is the pawn going to e4. An x marks a capture, + is check and # is mate."
  - q: "What are the piece letters in chess notation?"
    a: "K is the king, Q the queen, R the rook, B the bishop and N the knight. The pawn has no letter. Other languages use other letters, for example R, D, T, B and C in Portuguese."
  - q: "What do O-O and O-O-O mean?"
    a: "O-O is kingside castling, with the rook on the king's side. O-O-O is queenside castling, with the rook on the queen's side. Many books and scoresheets write them with zeros, 0-0 and 0-0-0, and they mean the same."
  - q: "What do ! and ? mean in a chess game?"
    a: "They are comments on a move. ! is a good move and !! a brilliant one. ? is a mistake and ?? a blunder. !? is an interesting move and ?! a dubious one."
---

<p class="resposta"><strong>Chess notation writes each move as the piece letter plus the square it lands on: Nf3 means "knight to f3" and e4 means "pawn to e4".</strong> A few symbols complete the move: x for a capture, + for check, # for mate, O-O for castling and = for promotion. With these you can read any book, any game on this blog, and write down your own games.</p>

The system used today is called algebraic notation. This guide covers the square names, the piece letters in English, Portuguese and Spanish, every symbol you will meet in a game score, and a short annotated game to practise reading.

## What are the squares called?

The board has 8 files, **a** to **h**, and 8 ranks, **1** to **8**. Each square is named by its file letter and rank number, always from White's point of view. White starts on ranks 1 and 2, Black on ranks 7 and 8.

```diagrama
fen: 4k3/8/8/8/8/8/8/4K3 w - - 0 1
squares: a1, h1, e4, a8, h8
caption: a1 is White's bottom left corner and h8 the opposite corner. The white king starts on e1 and the black king on e8. The marked square in the center is e4.
```

A quick check that the board is set up right: h1, the corner on White's right, is always a light square. If the board is turned the wrong way, the square names will not match the notation.

## What are the piece letters?

Each piece has a capital letter, and the letter depends on the language. The pawn is the only piece with no letter in all of them.

| Piece | English | Portuguese | Spanish |
|---|---|---|---|
| King | K | R (Rei) | R (Rey) |
| Queen | Q | D (Dama) | D (Dama) |
| Rook | R | T (Torre) | T (Torre) |
| Bishop | B | B (Bispo) | A (Alfil) |
| Knight | N | C (Cavalo) | C (Caballo) |
| Pawn | no letter | no letter | no letter |

The knight is N because K is already taken by the king. Chess software and the PGN format always use the English letters. Older English books use descriptive notation, where 1. e4 is written 1. P-K4, but almost everything published now is algebraic.

## How do you write a move?

A normal move has 2 parts: the piece letter and the square it goes to. The starting square is left out, because almost always only one piece of that type can reach that square.

1. **Bc4**: the bishop goes to c4.
2. **e4**: the pawn goes to e4. No letter means a pawn.
3. **Qh5**: the queen goes to h5.

Moves are numbered in pairs. "1. e4 e5" means White played e4 and Black answered e5. When a line starts with a Black move, the number takes an ellipsis: "4... Qg5" is Black's 4th move.

## How do you write captures, check and mate?

A capture puts an **x** between the piece and the square. For a pawn capture, the file the pawn came from takes the place of the letter: exd5 means the e-pawn captured on d5.

A **+** at the end of the move marks check, and **#** marks checkmate. Some publications use ++ for mate, but # is the usual sign.

```diagrama
fen: rnbqk1nr/ppp1bppp/3p4/4p3/2B1P3/5N2/PPPP1PPP/RNBQK2R w KQkq - 2 4
arrows: c4-f7
squares: c4, f7
caption: After 1. e4 e5 2. Nf3 d6 3. Bc4 Be7, the move Bxf7+ reads: the bishop captures on f7 with check. It is here only as a notation example.
```

## How do you write castling and promotion?

Kingside castling is **O-O** and queenside castling is **O-O-O**. On tournament scoresheets many players write them with zeros, 0-0 and 0-0-0, and both forms are accepted.

Promotion uses an equals sign and the new piece. **e8=Q** means the pawn reached e8 and became a queen, and **g8=Q+** means the new queen gives check straight away. The full rules for both moves are in [castling, en passant and promotion](/en/blog/castling-en-passant-promotion).

## What if 2 pieces can reach the same square?

Sometimes 2 identical pieces can go to the same square. Then you add the file the piece came from, right after the letter. If both pieces are on the same file, you use the rank instead.

```diagrama
fen: r1bqkb1r/pp3ppp/2n1pn2/2pp4/3P4/2PBPN2/PP3PPP/RNBQK2R w KQkq - 1 6
arrows: b1-d2, f3-d2
squares: d2
caption: Both white knights can go to d2. Nbd2 is the knight from b1, Nfd2 the one from f3. Writing just Nd2 would be ambiguous.
```

The same goes for rooks. With rooks on a1 and f1, you write Rad1 or Rfd1. With rooks on e1 and e3, both on the e-file, you write R1e2 or R3e2.

## What do ! and ? mean?

After a move, the annotator can add a symbol with their opinion of it. These symbols are not part of the move, they are a comment.

| Symbol | Meaning |
|---|---|
| ! | Good move |
| !! | Brilliant move, hard to find |
| ? | Mistake |
| ?? | Blunder, usually losing |
| !? | Interesting move, worth trying |
| ?! | Dubious move |

The result comes at the end of the game: **1-0** when White wins, **0-1** when Black wins and **½-½** for a draw.

## A short game to practise reading

This sequence is a well-known trap, the Blackburne Shilling Gambit. It is short, uses almost every symbol in this guide and shows how one greedy move can decide everything.

**1. e4 e5 2. Nf3 Nc6 3. Bc4 Nd4?! 4. Nxe5? Qg5! 5. Nxf7?? Qxg2 6. Rf1 Qxe4+ 7. Be2 Nf3# 0-1**

Reading it move by move: on move 3 Black leaves the e5 pawn undefended, which is dubious. White takes with 4. Nxe5?, and Black replies 4... Qg5!, hitting the knight and the g2 pawn at the same time.

```diagrama
fen: r1b1kbnr/pppp1ppp/8/4N1q1/2BnP3/8/PPPP1PPP/RNBQK2R w KQkq - 1 5
arrows: g5-g2, g5-e5
squares: g5
caption: After 4... Qg5, the black queen attacks the e5 knight and the g2 pawn. White chooses 5. Nxf7??, which hits the queen and the h8 rook but forgets about its own king.
```

After 5... Qxg2, the h1 rook is attacked and White saves it with 6. Rf1. Then comes 6... Qxe4+, a capture with check, and 7. Be2 blocks it. The last move is 7... Nf3#.

```diagrama
fen: r1b1kbnr/pppp1Npp/8/8/4q3/5n2/PPPPBP1P/RNBQKR2 w Qkq - 2 8
arrows: f3-e1, e4-e2
squares: e1, f3
caption: Final position. The knight on f3 gives check. The bishop on e2 cannot take it because it is pinned by the queen on e4, and the king has no free square: it is mate.
```

The bishop held in place by the queen is a [pin](/en/blog/pin-and-skewer), the subject of another guide on this blog.

## Challenge: give mate and write it correctly

White mates in 1. Find the move and write it down the right way.

```diagrama
fen: 6rk/6pp/3N4/q3N3/8/8/5PPP/6K1 w - - 0 1
squares: d6, e5, f7
caption: White to play and mate in 1. Watch the notation.
```

**Solution:** the knight goes to f7 and gives a smothered mate, because the black king is boxed in by its own pieces. Both knights can reach f7, so "Nf7#" is not enough. The correct answer is **1. Nef7#** or **1. Ndf7#**: both moves are mate.

```diagrama
fen: 6rk/5Npp/3N4/q7/8/8/5PPP/6K1 b - - 1 1
arrows: f7-h8
squares: f7, h8
caption: After 1. Nef7#, the knight checks the king on h8. g8, g7 and h7 hold Black's own pieces, and no black piece can reach f7.
```

## How to practise notation

The fastest way to learn is to play through games with a board next to you, move by move, as with the game above. Then write down your own slow games on paper, even casual ones. Soon you will read "Nbd2" without thinking.

In the AJAX app at [app.ajaxclube.com.br](https://app.ajaxclube.com.br), your games are saved with every move recorded, and the game analysis explains where the mistake was. If you are still learning how the pieces move, start with [How to play chess](/en/blog/how-to-play-chess).
