---
title: "Chess tactics: the 10 patterns that decide most games"
description: "The 10 chess tactics that decide most games, from the fork to the back-rank mate, each with an example, a solved challenge and a simple way to train."
lang: en
key: taticas
slug: chess-tactics
category: taticas-e-treino
date: 2026-12-26
pillar: true
fromClub: false
coverFen: "8/6pp/2q3k1/4N3/8/8/5PPP/6K1 b - - 0 1"
coverSquares: ["e5", "g6", "c6"]
tags: ["tactics", "training", "combinations", "chess challenges", "tactical patterns"]
faq:
  - q: "What are tactics in chess?"
    a: "Tactics are single moves or short sequences that win material or give mate by exploiting a concrete weakness in the opponent's position, such as an undefended piece or a king with no escape squares."
  - q: "What are the most important chess tactics?"
    a: "The patterns that decide most games are the fork, the pin, the skewer, the discovered attack, the double check, removing the defender, deflection, decoy, the back-rank mate and overloading."
  - q: "What is the difference between tactics and strategy in chess?"
    a: "Strategy is the long-term plan, such as improving your pieces or targeting a weakness. Tactics are the concrete blows of a few moves that win material or decide the game right now."
  - q: "How many chess challenges should I solve a day?"
    a: "Between 5 and 10 challenges a day, solved calmly and calculated to the end, do more for you than dozens of challenges solved by guessing."
  - q: "How do I spot tactics during a game?"
    a: "Before every move, look at checks first, then captures, then threats, for both sides. Most tactics start with one of those 3 kinds of move."
---

<p class="resposta"><strong>Chess tactics are short, forcing blows that win material or give mate by exploiting a concrete weakness in the opponent's position.</strong> The 10 patterns that decide most games are the fork, the pin, the skewer, the discovered attack, the double check, removing the defender, deflection, decoy, the back-rank mate and overloading. Once you recognize these 10 shapes on the board, you start winning games that used to end in a draw or a loss.</p>

This guide covers each pattern with a short definition, a diagram that shows the idea and, for most of them, a challenge for you to solve with the answer explained right after it. At the end you will find a table that sums up all 10 patterns and a simple routine for training tactics every day.

## What are tactics in chess?

A tactic is a move, or a short sequence of moves, that forces your opponent to choose between 2 bad options. It almost always grows out of a flaw in the position: a loose piece, a king with no escape squares, 2 pieces on the same line, or a piece with too many jobs.

In my years teaching chess, I have seen that the students who improve fastest are not the ones who memorize the most openings. They are the ones who learn to see those flaws. That is why I always start with patterns: they repeat across thousands of games and only change their place on the board.

### What is the difference between tactics and strategy?

Strategy answers the question "what is my plan?". Tactics answer the question "what happens right now, over the next 2 or 3 moves?". A good strategic plan usually creates the conditions for a tactic, but it is the tactic that wins the piece or delivers mate.

## 1. What is a fork?

A **fork** is a move where one piece attacks 2 enemy pieces at the same time. Your opponent can only save one, so you win the other. The knight is the great forking piece, because it attacks in directions that no other piece covers.

```diagrama
fen: 8/6pp/2q3k1/4N3/8/8/5PPP/6K1 b - - 0 1
arrows: e5-g6, e5-c6
squares: e5
caption: The knight jumped from d3 to e5, checking the king on g6 and attacking the queen on c6. The king has to move and the queen falls.
```

Here Ne5+ works because no black piece covers e5 and because the king and queen are both one knight jump away from the same square. Forks come in many forms, with pawns, queens and even the king, and I cover all of them in the [complete guide to the chess fork](/en/blog/chess-fork), which also has a challenge on that theme alone.

## 2. What is a pin?

A **pin** is when your piece attacks an enemy piece that cannot move away, because a more valuable piece stands behind it. If the piece behind is the king, it is an absolute pin: the pinned piece cannot move at all, because the move would be illegal.

```diagrama
fen: 4k3/pp3ppp/2n5/1B6/8/8/5PPP/6K1 b - - 0 1
arrows: b5-e8
squares: c6
caption: The bishop on b5 pins the knight on c6 to the king on e8. The knight has no legal move.
```

When the piece behind is the queen or a rook, it is a relative pin. The pinned piece may move, but then you take the bigger piece behind it. Pins have their own guide, together with skewers: [Pin and skewer](/en/blog/pin-and-skewer).

