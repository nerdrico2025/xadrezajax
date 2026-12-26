import { useCallback, useEffect, useRef, useState } from "react";
import { Link } from "react-router";
import { XpGain } from "@/components/XpGain";
import king from "@/assets/characters/rei_festa.webp";
import type { EndReason, GameResult } from "@/lib/aiGame";
import { AI_LEVELS, levelById } from "@/lib/aiLevels";
import type { Difficulty } from "@/lib/aiLevels";
import { badgeImage } from "@/lib/badges";
import { legendById } from "@/lib/legends";
import { levelImage } from "@/lib/pieces";
import type { SavedAiGame } from "@/lib/savedGame";
import { legendPath } from "@/lib/trail";
import { errorText } from "@/services/api";
import { getCampaignProgress, markAchievementsSeen, reportAiResult } from "@/services/player";
import { finishLesson } from "@/services/trail";
import type { CampaignLevelProgress, NewAchievement } from "@/services/player";
import "./GameOver.css";

const TITLES = { win: "Vitória!", loss: "Derrota", draw: "Empate" };

const REASONS: Record<EndReason, string> = {
  checkmate: "Por xeque-mate",
  stalemate: "Rei afogado",
  threefold: "Posição repetida três vezes",
  insufficient: "Sem material para dar mate",
  draw: "50 lances sem captura nem peão",
  timeout: "No tempo",
  resign: "Por desistência",
  agreement: "De comum acordo",
};

interface GameOverProps {
  game: SavedAiGame;
  result: GameResult;
  fen: string;
  onRematch: () => void;
}

