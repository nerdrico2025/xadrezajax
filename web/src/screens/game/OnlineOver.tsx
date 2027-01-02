import { Link } from "react-router";
import king from "@/assets/characters/rei_festa.webp";
import { XpGain } from "@/components/XpGain";
import { Avatar } from "@/components/Avatar";
import { arenaPath } from "@/lib/arena";
import { END_REASONS, END_TITLES, playerName } from "@/lib/onlineGame";
import type { OnlineGame, OnlineResult } from "@/lib/onlineGame";
import { ownAvatar } from "@/services/player";
import "./GameOver.css";

interface OnlineOverProps {
  game: OnlineGame;
  result: OnlineResult;
  /** null no Suíço, em que a próxima partida é a da rodada seguinte. */
  onPlayAgain: (() => void) | null;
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
      {result.reason === "aborted" ? (
        <>
          <h1 className="pop">Partida cancelada</h1>
          <p className="muted">
            {END_REASONS.aborted}, então ela não conta no rating nem no histórico.
          </p>
        </>
      ) : outcome ? (
        <>
          <h1 className={`pop game-over-${outcome}`}>{END_TITLES[outcome]}</h1>
          <p className="muted">
            {END_REASONS[result.reason] ?? "Partida encerrada"} · contra {playerName(opponent)}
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

      <XpGain xp={rating?.xp} />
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
      {onPlayAgain && (
        <button type="button" className="btn btn--accent" onClick={onPlayAgain}>
          {game.arenaId ? "Próxima partida" : "Jogar de novo"}
        </button>
      )}
      {game.arenaId && (
        <Link
          className={`btn ${onPlayAgain ? "btn--ghost" : "btn--accent"}`}
          to={arenaPath(game.arenaId)}
        >
          {onPlayAgain ? "Classificação" : "Voltar ao torneio"}
        </Link>
      )}
      {rating?.publicId && game.moves.length > 0 && (
        <Link className="btn btn--ghost" to={`/partidas/${rating.publicId}`}>
          Ver análise
        </Link>
      )}
      <Link className="btn btn--ghost" to="/">
        Início
      </Link>
    </main>
  );
}
