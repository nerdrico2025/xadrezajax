import type { ReactNode } from "react";
import { Link } from "react-router";
import horizontal from "@/assets/brand/logo-horizontal-escuro.svg";
import vertical from "@/assets/brand/logo-vertical-escuro.svg";
import { pieceImage } from "@/lib/pieces";
import "./Brand.css";

/** Topo das abas: a marca do clube e, à direita, um número do jogador. */
export function TopBar({ children }: { children?: ReactNode }) {
  return (
    <header className="topbar">
      <div>
        <Link to="/" aria-label="Clube de Xadrez AJAX, Início">
          <img src={horizontal} alt="" />
        </Link>
        {children}
      </div>
    </header>
  );
}

const LINE = [
  ["w", "n"],
  ["w", "q"],
  ["w", "k"],
  ["b", "k"],
  ["b", "q"],
  ["b", "n"],
] as const;

/** Abertura das telas de entrada: logo, frase e as peças no tabuleiro. */
export function BrandHero({ title, compact }: { title: string; compact?: boolean }) {
  return (
    <header className={compact ? "hero hero--compact" : "hero"}>
      <img className="hero-logo" src={compact ? horizontal : vertical} alt="Clube de Xadrez AJAX" />
      <h1>{title}</h1>
      <div className="hero-board" aria-hidden="true">
        {LINE.map(([color, type]) => (
          <img key={color + type} src={pieceImage(color, type)} alt="" />
        ))}
      </div>
    </header>
  );
}
