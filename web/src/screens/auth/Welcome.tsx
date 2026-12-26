import { Link } from "react-router";
import king from "@/assets/characters/rei_festa.webp";
import "./Welcome.css";

export function Welcome() {
  return (
    <main className="page page--full welcome">
      <h1 className="brand">
        <span>Clube de Xadrez</span> AJAX
      </h1>
      <img className="pop welcome-king" src={king} alt="" />
      <h2>Jogue, treine e evolua</h2>
      <div className="spacer" />
      <Link className="btn btn--accent" to="/cadastro">
        Criar conta
      </Link>
      <Link className="btn btn--ghost" to="/entrar">
        Já tenho conta
      </Link>
    </main>
  );
}
