import {
  EnvelopeSimpleIcon,
  LightningIcon,
  RobotIcon,
  TrophyIcon,
  UsersThreeIcon,
} from "@phosphor-icons/react";
import { Link } from "react-router";
import { ComingSoon } from "@/components/ComingSoon";

export function Play() {
  return (
    <div className="page rise">
      <h1>Jogar</h1>
      <section className="card card--highlight stack">
        <div className="row">
          <span className="icon-box icon-box--accent">
            <LightningIcon size={30} weight="duotone" />
          </span>
          <div className="grow">
            <h2>Partida rápida</h2>
            <p className="small muted">Contra outro jogador · vale rating</p>
          </div>
        </div>
        <Link className="btn btn--accent" to="/jogar/online">
          Jogar agora
        </Link>
      </section>
      <section className="card stack">
        <div className="row">
          <span className="icon-box">
            <RobotIcon size={30} weight="duotone" />
          </span>
          <div className="grow">
            <h2>Contra a IA</h2>
            <p className="small muted">5 níveis · sem rating</p>
          </div>
        </div>
        <Link className="btn btn--ghost" to="/jogar/ia">
          Escolher nível
        </Link>
      </section>
      <Link className="card row card-link" to="/jogar/correspondencia">
        <span className="icon-box">
          <EnvelopeSimpleIcon size={30} weight="duotone" />
        </span>
        <span className="grow">
          <strong>Correspondência</strong>
          <span className="small muted">Dias para cada lance · vale rating</span>
        </span>
      </Link>
      <ComingSoon
        items={[
          { label: "Desafiar amigo", Icon: UsersThreeIcon },
          { label: "Torneios", Icon: TrophyIcon },
        ]}
      />
    </div>
  );
}
