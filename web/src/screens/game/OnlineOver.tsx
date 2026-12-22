import { Link } from "react-router";
import king from "@/assets/characters/rei_festa.webp";
import { Avatar } from "@/components/Avatar";
import { playerName } from "@/lib/onlineGame";
import type { OnlineGame, OnlineResult } from "@/lib/onlineGame";
import { ownAvatar } from "@/services/player";
import "./GameOver.css";

const TITLES = { win: "Vitória!", loss: "Derrota", draw: "Empate" };

const REASONS: Record<string, string> = {
  checkmate: "Por xeque-mate",
  stalemate: "Rei afogado",
  repetition: "Posição repetida três vezes",
  insufficient: "Sem material para dar mate",
  draw: "50 lances sem captura nem peão",
  timeout: "No tempo",
  resign: "Por desistência",
  abandon: "Por abandono",
  agreement: "De comum acordo",
};

interface OnlineOverProps {
  game: OnlineGame;
  result: OnlineResult;
  onPlayAgain: () => void;
}

export function OnlineOver({ game, result, onPlayAgain }: OnlineOverProps) {
  const { opponent, rating } = game;
  const { outcome } = result;

  return (
    <main className="page page--full game-over">
      {outcome === "win" ? (
        <img className="pop game-over-king" src={king} alt="" />
      ) : (
        <Avatar name={playerName(opponent)} src={ownAvatar(opponent.avatar)} size={140} />
      )}
      {outcome ? (
        <>
          <h1 className={`pop game-over-${outcome}`}>{TITLES[outcome]}</h1>
          <p className="muted">
            {REASONS[result.reason] ?? "Partida encerrada"} · contra {playerName(opponent)}
          </p>
        </>
      ) : (
        <>
          <h1>A partida terminou</h1>
          <p className="muted">
            Ela acabou enquanto você estava sem conexão. O resultado está no seu histórico.
          </p>
        </>
      )}

      {rating && (
        <section className="card stack pop game-over-item">
          <div className="row rating-change">
            <span>{rating.value}</span>
            <span className={rating.delta < 0 ? "rating-down" : "rating-up"}>
              {rating.delta < 0 ? `−${-rating.delta}` : `+${rating.delta}`}
            </span>
          </div>
          <p className="small muted rating-label">
            {rating.provisional ? "Seu rating, ainda em calibração" : "Seu rating"}
          </p>
        </section>
      )}

      <div className="spacer" />
      <button type="button" className="btn btn--accent" onClick={onPlayAgain}>
        Jogar de novo
      </button>
      <Link className="btn btn--ghost" to="/">
        Início
      </Link>
    </main>
  );
}
