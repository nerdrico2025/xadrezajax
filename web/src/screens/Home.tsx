import { CrownSimpleIcon } from "@phosphor-icons/react";
import { useState } from "react";
import { Link } from "react-router";
import { TopBar } from "@/components/Brand";
import { CampaignCard } from "@/components/CampaignCard";
import { CorrespondenceCard } from "@/components/CorrespondenceCard";
import { DailyPuzzleCard } from "@/components/DailyPuzzleCard";
import { GoalCard } from "@/components/GoalCard";
import { LeagueTile } from "@/components/LeagueCard";
import { LoadError } from "@/components/LoadError";
import { MistakesCard } from "@/components/MistakesCard";
import { useAuth } from "@/context/AuthContext";
import { useRemote } from "@/hooks/useRemote";
import { levelById } from "@/lib/aiLevels";
import { legendById } from "@/lib/legends";
import { levelImage } from "@/lib/pieces";
import { loadGame } from "@/lib/savedGame";
import { getCampaignProgress } from "@/services/player";
import { getPuzzleStats } from "@/services/puzzles";
import { getXp } from "@/services/xp";
import "./Home.css";

function greeting(hour: number): string {
  if (hour < 5 || hour >= 18) return "Boa noite";
  return hour < 12 ? "Bom dia" : "Boa tarde";
}

export function Home() {
  const { user } = useAuth();
  const [now] = useState(() => new Date());
  const [saved] = useState(loadGame);
  const puzzles = useRemote(getPuzzleStats);
  const campaign = useRemote(getCampaignProgress);
  const xp = useRemote(getXp);

  const name = user?.full_name.split(" ")[0];

  return (
    <>
      <TopBar>
        {xp.data && (
          <span
            className="topbar-chip"
            role="img"
            aria-label={`Constância, em dias com a meta cumprida: ${xp.data.constancy}`}
            title="Constância: dias com a meta cumprida"
          >
            <CrownSimpleIcon size={18} weight="fill" />
            {xp.data.constancy === 1 ? "1 dia" : `${xp.data.constancy} dias`}
          </span>
        )}
      </TopBar>
      <div className="page rise">
        <h1>
          {greeting(now.getHours())}
          {name && `, ${name}`}
        </h1>

        {campaign.error && <LoadError message={campaign.error} onRetry={campaign.reload} />}
        {campaign.data && <CampaignCard progress={campaign.data} />}

        {saved && (
          <Link className="card row card-link" to="/jogar/ia/partida">
            <img
              className="piece-tile"
              src={legendById(saved.legend)?.image ?? levelImage(saved.difficulty)}
              alt=""
              width={52}
              height={52}
            />
            <span className="grow">
              <strong>Continuar partida</strong>
              <span className="small muted">
                {legendById(saved.legend)?.name ?? "Contra a IA"} ·{" "}
                {levelById(saved.difficulty).label}
              </span>
            </span>
          </Link>
        )}

        {puzzles.data && <DailyPuzzleCard stats={puzzles.data} />}

        {xp.error && <LoadError message={xp.error} onRetry={xp.reload} />}
        <div className="home-pair">
          {xp.data && <GoalCard xp={xp.data} />}
          <LeagueTile />
        </div>

        <CorrespondenceCard />
        <MistakesCard onlyDue />
      </div>
    </>
  );
}
