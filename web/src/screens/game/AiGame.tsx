import {
  ArrowCounterClockwiseIcon,
  ArrowLeftIcon,
  FlagIcon,
  HandshakeIcon,
  LightbulbIcon,
  WarningIcon,
  XIcon,
} from "@phosphor-icons/react";
import { useEffect, useRef, useState } from "react";
import { Link, Navigate, useNavigate } from "react-router";
import { Avatar } from "@/components/Avatar";
import { Board } from "@/components/Board";
import { Sheet } from "@/components/Sheet";
import { useAuth } from "@/context/AuthContext";
import { useAiGame } from "@/hooks/useAiGame";
import { useRemote } from "@/hooks/useRemote";
import { capturedBy, opposite, threatenedSquares } from "@/lib/aiGame";
import { levelById } from "@/lib/aiLevels";
import type { PlayerColor } from "@/lib/aiLevels";
import { reachedDailyLimit } from "@/lib/dailyLimit";
import { legendById } from "@/lib/legends";
import { levelImage } from "@/lib/pieces";
import { clearGame, loadGame } from "@/lib/savedGame";
import type { SavedAiGame } from "@/lib/savedGame";
import { getEngineMove } from "@/services/engine";
import type { UciMove } from "@/services/engine";
import { getProfile } from "@/services/player";
import { Clock } from "./Clock";
import { GameOver } from "./GameOver";
import { MoveList, PlayerRow } from "./MatchParts";
import "./AiGame.css";

export function AiGame() {
  const [saved] = useState(loadGame);
  if (!saved) return <Navigate to="/jogar/ia" replace />;
  return <Match saved={saved} />;
}

type Tool = "hint" | "threats" | "undo";
type Dialog = "resign" | "draw" | Tool;

