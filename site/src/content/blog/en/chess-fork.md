---
title: "Fork in chess: how to attack 2 pieces at once"
description: "What a fork is in chess, knight, pawn and queen forks, how to spot your opponent's fork in time, and a challenge to practice."
lang: en
key: garfo
slug: chess-fork
category: taticas-e-treino
date: 2026-12-26
pillar: false
coverFen: "r3k3/2N5/8/8/8/8/5PPP/6K1 b - - 0 1"
coverSquares: ["c7"]
tags: ["tactics", "fork", "knight"]
faq:
  - q: "What is a fork in chess?"
    a: "A fork is a move where one piece attacks 2 or more of your opponent's pieces at the same time. They can only save one, so you win the other."
  - q: "Which piece forks the most?"
    a: "The knight. It jumps over other pieces and attacks in directions no other piece covers, which is why knight forks are the most common in real games."
  - q: "What is a royal fork?"
    a: "A knight fork that attacks the king and the queen at the same time. The king has to get out of check, and the queen is lost."
  - q: "Can a pawn fork?"
    a: "Yes. A pawn attacks the 2 diagonal squares in front of it. If there is an enemy piece on each one, that is a fork, and the pawn is worth less than either piece."
---

<p class="resposta"><strong>A fork is a move where one piece attacks 2 of your opponent's pieces at the same time.</strong> They can only save one, so you win the other. It is the most common tactic in chess, and the knight is the piece that forks most often.</p>

In lessons, the fork is almost always the first tactic students learn to use. It is also the first one they learn to fear, because a single knight move can turn a whole game around. In this guide you will see the 3 forks that come up most, how to spot your opponent's fork before it happens, and a challenge to practice.

## How does a fork work?

Every fork follows the same recipe: one of your pieces goes to a square where it attacks 2 targets. Your opponent has 1 move to answer and cannot fix both problems at once.

A fork gets even stronger when one of the targets is the king. Then your opponent has no choice: they must get out of check, and you capture the other piece on the next move.

## Knight fork: the most dangerous

The knight moves in an L shape and jumps over other pieces. That makes it the perfect forking piece: it hits squares no other piece covers in the same way, and its arrival is hard to see coming.

```diagrama
fen: r3k3/2N5/8/8/8/8/5PPP/6K1 b - - 0 1
arrows: c7-e8, c7-a8
squares: c7
caption: The knight on c7 checks the king and attacks the rook on a8. Black moves the king and loses the rook.
```

When a knight attacks the king and the queen at once, it is called a **royal fork**. When it hits king, queen and rook, some coaches call it a **family fork**, because it catches the whole family.

## Pawn fork: the cheapest

A pawn attacks the 2 diagonal squares in front of it. If there is an enemy piece on each one, the pawn forks them. Since the pawn is the least valuable piece, any trade after that is a profit for you.

```diagrama
fen: 4k3/8/2n1b3/3P4/8/8/8/4K3 b - - 0 1
arrows: d5-c6, d5-e6
squares: d5
caption: The pawn on d5 attacks the knight on c6 and the bishop on e6. One of them will fall.
```

This fork shows up a lot in the opening, when Black's pieces end up side by side in front of White's pawns.

## Queen fork: attacking in 2 directions

The queen moves in straight lines and diagonals, so it can attack in up to 8 directions. The most common queen fork combines a check with an attack on a loose piece, one that no other piece defends.

```diagrama
fen: 4k3/8/8/8/Q6n/8/5PPP/6K1 b - - 0 1
arrows: a4-e8, a4-h4
squares: a4
caption: The queen on a4 gives check on the diagonal and attacks the loose knight on h4.
```

## Which pieces can fork?

Any piece can fork, but each one does it its own way.

| Piece | How it hits 2 targets | When it shows up most |
|---|---|---|
| Knight | Jumping to a square that touches both targets | Middlegame, against king and queen |
| Pawn | Through its 2 forward diagonals | Opening, against pieces side by side |
| Queen | On a line and a diagonal at once | Against loose pieces and an exposed king |
| Bishop | Through the 2 diagonals crossing its square | Against rooks and a king left on those diagonals |
| Rook | Along the file and the rank | Endgames, against pieces on the same rank |
| King | On the squares around it | Endgames, against nearby pawns and pieces |

## How to spot your opponent's fork

Most forks beginners walk into could be avoided with one question before every move: **which squares can my opponent's knight reach next move?** If one of those squares touches 2 of your pieces, or your king and a piece, you are 1 move away from being forked.

Three habits help a lot:

1. **Watch out for king and queen on the same square color.** A knight always attacks squares of the opposite color to the one it stands on, so a king and queen on the same color are the perfect target.
2. **Don't leave pieces loose.** An undefended piece is the ideal second target for any fork.
3. **Look at the checking squares.** Every check your opponent can give is a forking chance for them.

## Challenge: White to play and win

Now it's your turn. White has a move that wins Black's queen. Try to find it before reading the solution.

```diagrama
fen: 3q3k/6pp/8/4N3/8/8/5PPP/6K1 w - - 0 1
squares: e5
caption: White to play and win material.
```

**Solution:** 1. Nf7+. The knight checks the king on h8 and attacks the queen on d8 at the same time. After 1... Kg8, White plays 2. Nxd8 and is a queen up.

```diagrama
fen: 3q3k/5Npp/8/8/8/8/5PPP/6K1 b - - 0 1
arrows: f7-h8, f7-d8
squares: f7
caption: After Nf7+, the king has to get out of check and the queen falls.
```

Notice the recipe: Black's king and queen were both in reach of the same square, f7, and no black piece guarded that square.

## How to practice forks

The fork is a pattern you learn to recognize: the more positions you see, the faster you spot it. Solving a few fork challenges every day pays off more than one long session a week. In the AJAX app, the daily challenge and the tactics path bring positions like these, and the review of your own games shows the forks you played, the ones you walked into and the ones you missed.

The fork is one of the 10 patterns in the guide [Chess tactics: the 10 patterns that decide most games](/en/blog/chess-tactics), which shows each one with an example and a challenge.
