import { Link } from "react-router";
import { BrandHero } from "@/components/Brand";
import "./Welcome.css";

export function Welcome() {
  return (
    <main className="welcome">
      <BrandHero title="Jogue, treine e evolua" />
      <div className="page">
        <p className="muted">
          Partidas ao vivo e contra a IA, lições e problemas, liga e torneios do clube.
        </p>
        <Link className="btn btn--accent" to="/cadastro">
          Criar conta
        </Link>
        <Link className="btn btn--ghost" to="/entrar">
          Já tenho conta
        </Link>
      </div>
    </main>
  );
}
