---
title: "How to analyze your chess games and turn mistakes into training"
description: "How to analyze chess games: first without an engine, with 3 questions at each critical moment, then with the engine, and how to turn every mistake into training."
lang: en
key: analisar
slug: how-to-analyze-chess-games
category: taticas-e-treino
date: 2027-01-11
pillar: false
fromClub: true
coverFen: "r2qk2r/ppp2ppp/2npbn2/3P4/2B1P3/5N2/PP1N1PPP/R2Q1RK1 b kq - 0 10"
coverSquares: ["d5", "c6", "e6"]
tags: ["how to analyze chess games", "game analysis", "chess training", "chess mistakes", "tactics"]
faq:
  - q: "How do you analyze a chess game?"
    a: "Start without an engine: write down what you were thinking, find the move where the game turned and ask 3 questions at each critical moment. Then check with the engine and turn each mistake into an exercise."
  - q: "Should I use an engine to analyze my games?"
    a: "Yes, but only after you analyze on your own. If you open the engine first, you see the answer without understanding what you missed, and the same mistake comes back in your next game."
  - q: "How long should it take to analyze a chess game?"
    a: "For a slow game, 15 to 30 minutes is enough. Spend the time on the 2 or 3 moments where the game changed, not on every move."
  - q: "What should I do with the mistakes I find?"
    a: "Save the position of each mistake with the right idea in 1 sentence and try to solve it again a few days later. The mistakes that repeat show you the theme you need to train."
---

<p class="resposta"><strong>To analyze a chess game, start without an engine: write down what you were thinking during the game, find the move where the game turned and ask 3 questions at each critical moment.</strong> Only then check with the engine and turn every mistake you found into a training exercise. That is what stops the same loss from happening again.</p>

With my students, the mistake I see most often in analysis is opening the engine right after the game. The evaluation bar shows where the game was lost, but it does not show why you missed the move. Below is the method I teach, in 5 steps, applied to a short game I put together with 2 very common mistakes.

## Why analyze without an engine first?

The engine answers the question "what was the best move". The question that makes you better is a different one: "what was I thinking when I chose my move". If you do not answer that first, the engine's answer is just information, and in your next game the same pattern slips past you.

Analyzing on your own also trains calculation. Every line you test on the board without help is a visualization exercise in a position you know well, because you played it.

## What are the steps of game analysis?

1. **Write down your thoughts right after the game.** In 5 minutes, note the plans you had, the moves you considered and where you were unsure. A few hours later, your memory has already mixed it all up.
2. **Find the turning point.** Look for the move where the game changed hands: a piece lost, an attack that started, an endgame that went wrong. It is almost always 1 or 2 moments.
3. **Ask the 3 questions at each critical moment.** They are explained just below.
4. **Check with the engine.** Compare what the engine shows with your notes. Where you disagree is what you still do not see.
5. **Turn the mistake into training.** Save the position, write the right idea in 1 sentence and decide how you will train that theme.

For step 1 you need the moves written down. The post on [chess notation](/en/blog/chess-notation) shows how to do it without losing time on the clock.

## Which questions should you ask at each critical moment?

These are the same 3 questions I ask my students to use during a game. In analysis, they show you which one you forgot.

- **What was my opponent's threat?** Before you think about your own move, look at what their last move changed: what it attacks now, which squares it gained, which piece was left undefended.
- **What were my checks, captures and threats?** Look at all of them, even the ones that look bad. Most missed tactics hide in a forcing move the player dismissed without calculating.
- **What was my plan?** If you did not know what you wanted to do, write that down too. Moves without a plan tend to give the opponent's tactics room to work.

## A game to analyze

The game below is an [Italian Game](/en/blog/italian-game) built to show the method. White is the player doing the analysis.

1. e4 e5 2. Nf3 Nc6 3. Bc4 Bc5 4. c3 Nf6 5. d4 exd4 6. cxd4 Bb4+ 7. Bd2 Bxd2+ 8. Nbxd2 d6 9. O-O Be6

So far both sides have developed naturally. Black's last move offers a bishop trade, but it leaves a tactic on the board.

**Challenge: White to play and win material.**

```diagrama
fen: r2qk2r/ppp2ppp/2npbn2/8/2BPP3/5N2/PP1N1PPP/R2Q1RK1 w kq - 2 10
squares: c6, e6
caption: The position after 9... Be6. The knight on c6 and the bishop on e6 stand side by side, with the d5 square right in front of them.
```

In the game, White played 10. Bxe6 fxe6 and went on with 11. Qb3 Qd7 12. Rac1 O-O. The trade looks natural, but it was the first missed chance.