export function GameOver({ game, result, fen, onRematch }: GameOverProps) {
  // Dos treinos, só o final vencido é registrado: conclui a lição.
  const endgame = game.practice?.endgame;
  const wonEndgame = endgame !== undefined && result.outcome === "win";
  const [saving, setSaving] = useState(!game.practice || wonEndgame);
  const [error, setError] = useState<string | null>(null);
  const [xp, setXp] = useState(0);
  const [achievements, setAchievements] = useState<NewAchievement[]>([]);
  const [campaign, setCampaign] = useState<CampaignLevelProgress | null>(null);
  const [publicId, setPublicId] = useState<string | null>(null);
  const reported = useRef(false);
  const legend = legendById(game.legend);

  const report = useCallback(async () => {
    try {
      if (wonEndgame) {
        setXp((await finishLesson(endgame, 1, game.moves)).xp);
        setError(null);
        return;
      }
      const response = await reportAiResult({
        result: result.outcome,
        difficulty: game.difficulty,
        legend: game.legend,
        tournament: game.tournament,
        timeControl: game.timeControl,
        moves: game.moves,
        playerColor: game.playerColor,
        termination: result.reason,
        finalFen: fen,
        assisted: game.assisted,
      });
      const earned = response.conquistas_novas ?? [];
      setAchievements(earned);
      setXp(response.xp ?? 0);
      setPublicId(response.game_public_id ?? null);
      // Comemoradas aqui; se marcar falhar, o servidor só as mantém como novas.
      if (earned.length > 0) markAchievementsSeen(earned.map((a) => a.code)).catch(() => {});
      setError(null);
    } catch (e) {
      setError(errorText(e));
      return;
    } finally {
      setSaving(false);
    }
    if (result.outcome === "win" && !game.assisted && !game.legend) {
      const progress = await getCampaignProgress().catch(() => null);
      setCampaign(progress?.find((p) => p.nivel === game.difficulty) ?? null);
    }
  }, [game, result, fen, endgame, wonEndgame]);

  useEffect(() => {
    // O registro não é idempotente no servidor: uma vez por partida.
    if (reported.current || (game.practice && !wonEndgame)) return;
    reported.current = true;
    report();
  }, [report, game.practice, wonEndgame]);

  const exit = game.practice
    ? { to: game.practice.back, label: endgame ? "Ver os finais" : "Voltar à análise" }
    : legend
      ? { to: legendPath(legend.id), label: "Ver a lenda" }
      : { to: "/jogar/ia", label: "Outro nível" };

  return (
    <main className="page page--full game-over">
      {result.outcome === "win" ? (
        <img className="pop game-over-king" src={king} alt="" />
      ) : (
        <img
          className="avatar match-ai"
          src={legend?.image ?? levelImage(game.difficulty)}
          alt=""
          width={140}
          height={140}
        />
      )}
      <h1 className={`pop game-over-${result.outcome}`}>{TITLES[result.outcome]}</h1>
      <p className="muted">
        {REASONS[result.reason]} ·{" "}
        {legend ? legend.name : `IA ${levelById(game.difficulty).label}`} · sem rating
      </p>

      <XpGain xp={xp} />
      {campaign && <CampaignStep level={game.difficulty} row={campaign} />}
      {achievements.map((a) => (
        <div key={a.code} className="card card--highlight row pop game-over-item">
          <img src={badgeImage(a.code)} alt="" width={48} height={48} />
          <span className="grow">
            <strong>{a.nome}</strong>
            <span className="small muted">{a.descricao}</span>
          </span>
        </div>
      ))}
      {game.assisted && !legend && !game.practice && result.outcome === "win" && (
        <p className="small muted">Com ajuda, esta vitória não conta na Campanha.</p>
      )}
      {error && (
        <div className="card stack game-over-item" role="alert">
          <p>A partida não foi salva. {error}</p>
          <button
            type="button"
            className="btn btn--ghost"
            disabled={saving}
            onClick={() => {
              setSaving(true);
              report();
            }}
          >
            Salvar de novo
          </button>
        </div>
      )}

      <div className="spacer" />
      {publicId && game.moves.length > 0 && (
        <Link className="btn btn--ghost" to={`/partidas/${publicId}`}>
          Ver análise
        </Link>
      )}
      {game.tournament ? (
        // A classificação só está certa depois de salvar a rodada.
        !saving && (
          <Link className="btn btn--accent" to="/clube/torneio" replace>
            Ver a classificação
          </Link>
        )
      ) : (
        <>
          {wonEndgame ? (
            <Link className="btn btn--accent" to={exit.to}>
              {exit.label}
            </Link>
          ) : (
            <button type="button" className="btn btn--accent" onClick={onRematch}>
              {game.practice ? "Tentar de novo" : "Revanche"}
            </button>
          )}
          <div className="game-over-links">
            {wonEndgame ? (
              <button type="button" className="btn btn--ghost" onClick={onRematch}>
                Jogar de novo
              </button>
            ) : (
              <Link className="btn btn--ghost" to={exit.to}>
                {exit.label}
              </Link>
            )}
            <Link className="btn btn--ghost" to="/">
              Início
            </Link>
          </div>
        </>
      )}
    </main>
  );
}

function CampaignStep({ level, row }: { level: Difficulty; row: CampaignLevelProgress }) {
  const needed = row.vitorias_para_desbloquear;
  const next = AI_LEVELS[AI_LEVELS.findIndex((l) => l.id === level) + 1];
  // O contador sobe de 1 em 1: igual ao alvo é porque foi esta vitória.
  if (row.vitorias === needed) {
    return (
      <div className="card card--highlight row pop game-over-item">
        <img className="piece-tile" src={levelImage(next?.id ?? level)} alt="" width={52} height={52} />
        <span className="grow">
          <strong>{levelById(level).label} dominado</strong>
          <span className="small muted">
            {next ? `Nível ${next.label} liberado` : "Você concluiu a Campanha"}
          </span>
        </span>
      </div>
    );
  }
  if (row.vitorias > needed) return null;
  return (
    <div className="card stack game-over-item">
      <strong>
        Campanha · {row.vitorias} de {needed} vitórias
      </strong>
      <div className="progress">
        <div style={{ width: `${(row.vitorias / needed) * 100}%` }} />
      </div>
    </div>
  );
}
