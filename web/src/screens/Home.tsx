import { CrownSimpleIcon, PlayCircleIcon } from "@phosphor-icons/react";
import { useState } from "react";
import { Link } from "react-router";
import { Avatar } from "@/components/Avatar";
import { CampaignCard } from "@/components/CampaignCard";
import { DailyPuzzleCard } from "@/components/DailyPuzzleCard";
import { CorrespondenceCard } from "@/components/CorrespondenceCard";
import { GoalCard } from "@/components/GoalCard";
import { LeagueCard } from "@/components/LeagueCard";
import { MistakesCard } from "@/components/MistakesCard";
import { LoadError } from "@/components/LoadError";
import { useAuth } from "@/context/AuthContext";
import { useRemote } from "@/hooks/useRemote";
import { levelById } from "@/lib/aiLevels";
import { legendById } from "@/lib/legends";
import { loadGame } from "@/lib/savedGame";
import { getCampaignProgress, getProfile } from "@/services/player";
import { getPuzzleStats } from "@/services/puzzles";
import { getXp } from "@/services/xp";
import "./Home.css";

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
  const xp = useRemote(getXp);

  const name = profile.data?.full_name ?? user?.full_name ?? "";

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
        {xp.data && (
          <span
            className="constancy"
            role="img"
            aria-label={`Constância, em dias com a meta cumprida: ${xp.data.constancy}`}
            title="Constância: dias com a meta cumprida"
          >
            <CrownSimpleIcon size={20} weight="duotone" />
            {xp.data.constancy}
          </span>
        )}
      </header>

      {xp.error && <LoadError message={xp.error} onRetry={xp.reload} />}
      {xp.data && <GoalCard xp={xp.data} />}

      {saved && (
        <Link className="card row card-link" to="/jogar/ia/partida">
          <span className="icon-box icon-box--accent">
            <PlayCircleIcon size={28} weight="duotone" />
          </span>
          <span className="grow">
            <strong>Continuar partida</strong>
            <span className="small muted">{legendById(saved.legend)?.name ?? "Contra a IA"} ·{" "}
              {levelById(saved.difficulty).label}</span>
          </span>
        </Link>
      )}

      {campaign.error && <LoadError message={campaign.error} onRetry={campaign.reload} />}
      {campaign.data && <CampaignCard progress={campaign.data} />}

      <LeagueCard />
      <CorrespondenceCard />
      <MistakesCard onlyDue />
      {puzzles.data && <DailyPuzzleCard stats={puzzles.data} />}
    </div>
  );
}