function Match({ saved }: { saved: SavedAiGame }) {
  const { user } = useAuth();
  const navigate = useNavigate();
  const profile = useRemote(getProfile);
  const match = useAiGame(saved);
  const { state, chess, playersTurn, aiThinking } = match;
  const { game, result } = state;

  const [dialog, setDialog] = useState<Dialog | null>(null);
  // Ajuda vale só para a posição em que foi pedida.
  const [help, setHelp] = useState<{ fen: string; hint?: UciMove; threats?: string[] } | null>(
    null
  );
  const [helpNote, setHelpNote] = useState<{ fen: string; text: string } | null>(null);
  const hintRequest = useRef<AbortController | null>(null);
  useEffect(() => () => hintRequest.current?.abort(), []);

  const fen = chess.fen();
  const history = chess.history({ verbose: true });
  const level = levelById(game.difficulty);
  const legend = legendById(game.legend);
  // Contra uma lenda não há Campanha a perder.
  const inCampaign = !legend && !game.practice && !game.assisted;
  const activeHelp = help?.fen === fen ? help : null;
  const note = helpNote?.fen === fen ? helpNote.text : null;
  const aiColor = opposite(game.playerColor);
  const clockOf = (color: PlayerColor) =>
    game.clock && (
      <Clock
        ms={game.clock[color]}
        since={state.running?.color === color ? state.running.since : null}
      />
    );
  const canUseTools = playersTurn && !result;
  // Antes do primeiro lance do jogador não há do que desistir: ele só sai.
  const started = history
    .slice(game.practice?.moves.length ?? 0)
    .some((m) => m.color === game.playerColor);
  const back = game.tournament ? "/clube/torneio" : (game.practice?.back ?? "/jogar");

  const decline = () => {
    clearGame();
    navigate(back, { replace: true });
  };

  const rematch = async () => {
    if (await reachedDailyLimit(game.timeControl)) {
      navigate(legend ? `/jogar/ia?lenda=${legend.id}` : "/jogar/ia", {
        state: { level: game.difficulty, limitReached: true },
      });
    } else {
      // O "Desistir" ou "Empatar" que encerrou a partida ainda está aberto.
      setDialog(null);
      match.rematch();
    }
  };

  if (result) {
    return (
      <GameOver
        key={game.moves.length}
        game={game}
        result={result}
        fen={fen}
        onRematch={rematch}
      />
    );
  }

  const askHint = async () => {
    hintRequest.current?.abort();
    const abort = new AbortController();
    hintRequest.current = abort;
    setHelpNote({ fen, text: "Procurando o melhor lance…" });
    try {
      const hint = await getEngineMove(fen, "master", abort.signal);
      setHelp({ fen, hint });
      setHelpNote(null);
    } catch {
      if (!abort.signal.aborted) {
        setHelpNote({ fen, text: "A dica não chegou. Tente de novo." });
      }
    }
  };

  const showThreats = () => {
    const threats = threatenedSquares(chess, game.playerColor);
    setHelp({ fen, threats });
    setHelpNote({
      fen,
      text:
        threats.length === 0
          ? "Nenhuma peça sua está em perigo."
          : threats.length === 1
            ? "1 peça sua está em perigo."
            : `${threats.length} peças suas estão em perigo.`,
    });
  };

  const runTool = (tool: Tool) => {
    match.markAssisted();
    if (tool === "hint") askHint();
    else if (tool === "threats") showThreats();
    else match.undo();
  };

  // A primeira ajuda tira a partida da Campanha, então avisa antes.
  const requestTool = (tool: Tool) => (inCampaign ? setDialog(tool) : runTool(tool));

  return (
    <main className="match">
      <header className="row match-head">
        <Link className="icon-btn" to={back} aria-label="Sair da partida">
          <ArrowLeftIcon size={22} />
        </Link>
        <span className="match-kind">
          {game.tournament
            ? "Torneio · sem rating"
            : game.practice
              ? "Treino · sem registro"
              : legend || !game.assisted
                ? "Contra a IA · sem rating"
                : "Treino com ajuda · sem Campanha"}
        </span>
        {/* A IA aceita qualquer empate: num torneio, seria meio ponto de graça. */}
        {!game.tournament && started && (
          <button
            type="button"
            className="match-action"
            onClick={() => setDialog("draw")}
          >
            <HandshakeIcon size={16} weight="duotone" /> Empate
          </button>
        )}
        {started || game.tournament ? (
          <button
            type="button"
            className="match-action"
            disabled={!started}
            onClick={() => setDialog("resign")}
          >
            <FlagIcon size={16} weight="duotone" /> Desistir
          </button>
        ) : (
          <button type="button" className="match-action" onClick={decline}>
            <XIcon size={16} weight="bold" /> Não quero jogar
          </button>
        )}
      </header>

      <PlayerRow
        color={aiColor}
        captured={capturedBy(history, aiColor)}
        clock={clockOf(aiColor)}
      >
        <img
          className="avatar match-ai"
          src={legend?.image ?? levelImage(game.difficulty)}
          alt=""
          width={52}
          height={52}
        />
        <span className="grow">
          <strong>{legend ? `IA · estilo ${legend.name}` : `IA · ${level.label}`}</strong>
          <span className="small match-status" role="status">
            {aiThinking ? "Pensando…" : `Força aproximada ${level.strength}`}
          </span>
        </span>
      </PlayerRow>

      <div className="match-board">
        <Board
          fen={fen}
          orientation={game.playerColor}
          lastMove={history.at(-1)}
          hint={activeHelp?.hint}
          threats={activeHelp?.threats}
          onMove={match.play}
          disabled={!canUseTools}
        />
      </div>

      <PlayerRow
        color={game.playerColor}
        captured={capturedBy(history, game.playerColor)}
        clock={clockOf(game.playerColor)}
      >
        <Avatar
          name={user?.full_name ?? ""}
          src={profile.data?.avatar ?? null}
          size={52}
          ring
        />
        <span className="grow">
          <strong>{user?.full_name}</strong>
          <span className="small muted">
            {note ?? (chess.inCheck() && playersTurn ? "Xeque!" : playersTurn ? "Sua vez" : "")}
          </span>
        </span>
      </PlayerRow>

      {!game.tournament && (
        <div className="choices">
          <button
            type="button"
            className="choice tool"
            disabled={!canUseTools}
            onClick={() => requestTool("hint")}
          >
            <LightbulbIcon size={20} weight="duotone" /> Dica
          </button>
          <button
            type="button"
            className="choice tool"
            disabled={!canUseTools}
            onClick={() => requestTool("threats")}
          >
            <WarningIcon size={20} weight="duotone" /> Ameaças
          </button>
          <button
            type="button"
            className="choice tool"
            disabled={!match.canUndo}
            onClick={() => requestTool("undo")}
          >
            <ArrowCounterClockwiseIcon size={20} weight="duotone" /> Voltar
          </button>
        </div>
      )}

      <MoveList moves={game.moves} />

      {(dialog === "hint" || dialog === "threats" || dialog === "undo") && (
        <Sheet
          title="Usar ajuda nesta partida?"
          confirmLabel="Usar ajuda"
          onConfirm={() => {
            setDialog(null);
            runTool(dialog);
          }}
          onCancel={() => setDialog(null)}
        >
          Com ajuda, a vitória não conta na Campanha.
        </Sheet>
      )}
      {dialog === "resign" && (
        <Sheet
          title="Desistir da partida?"
          confirmLabel="Desistir"
          danger
          onConfirm={match.resign}
          onCancel={() => setDialog(null)}
        >
          A vitória fica com a IA.
        </Sheet>
      )}
      {dialog === "draw" && (
        <Sheet
          title="Terminar em empate?"
          confirmLabel="Empatar"
          onConfirm={match.draw}
          onCancel={() => setDialog(null)}
        >
          Contra a IA, o empate é aceito na hora.
        </Sheet>
      )}
      {state.aiFailed && (
        <Sheet
          title="A IA não respondeu"
          confirmLabel="Tentar de novo"
          onConfirm={match.retryAi}
          cancelLabel="Sair"
          onCancel={() => navigate("/jogar")}
        >
          Sua partida está guardada. Se sair, você continua depois de onde parou.
        </Sheet>
      )}
    </main>
  );
}
