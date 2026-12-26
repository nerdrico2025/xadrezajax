import { EnvelopeSimpleIcon } from "@phosphor-icons/react";
import { Link } from "react-router";
import { useRemote } from "@/hooks/useRemote";
import { isChallengeToMe, isMyMove } from "@/lib/correspondence";
import { listCorrespondence } from "@/services/correspondence";

/** Aviso no Início: só aparece quando alguém espera este jogador. */
export function CorrespondenceCard() {
  const { data: games } = useRemote(listCorrespondence);
  const turns = games?.filter(isMyMove).length ?? 0;
  const challenges = games?.filter(isChallengeToMe).length ?? 0;
  if (turns + challenges === 0) return null;

  const parts = [
    turns > 0 && `Sua vez em ${turns === 1 ? "1 partida" : `${turns} partidas`}`,
    challenges > 0 && (challenges === 1 ? "1 desafio recebido" : `${challenges} desafios recebidos`),
  ].filter(Boolean);
  return (
    <Link className="card row card-link" to="/jogar/correspondencia">
      <span className="icon-box icon-box--accent">
        <EnvelopeSimpleIcon size={28} weight="duotone" />
      </span>
      <span className="grow">
        <strong>Correspondência</strong>
        <span className="small muted">{parts.join(" · ")}</span>
      </span>
    </Link>
  );
}
