---
title: "The 10 most common beginner chess mistakes and how to fix them"
description: "The beginner chess mistakes I see most when teaching: hanging pieces, early queen moves, an uncastled king, careless trades, stalemate, and how to fix each one."
lang: en
key: erros
slug: beginner-chess-mistakes
category: primeiros-passos
date: 2026-12-31
pillar: false
fromClub: true
coverFen: "r1bqkb1r/pppp1ppp/2n2n2/4p1N1/2B1P3/8/PPPP1PPP/RNBQK2R b KQkq - 5 4"
coverSquares: ["f7", "g5"]
tags: ["beginners", "chess mistakes", "chess tips", "how to get better at chess"]
faq:
  - q: "What is the most common mistake chess beginners make?"
    a: "Playing without checking what the opponent wants. Most of the pieces beginners lose fall because the opponent's last move created a threat that nobody looked at."
  - q: "Is it bad to bring your queen out early in chess?"
    a: "Most of the time, yes. An early queen becomes a target for the opponent's minor pieces and wastes moves running away, while your other pieces stay at home."
  - q: "What is stalemate in chess?"
    a: "Stalemate happens when the player to move has no legal move and their king is not in check. The game ends in a draw, even if the other side has far more material."
  - q: "How do I stop hanging pieces in chess?"
    a: "Before every move, ask what your opponent's last move threatens and check that all your pieces are defended. Then look at checks, captures and threats before you touch a piece."
---

<p class="resposta"><strong>The most common beginner chess mistakes are ignoring the opponent's threat, leaving pieces undefended and bringing the queen out too early.</strong> Close behind come not castling, pushing too many pawns, trading without counting, missing checks and captures, playing too fast, not knowing stalemate and never reviewing your games. Each one has a simple fix, and fixing only the first 3 already changes your results.</p>

In years of teaching chess, I have seen the same mistakes come up with students of every age. The list below covers the 10 I see most, each with a practical way to fix it. If you are still learning the rules, start with [How to play chess](/en/blog/how-to-play-chess) and come back here afterwards.

## 1. Ignoring your opponent's threat

This is the mistake that costs the most games. A beginner thinks only about their own plan and moves without asking why the opponent played the last move. Every move has a purpose, and very often that purpose is to attack something of yours.

```diagrama
fen: r1bqkb1r/pppp1ppp/2n2n2/4p1N1/2B1P3/8/PPPP1PPP/RNBQK2R b KQkq - 5 4
arrows: g5-f7, c4-f7
squares: f7
caption: The white knight has gone to g5. Together with the bishop on c4, it attacks the f7 pawn, which only the black king defends.
```

After 1. e4 e5 2. Nf3 Nc6 3. Bc4 Nf6 4. Ng5, a player who misses the threat plays something like 4... h6 and gets hit by 5. Nxf7, attacking the queen on d8 and the rook on h8 at once. The move that meets the threat is 4... d5, which blocks the bishop's diagonal.

**How to fix it:** before you think about your own move, always ask the same question: what does my opponent's last move threaten?

## 2. Leaving pieces undefended

A loose piece is one that none of your other pieces protects. It may not be attacked right now, but it is the perfect target for any fork or double attack. See if you can find the punishment here.

**Challenge: White to play and win a piece.**

```diagrama
fen: r1bq1rk1/ppp1b1pp/3p4/n3p3/4P3/2P1BN2/PPBQ1PPP/R4RK1 w - - 0 1
squares: a5
caption: The black knight on a5 has no defender. White to play and win material.
```

**Solution:** 1. Qd5+. The queen gives check along the d5-g8 diagonal and attacks the knight on a5 along the fifth rank. Black has only 3 replies, Kh8, Rf7 or Be6, and none of them defends the knight. Next comes 2. Qxa5.

```diagrama
fen: r1bq1rk1/ppp1b1pp/3p4/n2Qp3/4P3/2P1BN2/PPB2PPP/R4RK1 b - - 1 1
arrows: d5-g8, d5-a5
squares: d5, a5
caption: After Qd5+, Black has to deal with the check, and the loose knight on a5 falls.
```

This kind of double attack is explained in detail in the post on the [chess fork](/en/blog/chess-fork).

**How to fix it:** after you pick a move, check whether any of your pieces is left undefended. If one is, look for another move or protect it.

## 3. Bringing the queen out too early

The queen is the strongest piece, so beginners want to use it right away. The problem is that it becomes a target: every minor piece your opponent develops with an attack on the queen gains a tempo, and you spend moves just saving her.

```diagrama
fen: r1bqkbnr/pppp1ppp/2n5/8/3QP3/8/PPP2PPP/RNB1KBNR w KQkq - 1 4
arrows: c6-d4
squares: d4
caption: After 1. e4 e5 2. d4 exd4 3. Qxd4 Nc6, the black knight develops with an attack on the queen. White has to move the queen again.
```

