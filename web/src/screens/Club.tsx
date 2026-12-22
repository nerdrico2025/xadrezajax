import { TrophyIcon, UsersThreeIcon } from "@phosphor-icons/react";
import { ComingSoon } from "@/components/ComingSoon";
import { Avatar } from "@/components/Avatar";
import { LoadError } from "@/components/LoadError";
import { useAuth } from "@/context/AuthContext";
import { useRemote } from "@/hooks/useRemote";
import { getLeaderboard } from "@/services/player";
import "./Club.css";

export function Club() {
  const { user } = useAuth();
  const ranking = useRemote(getLeaderboard);

  return (
    <div className="page rise">
      <h1>Clube</h1>
      <section className="stack">
        <h2>Ranking</h2>
        {ranking.error && <LoadError message={ranking.error} onRetry={ranking.reload} />}
        {ranking.data?.length === 0 && (
          <p className="card muted">O ranking aparece depois das primeiras partidas com rating.</p>
        )}
        {ranking.data && ranking.data.length > 0 && (
          <ol className="ranking">
            {ranking.data.map((entry) => {
              const name = entry.username || entry.full_name;
              return (
                <li key={entry.user_id} className={entry.user_id === user?.id ? "is-me" : undefined}>
                  <span className="ranking-position">{entry.rank}</span>
                  <Avatar name={name} src={entry.avatar} size={48} />
                  <strong className="grow">{name}</strong>
                  <span className="ranking-rating">
                    {entry.rating}
                    {entry.provisional && <abbr title="Rating em calibração">?</abbr>}
                  </span>
                </li>
              );
            })}
          </ol>
        )}
      </section>
      <ComingSoon
        items={[
          { label: "Torneios", Icon: TrophyIcon },
          { label: "Equipes", Icon: UsersThreeIcon },
        ]}
      />
    </div>
  );
}