**Solution:** 10. d5. The pawn attacks the knight on c6 and the bishop on e6 at the same time, and it is protected by the e4 pawn and the bishop on c4. Black can only save one of the 2 pieces. If 10... Bxd5, then 11. exd5, and the knight on c6 is still attacked. Whatever Black does, White wins a piece for a pawn.

```diagrama
fen: r2qk2r/ppp2ppp/2npbn2/3P4/2B1P3/5N2/PP1N1PPP/R2Q1RK1 b kq - 0 10
arrows: d5-c6, d5-e6, c4-d5
squares: d5
caption: After 10. d5, the pawn attacks 2 pieces and is protected by the bishop on c4 and the e4 pawn.
```

This is a pawn fork, the same pattern as in the post on the [chess fork](/en/blog/chess-fork). In analysis, the question that would have found the move is the second one: what were my checks, captures and threats? The push d5 threatens 2 pieces, and a player thinking only about trading bishops never looked at it.

## Where did the game turn?

After the trade, the position was level. The turning point came on move 13.

```diagrama
fen: r4rk1/pppq2pp/2nppn2/8/3PP3/1Q3N2/PP1N1PPP/2R2RK1 w - - 4 13
squares: b3, c4, a5
caption: White to play. The c4 square looks like a good spot for the rook, but a black knight on a5 would hit both b3 and c4.
```

White played 13. Rc4, planning to double rooks on the c-file. The reply was 13... Na5.

```diagrama
fen: r4rk1/pppq2pp/3ppn2/n7/2RPP3/1Q3N2/PP1N1PPP/5RK1 w - - 6 14
arrows: a5-b3, a5-c4
squares: a5
caption: After 13... Na5, the knight attacks the queen on b3 and the rook on c4. The queen has to move, and Black wins the exchange.
```

Here the missing question was the first one, asked a little differently: what can my opponent attack after my move? There was no immediate threat, but 13. Rc4 put 2 valuable pieces within reach of the same knight square. In your notes, put it in 1 sentence: "before I move a piece, I check whether its new square can be attacked together with another of my pieces".

## What should you do when you open the engine?

With your notes ready, open the engine and go through the moments you marked. In this game it would confirm both points: 10. d5 won a piece for a pawn, and 13. Rc4 lost the exchange. If your notes already said so, good. If they did not, you have found exactly what you need to train.

Three things to keep in mind at this stage:

1. **Ignore small differences.** An evaluation that moves from 0.3 to 0.5 is not a mistake worth training. Look for the big drops that change the result.
2. **Play the engine's idea on the board.** If it suggests a move you do not understand, follow the line for a few moves until the idea shows up.
3. **Let go of what makes no sense.** Not every engine move becomes a useful lesson at your level. Keep the mistakes you can explain in 1 sentence.

## How do you turn each mistake into training?

Every mistake falls into a type, and each type has its own training. The table below is the one I use to sort a mistake list.

| Type of mistake | How to spot it | How to train it |
|---|---|---|
| Missed tactic | There was a move that won material and you did not see it, like 10. d5 | Challenges with the same pattern for a few days in a row |
| Missed threat | Your opponent won material with a move you did not expect, like 13... Na5 | Before each move, ask what your opponent can attack after it |
| Hanging piece | One of your pieces was taken for free | Count your undefended pieces before each move |
| Wrong plan | You moved pieces without a goal and the position slowly got worse | Study master games with the same opening and pawn structure |
| Botched endgame | You reached an endgame with an advantage and did not win | Train the [basic endgames](/en/blog/basic-endgames) until you play them without thinking |
| Clock mistake | You blundered short of time after spending too long in the opening | Play with increment and decide faster on simple moves |

Save each mistake with the position, the move you played, the right move and the idea in 1 sentence. After 1 week, try to solve the position again as a challenge. If you get it right, the mistake leaves the list. If not, it stays for another week.

After 10 or 15 analyzed games, the list shows a pattern. If half your mistakes are missed threats, this week's training is not openings: it is the 3 questions habit, plus [chess tactics](/en/blog/chess-tactics) challenges with the patterns that came up. Many of these patterns are also among the [most common beginner chess mistakes](/en/blog/beginner-chess-mistakes).

## How do you make analysis a habit?

Analyze your slow games, the ones where you had time to think. Bullet and 3 minute games show your reflexes more than your ideas, and analyzing all of them takes time that pays back little. A good rule is to analyze 1 slow game for every 2 or 3 you play.

If you want one place to keep it all, the [Clube de Xadrez AJAX app](https://app.ajaxclube.com.br) takes on part of steps 4 and 5: its game analysis explains each mistake in plain words (in Portuguese), and every mistake goes to the "Meus erros" (my mistakes) list, which becomes your review material for the week. Steps 1 to 3 are still yours, and they are the ones that make the difference. To fit analysis into a full study plan, see [how to study chess alone](/en/blog/how-to-study-chess-alone).
