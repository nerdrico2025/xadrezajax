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
            <RobotIcon size={30} weight="duotone" />
          </span>
          <div className="grow">
            <h2>Contra a IA</h2>
            <p className="small muted">5 níveis · sem rating</p>
          </div>
        </div>
        <Link className="btn btn--accent" to="/jogar/ia">
          Escolher nível
        </Link>
      </section>
      <ComingSoon
        items={[
          { label: "Partida rápida", Icon: LightningIcon },
          { label: "Correspondência", Icon: EnvelopeSimpleIcon },
          { label: "Desafiar amigo", Icon: UsersThreeIcon },
          { label: "Torneios", Icon: TrophyIcon },
        ]}
      />
    </div>
  );
}
