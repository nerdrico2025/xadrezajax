import { Link } from "react-router";
import { TopBar } from "@/components/Brand";
import { PieceBox } from "@/components/PieceArt";
import { Avatar } from "@/components/Avatar";
import { LeagueCard } from "@/components/LeagueCard";
import { LoadError } from "@/components/LoadError";
import { useAuth } from "@/context/AuthContext";
import { useRemote } from "@/hooks/useRemote";
import { getFriendRequests, getFriends } from "@/services/friends";
import { getLeaderboard, PROVISIONAL_GAMES } from "@/services/player";
import "./Club.css";

export function Club() {
  const { user } = useAuth();
  const ranking = useRemote(getLeaderboard);

  return (
    <>
      <TopBar />
      <div className="page rise">
        <h1>Clube</h1>
        <LeagueCard />
        <FriendsCard />
        <Link className="card row card-link" to="/clube/arenas">
          <PieceBox piece="q" color="b" />
          <span className="grow">
            <strong>Torneios</strong>
            <span className="small muted">Ao vivo entre os membros: quarta, sábado e domingo</span>
          </span>
        </Link>
        <Link className="card row card-link" to="/clube/equipes">
          <PieceBox piece="r" />
          <span className="grow">
            <strong>Equipes</strong>
            <span className="small muted">Seu XP do mês soma para a equipe</span>
          </span>
        </Link>
        <Link className="card row card-link" to="/clube/torneio">
          <PieceBox piece="k" color="b" />
          <span className="grow">
            <strong>Torneio de treino</strong>
            <span className="small muted">Você e três lendas, todos contra todos</span>
          </span>
        </Link>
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
          {ranking.data?.some((entry) => entry.provisional) && (
            <p className="small muted">
              ? = rating em calibração, provisório até {PROVISIONAL_GAMES} partidas na modalidade.
            </p>
          )}
        </section>
      </div>
    </>
  );
}

function FriendsCard() {
  const friends = useRemote(getFriends).data;
  const requests = useRemote(getFriendRequests).data?.length ?? 0;
  const online = friends?.filter((f) => f.is_online).length ?? 0;
  const parts = [
    requests > 0 && (requests === 1 ? "1 pedido de amizade" : `${requests} pedidos de amizade`),
    friends && friends.length > 0 && `${online} online`,
  ].filter(Boolean);
  return (
    <Link
      className={`card row card-link${requests > 0 ? " card--highlight" : ""}`}
      to="/clube/amigos"
    >
      <PieceBox piece="b" />
      <span className="grow">
        <strong>Amigos</strong>
        <span className="small muted">{parts.join(" · ") || "Adicione quem joga com você"}</span>
      </span>
    </Link>
  );
}
