import { Chess, SQUARES } from "chess.js";
import type { Move, PieceSymbol, Square } from "chess.js";
import { useMemo, useRef, useState } from "react";
import type { CSSProperties, PointerEvent } from "react";
import type { PlayerColor } from "@/lib/aiLevels";
import { PIECE_NAMES, pieceImage } from "@/lib/pieces";
import type { UciMove } from "@/services/engine";
import "./Board.css";

interface BoardProps {
  fen: string;
  orientation?: PlayerColor;
  lastMove?: { from: string; to: string } | null;
  hint?: { from: string; to: string } | null;
  threats?: string[];
  /** Sem `onMove`, o tabuleiro é só um diagrama. */
  onMove?: (move: UciMove) => void;
  /** Não aceita lances agora (vez do adversário). */
  disabled?: boolean;
}

interface Drag {
  from: Square;
  x: number;
  y: number;
}

const DRAG_THRESHOLD_PX = 5;
const PROMOTIONS: PieceSymbol[] = ["q", "r", "b", "n"];

/** Coluna e linha na tela, de 0 a 7, a partir do canto superior esquerdo. */
function screenPosition(square: string, orientation: PlayerColor): [number, number] {
  const col = square.charCodeAt(0) - 97;
  const row = 8 - Number(square[1]);
  return orientation === "w" ? [col, row] : [7 - col, 7 - row];
}

