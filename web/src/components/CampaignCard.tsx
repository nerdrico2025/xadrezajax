import { Link } from "react-router";
import { currentCampaignLevel, levelById } from "@/lib/aiLevels";
import { levelImage } from "@/lib/pieces";
import type { CampaignLevelProgress } from "@/services/player";
import "./CampaignCard.css";

/** Próximo passo na Campanha: o nível em disputa e as vitórias que faltam. */
export function CampaignCard({ progress }: { progress: CampaignLevelProgress[] }) {
  const id = currentCampaignLevel(progress);
  const row = progress.find((p) => p.nivel === id);
  const needed = row?.vitorias_para_desbloquear ?? 3;
  const wins = Math.min(row?.vitorias ?? 0, needed);
  const finished = row?.selo_concedido ?? false;

  return (
    <section className="card card--dark stack">
      <div className="row">
        <div className="grow">
          <p className="label">{finished ? "Campanha concluída" : "Campanha contra a IA"}</p>
          <h2>Nível {levelById(id).label}</h2>
          <p className="muted">
            {wins} de {needed} vitórias
          </p>
          <div className="wins" aria-hidden="true">
            {Array.from({ length: needed }, (_, i) => (
              <span key={i} className={i < wins ? "is-won" : undefined} />
            ))}
          </div>
        </div>
        <img src={levelImage(id)} alt="" width={116} height={116} />
      </div>
      <Link className="btn btn--accent" to="/jogar/ia" state={{ level: id }}>
        {finished ? "Jogar contra a IA" : "Jogar a próxima"}
      </Link>
    </section>
  );
}