**How to fix it:** develop knights and bishops first. The queen usually joins the game once the minor pieces are out and the king is safe. The guide to [chess openings for beginners](/en/blog/chess-openings-for-beginners) shows these principles with examples.

## 4. Leaving the king in the center

With my students, castling is the move that keeps getting postponed. A king in the center is exposed once the central files open, and the opponent's rooks arrive quickly.

```diagrama
fen: rnbqkbnr/1pp2ppp/p2p4/8/2B5/2N2N2/PPP2PPP/R1BQR1K1 b kq - 1 7
arrows: e1-e8, c4-f7
squares: e8
caption: White has castled and put a rook on the open e-file. The black king is in check on e8, and none of Black's pieces have moved yet.
```

**How to fix it:** try to castle by move 10, usually on the kingside. The castling rules are in the post on [castling, en passant and promotion](/en/blog/castling-en-passant-promotion).

## 5. Pushing too many pawns

Pawns never move backwards. If you push 5 or 6 pawns in the opening, your pieces fall behind and, worse, you open lines to your own king. The extreme case is Fool's Mate, the fastest checkmate possible.

```diagrama
fen: rnb1kbnr/pppp1ppp/8/4p3/6Pq/5P2/PPPPP2P/RNBQKBNR w KQkq - 1 3
arrows: h4-e1
squares: e1
caption: After 1. f3 e5 2. g4 Qh4, it is checkmate. The f and g pawns opened the diagonal to the white king.
```

**How to fix it:** in the opening, push 1 or 2 central pawns and then develop your pieces. Be especially careful with the pawns in front of your king.

## 6. Trading pieces without counting

Many beginners capture just because a capture is there. Before you trade, count how many pieces attack the square and how many defend it, and compare the value of what comes off the board.

| Piece | Approximate value |
|---|---|
| Pawn | 1 |
| Knight | 3 |
| Bishop | 3 |
| Rook | 5 |
| Queen | 9 |

If you have 2 pieces attacking a square and your opponent has 2 defending it, the defender makes the last capture of the sequence. And giving a bishop for a pawn loses 2 points, even if the capture looks active.

**How to fix it:** before you capture, count attackers and defenders and add up the whole sequence, not just the first move.

## 7. Missing checks, captures and threats

Many winning moves hide among the checks and captures, and beginners simply do not look at them. This applies to your moves and to your opponent's.

**How to fix it:** before every move, scan in 3 steps: every possible check, every possible capture and every threat. The patterns that show up in that scan are in the guide to [chess tactics](/en/blog/chess-tactics).

## 8. Playing too fast

Bullet and 3 minute blitz are fun, but they teach very little to a beginner. Without time, you skip the questions above and repeat the same mistakes.

**How to fix it:** play most of your games with at least 15 minutes per side. Use the clock to think about the hard moves, not to play faster than your opponent.

## 9. Resigning too early and not knowing stalemate

Games between beginners swing all the time, so resigning a piece down is usually too early. The opposite mistake happens too: the winning side boxes in the enemy king without giving check, and the game ends in a draw.

```diagrama
fen: k7/8/1Q6/8/8/8/8/6K1 b - - 1 1
squares: a8
caption: White played Qb6 thinking it was closing the net. Black is not in check and has no legal move: it is stalemate, and the game is a draw.
```

The right plan was to bring the white king closer before squeezing with the queen. For example, with the white king on b6 and the queen on d7, Qa7 is checkmate.

**How to fix it:** when you are losing, keep looking for chances. When you are winning, check before every move that the enemy king still has at least 1 square or that your move gives check.

## 10. Never reviewing your games

If you only play and never review, you tend to repeat the same mistakes for months. A lost game is the best lesson you can get, because it shows exactly what you still do not see.

**How to fix it:** after every slower game, find the move where the game turned and write down what you should have seen. Do it before you open an engine, and only then compare with the analysis.

## The 10 mistakes at a glance

| Mistake | Fix |
|---|---|
| Ignoring the threat | Ask what the last move threatens |
| Loose pieces | Check that every piece is defended |
| Early queen | Develop knights and bishops first |
| King in the center | Castle early |
| Too many pawn moves | 1 or 2 central pawns, then pieces |
| Trading without counting | Count attackers, defenders and values |
| Missing checks and captures | 3 step scan |
| Playing too fast | Games of 15 minutes or more |
| Stalemate and resigning | Check the king's squares and fight on |
| No game review | Find the move that turned the game |

## How to practice so you stop repeating them

The best practice combines slower games with review. In the [Clube de Xadrez AJAX app](https://app.ajaxclube.com.br), the game analysis points to the move where you went wrong and explains why, and your mistakes are saved in the "Meus erros" list so you can go over them later. For a full routine, see the plan on [how to study chess alone](/en/blog/how-to-study-chess-alone).