### Challenge: White to play and win

White has a move that wins the black queen. Look for a diagonal where the queen and the king are lined up.

```diagrama
fen: 7k/pp4qp/6p1/8/8/2P5/5BPP/6K1 w - - 0 1
squares: f2
caption: White to play and win the queen.
```

**Solution:** 1. Bd4. The bishop steps onto the long diagonal from d4 to h8 and pins the queen on g7 to the king. The queen can only move along that diagonal, and every square it can reach is covered by the bishop. Black's best is 1... Qxd4+ 2. cxd4, giving up the queen for a bishop. The pawn on c3 is the detail that makes it work: it guards d4.

## 3. What is a skewer?

A **skewer** is a pin in reverse. The more valuable piece is in front and the less valuable one is behind. When the front piece steps out of the attack, you capture the one behind it. The strongest skewers start with a check, because the king is forced to move.

```diagrama
fen: 6r1/8/4k3/8/2B5/8/5PPP/6K1 b - - 0 1
arrows: c4-g8
squares: e6, g8
caption: The bishop went from e2 to c4 with check. The king on e6 has to leave the diagonal, and the bishop takes the rook on g8.
```

Notice that the black king cannot run to d5 or f7, because those squares are still on the same diagonal. Any king move leaves the rook on g8 hanging. Rooks and queens skewer too, mostly along open files and ranks in the endgame.

## 4. What is a discovered attack?

A **discovered attack** happens when you move one piece out of the way and uncover an attack by another piece standing behind it. If the uncovered attack hits the king, it is a **discovered check**. The danger is that the piece that moved is free to do whatever it wants, captures included.

```diagrama
fen: r3k3/5ppp/8/8/4B3/8/5PPP/4R1K1 w - - 0 1
arrows: e4-a8, e1-e8
squares: e4
caption: The bishop on e4 blocks the rook's file. With Bxa8+, it takes the black rook and the rook on e1 gives a discovered check.
```

### Challenge: White to play and win

The white queen on d1 and the black queen on d8 share the same file. Only one white piece stands between them.

```diagrama
fen: 2bq2k1/pp3ppp/8/8/8/3B4/PP3PPP/3Q2K1 w - - 0 1
squares: d3
caption: White to play and win the queen.
```

**Solution:** 1. Bxh7+. The bishop leaves the d-file with check and grabs a pawn on the way. Black has to deal with the king and has no time to save the queen. After 1... Kxh7 2. Qxd8, White has given a bishop and won a queen and a pawn. The check is the key: without it, Black would simply move the queen off the file.

## 5. What is a double check?

A **double check** is a discovered attack in which both pieces give check at once: the one that moved and the one it uncovered. It is the most forcing move in chess, because no capture or block can answer 2 checks at the same time. The only defense is a king move.

```diagrama
fen: 7k/5N1p/4q3/8/8/8/1B6/6K1 b - - 0 1
arrows: f7-h8, b2-h8
squares: h8
caption: The knight jumped from e5 to f7 with check and opened the bishop's diagonal from b2. The queen on e6 would like to take the knight, but in a double check only the king can move.
```

### Challenge: White to play and mate in 1

The black king is boxed in by its own pieces. Find the move that gives 2 checks at once.

```diagrama
fen: 3qkb2/3p1p2/3P4/8/4N3/8/5PPP/4R1K1 w - - 0 1
squares: e4
caption: White to play and mate in 1.
```

**Solution:** 1. Nf6#. The knight checks from f6 and opens the e-file for the rook, which checks as well. The king has nowhere to go: d8, f8, d7 and f7 are taken by black pieces, and e7 is covered by the rook and the pawn on d6. Compare it with 1. Ng5+: that is only a discovered check, and Black defends by putting the queen or the bishop on e7.

## 6. What is removing the defender?

**Removing the defender**, also called removal of the guard, means capturing or trading off the piece that protects an important target. Once the defender is gone, the target is left without protection. The target can be a piece or a mating square.

```diagrama
fen: 5rk1/5pp1/5n2/6B1/8/3B3Q/5PPP/6K1 w - - 0 1
arrows: g5-f6, f6-h7
squares: f6, h7
caption: The knight on f6 is the only defender of h7. After 1. Bxf6 gxf6, the queen lands on h7 with mate, backed by the bishop on d3.
```

