import { Link } from "react-router";
import { currentCampaignLevel, levelById } from "@/lib/aiLevels";
import { levelImage } from "@/lib/pieces";
import type { CampaignLevelProgress } from "@/services/player";

/** Próximo passo na Campanha: o nível em disputa e as vitórias que faltam. */
export function CampaignCard({ progress }: { progress: CampaignLevelProgress[] }) {
  const id = currentCampaignLevel(progress);
  const row = progress.find((p) => p.nivel === id);
  const needed = row?.vitorias_para_desbloquear ?? 3;
  const wins = Math.min(row?.vitorias ?? 0, needed);
  const finished = row?.selo_concedido ?? false;

  return (
    <section className="card card--highlight stack">
      <div className="row">
        <img className="piece-tile" src={levelImage(id)} alt="" width={64} height={64} />
        <div className="grow">
          <p className="label">{finished ? "Campanha concluída" : "Próximo passo"}</p>
          <h2>Campanha · {levelById(id).label}</h2>
          <div className="progress">
            <div style={{ width: `${(wins / needed) * 100}%` }} />
          </div>
          <p className="small muted">
            {wins} de {needed} vitórias
          </p>
        </div>
      </div>
      <Link className="btn btn--accent" to="/jogar/ia" state={{ level: id }}>
        {finished ? "Jogar contra a IA" : "Jogar a próxima"}
      </Link>
    </section>
  );
}
