import { CrownSimpleIcon, PlayCircleIcon } from "@phosphor-icons/react";
import { useState } from "react";
import { Link } from "react-router";
import { Avatar } from "@/components/Avatar";
import { CampaignCard } from "@/components/CampaignCard";
import { DailyPuzzleCard } from "@/components/DailyPuzzleCard";
import { CorrespondenceCard } from "@/components/CorrespondenceCard";
import { LoadError } from "@/components/LoadError";
import { useAuth } from "@/context/AuthContext";
import { useRemote } from "@/hooks/useRemote";
import { levelById } from "@/lib/aiLevels";
import { loadGame } from "@/lib/savedGame";
import { lastSevenDays } from "@/lib/week";
import { getCampaignProgress, getGameHistory, getProfile } from "@/services/player";
import { getPuzzleStats } from "@/services/puzzles";
import "./Home.css";

/** Maior página que o histórico aceita; sobra para uma semana de jogo. */
const HISTORY_LIMIT = 100;
const loadHistory = () => getGameHistory(HISTORY_LIMIT);

function greeting(hour: number): string {
  if (hour < 5 || hour >= 18) return "Boa noite,";
  return hour < 12 ? "Bom dia," : "Boa tarde,";
}

export function Home() {
  const { user } = useAuth();
  const [now] = useState(() => new Date());
  const [saved] = useState(loadGame);
  const profile = useRemote(getProfile);
  const puzzles = useRemote(getPuzzleStats);
  const campaign = useRemote(getCampaignProgress);
  const history = useRemote(loadHistory);

  const name = profile.data?.full_name ?? user?.full_name ?? "";
  const days = history.data && lastSevenDays(history.data.map((g) => g.played_at), now);

  return (
    <div className="page rise">
      <header className="row">
        <Link to="/perfil" aria-label="Seu perfil">
          <Avatar name={name} src={profile.data?.avatar ?? null} size={58} ring />
        </Link>
        <div className="grow home-greeting">
          <span className="small muted">{greeting(now.getHours())}</span>
          <h1>{name.split(" ")[0]}</h1>
        </div>
        {puzzles.data && (
          <span
            className="constancy"
            aria-label={`Constância: ${puzzles.data.streak} dias seguidos resolvendo problemas`}
            title="Constância: dias seguidos resolvendo problemas"
          >
            <CrownSimpleIcon size={20} weight="duotone" />
            {puzzles.data.streak}
          </span>
        )}
      </header>

      {saved && (
        <Link className="card row card-link" to="/jogar/ia/partida">
          <span className="icon-box icon-box--accent">
            <PlayCircleIcon size={28} weight="duotone" />
          </span>
          <span className="grow">
            <strong>Continuar partida</strong>
            <span className="small muted">Contra a IA · {levelById(saved.difficulty).label}</span>
          </span>
        </Link>
      )}

      {campaign.error && <LoadError message={campaign.error} onRetry={campaign.reload} />}
      {campaign.data && <CampaignCard progress={campaign.data} />}

      <CorrespondenceCard />
      {puzzles.data && <DailyPuzzleCard stats={puzzles.data} />}

      {days && (
        <section className="card stack">
          <div className="row">
            <h2 className="grow">Sua semana</h2>
            <span className="small muted">
              {days.filter((d) => d.games > 0).length} de 7 dias com partida
            </span>
          </div>
          <ol className="week">
            {days.map((d) => (
              <li
                key={d.name}
                className={d.games > 0 ? "week-day week-day--on" : "week-day"}
                aria-current={d.today ? "date" : undefined}
                aria-label={`${d.name}: ${d.games} ${d.games === 1 ? "partida" : "partidas"}`}
              >
                {d.initial}
              </li>
            ))}
          </ol>
        </section>
      )}
    </div>
  );
}