If White played Qh7+ straight away, the knight would just take the queen. That is why the first move removes the defender, and only then does White hit the target.

### Challenge: White to play and win

The black bishop on e5 is attacked by the rook. It has only 1 defender.

```diagrama
fen: 8/pp1k1ppp/2n5/1B2b3/8/8/PP3PPP/4R1K1 w - - 0 1
squares: c6, e5
caption: White to play and win a piece.
```

**Solution:** 1. Bxc6+. The bishop captures the knight, which was the only defender of e5, and gives check too. After 1... Kxc6 or 1... bxc6, White plays 2. Rxe5 and is a piece up. If Black guards the bishop with the king, 1... Kd6, White plays 2. Bxb7 and is still a piece up. The check matters: it takes away the tempo Black would need to save the bishop.

## 7. What is a deflection?

A **deflection** forces an enemy piece away from the square or line it is guarding. It usually comes with a check or an offer the opponent cannot refuse. The defender leaves, and the square it was guarding is now free.

```diagrama
fen: 8/5Pk1/4K3/8/8/8/8/r6R w - - 0 1
arrows: h1-h7
squares: g7, f8
caption: The king on g7 guards the queening square f8. With Rh7+, White drives it away: after Kxh7, the pawn promotes with f8=Q.
```

### Challenge: White to play and win

The white pawn on e7 is one step from becoming a queen. The black rook on e8 is the only piece stopping it.

```diagrama
fen: 4r3/4P1pk/7p/2B5/8/8/5PPP/3R2K1 w - - 0 1
squares: e8
caption: White to play and win the rook or make a new queen.
```

**Solution:** 1. Rd8. The rook attacks the black rook and offers itself. After 1... Rxd8, the pawn captures and promotes: 2. exd8=Q. After 1... Rxe7, the bishop on c5 takes back with 2. Bxe7 and White is a rook up. If the black rook runs along the 8th rank, the pawn promotes on e8, and if the rook takes the new queen, the rook on d8 takes back. In every line the black rook is deflected from e8.

## 8. What is a decoy?

A **decoy** is the mirror image of deflection. Instead of pulling a piece off a square, you lure a piece, usually the king, onto a bad square, often by offering material. On its new square it walks into a fork, a skewer or a mate.

```diagrama
fen: 4r2k/6pp/7N/3Q4/8/8/5PPP/6K1 w - - 0 1
arrows: d5-g8
squares: g8
caption: With Qg8+, the queen decoys the rook to g8, because the king cannot take a queen guarded by the knight. After Rxg8, Nf7 is a smothered mate.
```

This is the famous smothered mate combination known as Philidor's Legacy. The king is trapped by its own pieces, and the knight delivers mate on its own.

### Challenge: White to play and win

The white knight wants to reach f7, where it would attack the king and the black queen. Right now, though, the black king guards f7.

```diagrama
fen: 3q1bk1/5pp1/8/4N3/8/8/5PP1/6KR w - - 0 1
squares: h8, f7
caption: White to play and win the queen.
```

**Solution:** 1. Rh8+. The rook offers itself with check, and Black's only move is 1... Kxh8. Now the king sits on h8, away from f7, and the fork follows: 2. Nxf7+. After 2... Kg8 or 2... Kh7, White plays 3. Nxd8 and has traded a rook for a queen and a pawn. Without the decoy, 1. Nxf7 fails because the king simply takes the knight.

## 9. What is a back-rank mate?

A **back-rank mate** is a mate by a rook or queen on the last rank, when the king is stuck behind its own pawns. It is one of the most common mates at every level, because it comes from a simple oversight: leaving the king with no escape square.

```diagrama
fen: 6k1/5ppp/8/8/8/8/5PPP/3R2K1 w - - 0 1
arrows: d1-d8
squares: d8
caption: The pawns on f7, g7 and h7 lock in their own king. Rd8 is mate.
```

The simplest defense is to make "luft", a breathing square for the king, by pushing one of the pawns in front of it, such as h6 or g6, when there is time. The back-rank mate will also get its own guide on this blog.

### Challenge: White to play and mate in 2

The black rook on c8 is the only piece guarding the 8th rank. The black queen on d7 defends it.

