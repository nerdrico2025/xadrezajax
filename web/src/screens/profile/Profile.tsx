import {
  CrownSimpleIcon,
  PencilSimpleIcon,
  SignOutIcon,
} from "@phosphor-icons/react";
import { useState } from "react";
import { Link } from "react-router";
import { TopBar } from "@/components/Brand";
import { PieceBox } from "@/components/PieceArt";
import { Avatar } from "@/components/Avatar";
import { LoadError } from "@/components/LoadError";
import { NotificationsCard } from "@/components/NotificationsCard";
import { Sheet } from "@/components/Sheet";
import { useAuth } from "@/context/AuthContext";
import { useRemote } from "@/hooks/useRemote";
import { badgeImage } from "@/lib/badges";
import { disableNotifications } from "@/services/notifications";
import { getAchievements, getProfile } from "@/services/player";
import type { StatsBlock } from "@/services/player";
import { getSubscription, isPremium } from "@/services/subscription";
import { PhasesCard } from "./PhasesCard";
import { RatingCard } from "./RatingCard";
import "./Profile.css";

export function Profile() {
  const { user, signOut } = useAuth();
  const profile = useRemote(getProfile);
  const achievements = useRemote(getAchievements);
  const subscription = useRemote(getSubscription);
  const [confirming, setConfirming] = useState(false);

  const leave = async () => {
    // Quem usar o aparelho depois não recebe os avisos desta conta. Sem internet,
    // sai do mesmo jeito.
    const wait = new Promise((done) => setTimeout(done, 3000));
    await Promise.race([disableNotifications().catch(() => {}), wait]);
    signOut();
  };

  const name = profile.data?.full_name ?? user?.full_name ?? "";
  const earned = achievements.data?.filter((a) => a.conquistada).length;

  return (
    <>
      <TopBar />
      <div className="page rise">
        <header className="profile-head">
          <Avatar name={name} src={profile.data?.avatar ?? null} size={112} ring />
          <h1>{name}</h1>
          {profile.data?.username && <p className="muted">@{profile.data.username}</p>}
          <Link className="btn btn--ghost btn--small" to="/perfil/editar">
            <PencilSimpleIcon size={18} weight="duotone" />
            Editar perfil
          </Link>
        </header>

        {profile.error && <LoadError message={profile.error} onRetry={profile.reload} />}
        {profile.data && (
          <>
            <RatingCard ratings={profile.data.ratings} />
            <Stats title="Com rating" stats={profile.data.stats_ranked} />
            <Stats title="Contra a IA e sem relógio" stats={profile.data.stats_casual} />
          </>
        )}

        <PhasesCard />

        <Link className="card row card-link" to="/perfil/partidas">
          <PieceBox piece="n" />
          <span className="grow">
            <strong>Suas partidas</strong>
            <span className="small muted">Histórico e análise</span>
          </span>
        </Link>

        {achievements.error && (
          <LoadError message={achievements.error} onRetry={achievements.reload} />
        )}
        {achievements.data && (
          <section className="card stack">
            <div className="row">
              <h2 className="grow">Conquistas</h2>
              <span className="chip">
                {earned}/{achievements.data.length}
              </span>
            </div>
            <ul className="badges">
              {achievements.data.map((a) => (
                <li key={a.code} className={a.conquistada ? undefined : "is-locked"}>
                  <img src={badgeImage(a.code)} alt="" width={72} height={72} />
                  <strong>{a.nome}</strong>
                  <span className="muted">
                    {!a.conquistada && a.progresso
                      ? `${a.progresso.atual} de ${a.progresso.alvo}`
                      : a.descricao}
                  </span>
                </li>
              ))}
            </ul>
          </section>
        )}

        <Link className="card row card-link" to="/assinatura">
          <span className="icon-box">
            <CrownSimpleIcon size={28} weight="duotone" />
          </span>
          <span className="grow">
            <strong>Assinatura</strong>
            {subscription.data && (
              <span className="small muted">
                {isPremium(subscription.data) ? "Premium" : "Plano grátis"}
              </span>
            )}
          </span>
        </Link>

        <NotificationsCard />

        <button type="button" className="btn btn--quiet" onClick={() => setConfirming(true)}>
          <SignOutIcon size={20} weight="duotone" />
          Sair da conta
        </button>
        {confirming && (
          <Sheet
            title="Sair da conta?"
            confirmLabel="Sair"
            danger
            onConfirm={leave}
            onCancel={() => setConfirming(false)}
          >
            Seu progresso fica salvo. É só entrar de novo.
          </Sheet>
        )}
      </div>
    </>
  );
}

function Stats({ title, stats }: { title: string; stats: StatsBlock }) {
  return (
    <section className="card stack">
      <h2>{title}</h2>
      <div className="figures">
        <div>
          <strong>{stats.wins}</strong>
          <span>vitórias</span>
        </div>
        <div>
          <strong>{stats.draws}</strong>
          <span>empates</span>
        </div>
        <div>
          <strong>{stats.losses}</strong>
          <span>derrotas</span>
        </div>
      </div>
    </section>
  );
}
