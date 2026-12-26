import { Link } from "react-router";
import { LoadError } from "@/components/LoadError";
import { useNow } from "@/hooks/useNow";
import { useRemote } from "@/hooks/useRemote";
import { timeLeft } from "@/lib/correspondence";
import { pieceImage } from "@/lib/pieces";
import { PuzzlePage } from "@/screens/puzzles/PuzzlePage";
import { getTeams } from "@/services/teams";
import type { TeamSummary } from "@/services/teams";
import "@/screens/Club.css";

export function Teams() {
  const { data, error, reload } = useRemote(getTeams);
  const now = useNow(60_000);
  return (
    <PuzzlePage title="Equipes" back="/clube">
      <p className="muted">
        {data && data.mine === null
          ? "Escolha uma equipe. O XP que você ganhar no mês soma para ela."
          : "O XP que você ganha no mês soma para a sua equipe."}
      </p>
      {error && <LoadError message={error} onRetry={reload} />}
      {data?.teams.map((team) => (
        <TeamCard key={team.id} team={team} mine={team.id === data.mine} />
      ))}
      {data && (
        <p className="small muted">O placar do mês termina em {timeLeft(data.ends_at, now)}.</p>
      )}
    </PuzzlePage>
  );
}

function TeamCard({ team, mine }: { team: TeamSummary; mine: boolean }) {
  return (
    <Link
      className={`card row card-link${mine ? " card--highlight" : ""}`}
      to={`/clube/equipes/${team.id}`}
    >
      <span className="ranking-position">{team.rank}</span>
      <img
        className="piece-tile"
        src={pieceImage("w", team.piece)}
        alt=""
        width={56}
        height={56}
      />
      <span className="grow">
        <strong>{team.name}</strong>
        <span className="small muted">
          {team.members === 1 ? "1 membro" : `${team.members} membros`}
          {team.rating !== null && ` · rating médio ${team.rating}`}
        </span>
        {mine && <span className="small">Sua equipe</span>}
      </span>
      <span className="ranking-rating">{team.points} XP</span>
    </Link>
  );
}