export function Board({ fen, orientation = "w", lastMove, hint, threats, onMove, disabled }: BoardProps) {
  const boardRef = useRef<HTMLDivElement>(null);
  const pressed = useRef<Drag | null>(null);
  const [selected, setSelected] = useState<{ square: Square; fen: string } | null>(null);
  const [drag, setDrag] = useState<Drag | null>(null);
  // Peça solta com o dedo já está na casa: não desliza de novo.
  const [dropped, setDropped] = useState<{ to: string; color: PlayerColor } | null>(null);
  const [promotion, setPromotion] = useState<{ from: string; to: string; fen: string } | null>(
    null
  );

  const accepting = Boolean(onMove) && !disabled;
  const chess = useMemo(() => new Chess(fen), [fen]);
  const moves = useMemo(
    () => (accepting ? chess.moves({ verbose: true }) : []),
    [chess, accepting]
  );
  const turn = chess.turn();
  const checked = chess.inCheck() ? chess.findPiece({ type: "k", color: turn })[0] : null;

  // Seleção e promoção valem só para a posição em que foram feitas.
  const active = selected?.fen === fen && accepting ? selected.square : null;
  const promoting = promotion?.fen === fen && accepting ? promotion : null;
  const targets = new Map<string, Move>(
    moves.filter((m) => m.from === active).map((m) => [m.to, m])
  );
  // Diagrama usa <div>: assim ele cabe dentro de um botão.
  const SquareTag = onMove ? "button" : "div";
  const squares = orientation === "w" ? SQUARES : [...SQUARES].reverse();

  const isMovable = (square: Square) => moves.some((m) => m.from === square);

  /** Joga o lance, se for legal. */
  const tryMove = (from: Square, to: string, dragged: boolean): boolean => {
    const move = moves.find((m) => m.from === from && m.to === to);
    if (!move || !onMove) return false;
    if (move.promotion) {
      setPromotion({ from, to, fen });
      return true;
    }
    setDropped(dragged ? { to, color: turn } : null);
    setSelected(null);
    onMove({ from, to });
    return true;
  };

  const handleClick = (square: Square) => {
    if (active && active !== square && tryMove(active, square, false)) return;
    setSelected(isMovable(square) && active !== square ? { square, fen } : null);
  };

  const squareAt = (x: number, y: number): string | null => {
    const rect = boardRef.current!.getBoundingClientRect();
    const col = Math.floor(((x - rect.left) / rect.width) * 8);
    const row = Math.floor(((y - rect.top) / rect.height) * 8);
    if (col < 0 || col > 7 || row < 0 || row > 7) return null;
    return squares[row * 8 + col];
  };

  const handlePointerDown = (e: PointerEvent, square: Square) => {
    if (e.button === 0 && isMovable(square)) {
      pressed.current = { from: square, x: e.clientX, y: e.clientY };
    }
  };

  const handlePointerMove = (e: PointerEvent) => {
    const start = pressed.current;
    if (!start) return;
    const dx = e.clientX - start.x;
    const dy = e.clientY - start.y;
    if (!drag) {
      if (Math.hypot(dx, dy) < DRAG_THRESHOLD_PX) return;
      // Captura só ao arrastar: antes disso, ela desviaria o clique da casa.
      boardRef.current!.setPointerCapture(e.pointerId);
      setSelected({ square: start.from, fen });
    }
    setDrag({ from: start.from, x: dx, y: dy });
  };

  const handlePointerUp = (e: PointerEvent) => {
    pressed.current = null;
    if (!drag) return;
    setDrag(null);
    const to = squareAt(e.clientX, e.clientY);
    if (!to || !tryMove(drag.from, to, true)) setSelected(null);
  };

  const cancelDrag = () => {
    pressed.current = null;
    setDrag(null);
  };

  return (
    <div
      ref={boardRef}
      className={onMove ? "board board--interactive" : "board"}
      role="group"
      aria-label="Tabuleiro"
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
      onPointerCancel={cancelDrag}
    >
      {squares.map((square, i) => {
        const piece = chess.get(square);
        const target = targets.get(square);
        const isLast = square === lastMove?.from || square === lastMove?.to;
        const dragging = drag?.from === square;
        const arriving =
          square === lastMove?.to &&
          !(dropped?.to === square && dropped.color === piece?.color);
        const style: CSSProperties = {};
        if (arriving) {
          const [fromCol, fromRow] = screenPosition(lastMove!.from, orientation);
          const [toCol, toRow] = screenPosition(square, orientation);
          Object.assign(style, {
            "--from-x": `${(fromCol - toCol) * 100}%`,
            "--from-y": `${(fromRow - toRow) * 100}%`,
          });
        }
        const className = [
          "square",
          chess.squareColor(square) === "dark" && "square--dark",
          isLast && "square--last",
          square === checked && "square--check",
          threats?.includes(square) && "square--threat",
          (square === hint?.from || square === hint?.to) && "square--hint",
          square === active && "square--selected",
          target && "square--target",
          target?.captured && "square--capture",
          isMovable(square) && "square--movable",
          dragging && "square--dragging",
          arriving && "square--arriving",
        ]
          .filter(Boolean)
          .join(" ");
        const label = piece
          ? `${square}, ${PIECE_NAMES[piece.type]} ${piece.color === "w" ? "de brancas" : "de pretas"}`
          : square;
        return (
          <SquareTag
            key={square}
            type={onMove && "button"}
            className={className}
            style={style}
            aria-label={label}
            onPointerDown={(e) => handlePointerDown(e, square)}
            onClick={() => handleClick(square)}
          >
            {onMove && i % 8 === 0 && <span className="coord coord--rank">{square[1]}</span>}
            {onMove && i >= 56 && <span className="coord coord--file">{square[0]}</span>}
            {piece && (
              <img
                // A chave nova a cada posição reinicia a animação de chegada.
                key={arriving ? fen : "piece"}
                src={pieceImage(piece.color, piece.type)}
                alt=""
                draggable={false}
                style={dragging ? { transform: `translate(${drag.x}px, ${drag.y}px)` } : undefined}
              />
            )}
          </SquareTag>
        );
      })}
      {promoting && (
        <div className="promotion" role="dialog" aria-label="Escolha a peça da promoção">
          <div>
            {PROMOTIONS.map((type) => (
              <button
                key={type}
                type="button"
                aria-label={PIECE_NAMES[type]}
                onClick={() => {
                  setPromotion(null);
                  setSelected(null);
                  onMove?.({ from: promoting.from, to: promoting.to, promotion: type });
                }}
              >
                <img src={pieceImage(turn, type)} alt="" />
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