```diagrama
fen: 2r3k1/3q1ppp/8/8/8/8/2Q2PPP/2R3K1 w - - 0 1
squares: c8
caption: White to play and mate in 2.
```

**Solution:** 1. Qxc8+. The white queen gives itself up and removes the rook that was guarding the back rank. After 1... Qxc8, the white rook comes in with 2. Rxc8#. If Black tries to block with 1... Qd8 or 1... Qe8, the white queen takes with mate: 2. Qxd8# or 2. Qxe8#. The rook on c1, lined up behind the queen, is what makes the combination work.

## 10. What is overloading?

**Overloading** happens when an enemy piece has 2 defensive jobs at the same time. You attack one of the jobs, and when the piece takes care of it, it abandons the other.

```diagrama
fen: 6k1/6pp/4p3/3n1b2/2B4N/8/5PPP/6K1 w - - 0 1
arrows: c4-d5, h4-f5
squares: e6
caption: The pawn on e6 alone defends the knight on d5 and the bishop on f5. After 1. Bxd5 exd5, the knight takes on f5.
```

### Challenge: White to play and win

The black rook on d8 defends the bishop on d6 and also guards e8.

```diagrama
fen: 3r2k1/5ppp/3b4/8/8/8/5PPP/3RR1K1 w - - 0 1
squares: d8
caption: White to play and win.
```

**Solution:** 1. Rxd6. If 1... Rxd6, the black rook has left the back rank, and 2. Re8# is a back-rank mate. If Black does not recapture, they are simply a bishop down. Compare it with 1. Re8+ straight away: the rook on d8 answers Rxe8 and nothing is left. This challenge combines 2 patterns, overloading and the back-rank mate, which is very common in real games.

## What are the 10 tactical patterns at a glance?

| Pattern | What it does | Piece that uses it most |
|---|---|---|
| Fork | Attacks 2 targets at once | Knight |
| Pin | Freezes a piece in front of a more valuable one | Bishop |
| Skewer | Attacks the front piece to win the one behind | Rook and bishop |
| Discovered attack | Moves one piece to uncover another's attack | Bishop and knight, in front of a rook or queen |
| Double check | Gives 2 checks at the same time | Knight, with a rook or bishop |
| Removing the defender | Captures whatever guards the target | Bishop and rook |
| Deflection | Drives a defender off the square it guards | Rook |
| Decoy | Lures the king or a piece onto a bad square | Queen and rook, with a sacrifice |
| Back-rank mate | Mates a king stuck behind its pawns | Rook and queen |
| Overloading | Exploits a piece with 2 jobs | Rook and queen |

Many combinations join 2 or 3 of these patterns. A decoy sets up a fork, removing the defender sets up a back-rank mate, and so on. The better you know each pattern on its own, the faster you see the whole combination.

## How do you train chess tactics?

Tactics are learned by repeating patterns. The goal is not to memorize solutions but to train your eye to recognize the shape before you even calculate. This is the routine I use with my students:

1. **Solve a few challenges every day.** Between 5 and 10 challenges a day do more for you than 50 at once on the weekend.
2. **Calculate to the end before you move.** Write down or say out loud the full line, including your opponent's best defense. Guessing the first move right does not count.
3. **Look at checks, captures and threats, in that order.** In every position, list all the checks first, then all the captures, then the threats. Most tactics are on that list.
4. **Ask the same question for your opponent.** Before each move in a game, look for the checks, captures and threats they will have after your move.
5. **Review your own mistakes.** The tactics you missed in your own games teach you more than any book, because they show exactly which patterns you do not see yet.

### Which signs tell you a tactic is there?

A few signs show up before almost every tactic. When you notice one, stop and look harder:

- an undefended enemy piece;
- an enemy king with no escape squares or few defenders around it;
- 2 enemy pieces on the same rank, file or diagonal;
- 2 enemy pieces one knight jump away from the same square;
- an enemy piece defending 2 things at once.

## Where to practice

The simplest approach joins both halves of training: challenges every day and a review of your own games. In the [Clube de Xadrez AJAX app](https://app.ajaxclube.com.br), the daily challenge and the training path bring positions with these 10 patterns, and the game analysis points to the move where the tactic was available and saves it to your "Meus erros" list so you can go over it later.

Start with the fork, the pin and the back-rank mate, which are the 3 that show up most in beginners' games. Once those 3 become automatic, the other 7 get much easier to spot.
