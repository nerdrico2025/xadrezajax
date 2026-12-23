import { useCallback, useState } from "react";
import { useParams } from "react-router";
import { Avatar } from "@/components/Avatar";
import { LoadError } from "@/components/LoadError";
import { Sheet } from "@/components/Sheet";
import { useAuth } from "@/context/AuthContext";
import { useRemote } from "@/hooks/useRemote";
import { pieceImage } from "@/lib/pieces";
import { PuzzlePage } from "@/screens/puzzles/PuzzlePage";
import { errorText } from "@/services/api";
import { getTeam, joinTeam, leaveTeam } from "@/services/teams";
import type { TeamDetails } from "@/services/teams";
import "@/screens/Club.css";
import "./Teams.css";

export function TeamPage() {
  const id = Number(useParams().id);
  const load = useCallback(() => getTeam(id), [id]);
  const { data, error, reload } = useRemote(load);
  return (
    <PuzzlePage title={data?.name ?? "Equipe"} back="/clube/equipes">
      {error && <LoadError message={error} onRetry={reload} />}
      {data && <Details team={data} onChanged={reload} />}
    </PuzzlePage>
  );
}

function Details({ team, onChanged }: { team: TeamDetails; onChanged: () => void }) {
  const { user } = useAuth();
  const [confirming, setConfirming] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const change = async () => {
    setConfirming(false);
    setBusy(true);
    setError(null);
    try {
      await (team.joined ? leaveTeam(team.id) : joinTeam(team.id));
      onChanged();
    } catch (e) {
      setError(errorText(e));
    } finally {
      setBusy(false);
    }
  };

  return (
    <>
      <img
        className="piece-tile team-piece"
        src={pieceImage("w", team.piece)}
        alt=""
        width={120}
        height={120}
      />
      {!team.joined && (
        <button
          type="button"
          className="btn btn--accent"
          disabled={busy}
          onClick={() => (team.has_other_team ? setConfirming(true) : change())}
        >
          {busy ? "Aguarde…" : "Entrar na equipe"}
        </button>
      )}
      {error && (
        <p className="error" role="alert">
          {error}
        </p>
      )}

      <section className="stack">
        <h2>Membros</h2>
        {team.members.length === 0 && (
          <p className="card muted">Ninguém ainda. Seja a primeira pessoa.</p>
        )}
        <ol className="ranking">
          {team.members.map((member) => (
            <li key={member.user_id} className={member.user_id === user?.id ? "is-me" : undefined}>
              <Avatar name={member.name} src={member.avatar} size={48} />
              <span className="grow">
                <strong>{member.name}</strong>
                <span className="small muted">rating {member.rating}</span>
              </span>
              <span className="ranking-rating">{member.points} XP</span>
            </li>
          ))}
        </ol>
      </section>

      {team.joined && (
        <button
          type="button"
          className="btn btn--ghost"
          disabled={busy}
          onClick={() => setConfirming(true)}
        >
          Sair da equipe
        </button>
      )}
      {confirming && (
        <Sheet
          title={team.joined ? "Sair da equipe?" : "Trocar de equipe?"}
          confirmLabel={team.joined ? "Sair" : "Trocar"}
          danger={team.joined}
          onConfirm={change}
          onCancel={() => setConfirming(false)}
        >
          {team.joined
            ? "Seus pontos do mês deixam de contar para ela."
            : "Você sai da equipe atual e começa do zero nesta."}
        </Sheet>
      )}
    </>
  );
}
