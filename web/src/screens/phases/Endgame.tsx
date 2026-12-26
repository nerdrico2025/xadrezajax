import { Board } from "@/components/Board";
import { StartPractice } from "@/components/StartPractice";
import { createGame } from "@/lib/savedGame";
import { PuzzlePage } from "@/screens/puzzles/PuzzlePage";
import type { TrailLesson } from "@/services/trail";

interface EndgameProps {
  unit: string;
  data: TrailLesson;
  fen: string;
  back: string;
}

/** Final para jogar contra a IA até o mate. O jogador é sempre as brancas. */
export function Endgame({ unit, data, fen, back }: EndgameProps) {
  return (
    <PuzzlePage title={data.unit} back={back}>
      <h2>Brancas jogam e vencem</h2>
      <div className="puzzle-board">
        <Board fen={fen} orientation="w" />
      </div>
      <p className="muted">{data.tip}</p>
      <StartPractice
        label="Jogar contra a IA"
        className="btn--accent"
        game={() =>
          createGame("master", "w", null, { practice: { back, fen, endgame: unit, moves: [] } })
        }
      />
    </PuzzlePage>
  );
}
