import {
  ArrowCounterClockwiseIcon,
  ArrowLeftIcon,
  FlagIcon,
  HandshakeIcon,
  LightbulbIcon,
  WarningIcon,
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
import type { AiGameState } from "@/lib/aiGame";
import { levelById } from "@/lib/aiLevels";
import type { PlayerColor } from "@/lib/aiLevels";
import { reachedDailyLimit } from "@/lib/dailyLimit";
import { levelImage, pieceImage } from "@/lib/pieces";
import { loadGame } from "@/lib/savedGame";
import type { SavedAiGame } from "@/lib/savedGame";
import { getEngineMove } from "@/services/engine";
import type { UciMove } from "@/services/engine";
import { getProfile } from "@/services/player";
import { Clock } from "./Clock";
import { GameOver } from "./GameOver";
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
  const activeHelp = help?.fen === fen ? help : null;
  const note = helpNote?.fen === fen ? helpNote.text : null;
  const aiColor = opposite(game.playerColor);
  const canUseTools = playersTurn && !result;

  const rematch = async () => {
    if (await reachedDailyLimit(game.timeControl)) {
      navigate("/jogar/ia", { state: { level: game.difficulty, limitReached: true } });
    } else {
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
  const requestTool = (tool: Tool) => (game.assisted ? runTool(tool) : setDialog(tool));

  return (
    <main className="match">
      <header className="row match-head">
        <Link className="icon-btn" to="/jogar" aria-label="Sair da partida">
          <ArrowLeftIcon size={22} />
        </Link>
        <span className="match-kind">
          {game.assisted ? "Treino com ajuda · sem Campanha" : "Treino · sem rating"}
        </span>
        <button
          type="button"
          className="match-action"
          disabled={game.moves.length === 0}
          onClick={() => setDialog("draw")}
        >
          <HandshakeIcon size={16} weight="duotone" /> Empate
        </button>
        <button
          type="button"
          className="match-action"
          disabled={game.moves.length === 0}
          onClick={() => setDialog("resign")}
        >
          <FlagIcon size={16} weight="duotone" /> Desistir
        </button>
      </header>

      <PlayerRow state={state} color={aiColor} captured={capturedBy(history, aiColor)}>
        <img
          className="avatar match-ai"
          src={levelImage(game.difficulty)}
          alt=""
          width={52}
          height={52}
        />
        <span className="grow">
          <strong>IA · {level.label}</strong>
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
        state={state}
        color={game.playerColor}
        captured={capturedBy(history, game.playerColor)}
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

interface PlayerRowProps {
  state: AiGameState;
  color: PlayerColor;
  captured: ReturnType<typeof capturedBy>;
  children: React.ReactNode;
}

function PlayerRow({ state, color, captured, children }: PlayerRowProps) {
  return (
    <div className="row match-player">
      {children}
      <span className="captured" aria-hidden="true">
        {captured.map((type, i) => (
          <img key={i} src={pieceImage(opposite(color), type)} alt="" width={20} height={20} />
        ))}
      </span>
      <Clock state={state} color={color} />
    </div>
  );
}

function MoveList({ moves }: { moves: string[] }) {
  const ref = useRef<HTMLOListElement>(null);
  useEffect(() => {
    if (ref.current) ref.current.scrollLeft = ref.current.scrollWidth;
  }, [moves.length]);

  return (
    <ol ref={ref} className="moves" aria-label="Lances">
      {Array.from({ length: Math.ceil(moves.length / 2) }, (_, i) => (
        <li key={i}>
          <span className="muted">{i + 1}.</span> {moves[i * 2]} {moves[i * 2 + 1]}
        </li>
      ))}
    </ol>
  );
}
