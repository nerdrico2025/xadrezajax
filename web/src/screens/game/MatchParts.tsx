import { useEffect, useRef } from "react";
import type { ReactNode } from "react";
import { capturedBy, opposite } from "@/lib/aiGame";
import type { PlayerColor } from "@/lib/aiLevels";
import { localSan, pieceImage } from "@/lib/pieces";

interface PlayerRowProps {
  color: PlayerColor;
  captured: ReturnType<typeof capturedBy>;
  clock: ReactNode;
  children: ReactNode;
}

export function PlayerRow({ color, captured, clock, children }: PlayerRowProps) {
  return (
    <div className="row match-player">
      {children}
      <span className="captured" aria-hidden="true">
        {captured.map((type, i) => (
          <img key={i} src={pieceImage(opposite(color), type)} alt="" width={20} height={20} />
        ))}
      </span>
      {clock}
    </div>
  );
}

export function MoveList({ moves }: { moves: string[] }) {
  const ref = useRef<HTMLOListElement>(null);
  useEffect(() => {
    if (ref.current) ref.current.scrollLeft = ref.current.scrollWidth;
  }, [moves.length]);

  return (
    <ol ref={ref} className="moves" aria-label="Lances">
      {Array.from({ length: Math.ceil(moves.length / 2) }, (_, i) => (
        <li key={i}>
          <span className="muted">{i + 1}.</span> {localSan(moves.slice(i * 2, i * 2 + 2).join(" "))}
        </li>
      ))}
    </ol>
  );
}
