import { ArrowLeftIcon, FlagIcon, HandshakeIcon } from "@phosphor-icons/react";
import { useState } from "react";
import { Link } from "react-router";
import { Avatar } from "@/components/Avatar";
import { Board } from "@/components/Board";
import { Sheet } from "@/components/Sheet";
import { useOnlineGame } from "@/context/OnlineGameContext";
import { capturedBy, opposite } from "@/lib/aiGame";
import type { PlayerColor } from "@/lib/aiLevels";
import { onlineBoard, playerName } from "@/lib/onlineGame";
import type { OnlineGame, OnlinePlayer } from "@/lib/onlineGame";
import { ownAvatar } from "@/services/player";
import { Clock } from "./Clock";
import { MoveList, PlayerRow } from "./MatchParts";
import "./AiGame.css";

export function OnlineMatch({ game }: { game: OnlineGame }) {
  const { state, play, resign, offerDraw, answerDraw } = useOnlineGame();
  const { online, opponentAway, draw, note } = state;
  const [dialog, setDialog] = useState<"resign" | "draw" | null>(null);

  const { chess, turn, history } = onlineBoard(game);
  const { myColor, opponent } = game;
  const myTurn = turn === myColor;

  const row = (player: OnlinePlayer, color: PlayerColor, status: string) => (
    <PlayerRow
      color={color}
      captured={capturedBy(history, color)}
      clock={<Clock ms={game.clock[color]} since={turn === color ? game.since : null} />}
    >
      <Avatar
        name={playerName(player)}
        src={ownAvatar(player.avatar)}
        size={52}
        ring={color === myColor}
      />
      <span className="grow">
        <strong>{playerName(player)}</strong>
        <span className="small muted">{status}</span>
      </span>
    </PlayerRow>
  );

  const notice = !online
    ? "Sem conexão. Reconectando…"
    : opponentAway
      ? "O adversário caiu. Se não voltar em até 1 minuto, você vence."
      : draw === "sent"
        ? "Empate proposto. Aguardando a resposta."
        : note;

  return (
    <main className="match">
      <header className="row match-head">
        <Link className="icon-btn" to="/jogar" aria-label="Ver outras telas">
          <ArrowLeftIcon size={22} />
        </Link>
        <span className="match-kind">{game.timeControl / 60} min · vale rating</span>
        <button
          type="button"
          className="match-action"
          disabled={game.moves.length === 0 || draw !== null || !online}
          onClick={() => setDialog("draw")}
        >
          <HandshakeIcon size={16} weight="duotone" /> Empate
        </button>
        <button
          type="button"
          className="match-action"
          disabled={!online}
          onClick={() => setDialog("resign")}
        >
          <FlagIcon size={16} weight="duotone" /> Desistir
        </button>
      </header>

      {row(opponent, opposite(myColor), opponent.rating ? `Rating ${opponent.rating}` : "")}

      <div className="match-board">
        <Board
          fen={chess.fen()}
          orientation={myColor}
          lastMove={history.at(-1)}
          onMove={play}
          disabled={!myTurn || game.pending !== null}
        />
      </div>

      {row(game.me, myColor, myTurn ? (chess.inCheck() ? "Xeque!" : "Sua vez") : "")}

      <div aria-live="polite">{notice && <p className="online-notice">{notice}</p>}</div>
      <MoveList moves={game.moves} />

      {draw === "received" && (
        <Sheet
          title="Aceitar o empate?"
          confirmLabel="Aceitar empate"
          onConfirm={() => answerDraw(true)}
          cancelLabel="Recusar"
          onCancel={() => answerDraw(false)}
        >
          {playerName(opponent)} propôs empate.
        </Sheet>
      )}
      {dialog === "draw" && (
        <Sheet
          title="Propor empate?"
          confirmLabel="Propor empate"
          onConfirm={() => {
            setDialog(null);
            offerDraw();
          }}
          onCancel={() => setDialog(null)}
        >
          O adversário pode aceitar ou recusar.
        </Sheet>
      )}
      {dialog === "resign" && (
        <Sheet
          title="Desistir da partida?"
          confirmLabel="Desistir"
          danger
          onConfirm={() => {
            setDialog(null);
            resign();
          }}
          onCancel={() => setDialog(null)}
        >
          Conta como derrota e muda o seu rating.
        </Sheet>
      )}
    </main>
  );
}
