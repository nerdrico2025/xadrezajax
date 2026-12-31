import type { Color, PieceSymbol } from "chess.js";
import { Link } from "react-router";
import { pieceImage } from "@/lib/pieces";
import "./PieceArt.css";

interface Art {
  piece: PieceSymbol;
  color?: Color;
}

/** Peça num quadro creme: abre os cartões de lista, no lugar de um ícone. */
export function PieceBox({ piece, color = "w" }: Art) {
  return (
    <span className="piece-box">
      <img src={pieceImage(color, piece)} alt="" width={44} height={44} />
    </span>
  );
}

/** Cartão de um modo de jogo, com a peça sobre o tabuleiro. */
export function ModeTile({
  to,
  title,
  note,
  piece,
  color = "w",
}: Art & { to: string; title: string; note: string }) {
  return (
    <Link className="card card-link mode-tile" to={to}>
      <span className="mode-board">
        <img src={pieceImage(color, piece)} alt="" width={68} height={68} />
      </span>
      <strong>{title}</strong>
      <span className="small muted">{note}</span>
    </Link>
  );
}
