import { Link } from "react-router";
import { PieceBox } from "@/components/PieceArt";
import { useRemote } from "@/hooks/useRemote";
import { getMistakes } from "@/services/mistakes";

/** Atalho para Meus erros. Com `onlyDue`, some quando não há o que revisar. */
export function MistakesCard({ onlyDue = false }: { onlyDue?: boolean }) {
  const { data } = useRemote(getMistakes);
  const pending = Boolean(data?.next);
  if (onlyDue && !pending) return null;
  return (
    <Link className="card row card-link" to="/treinar/erros">
      <PieceBox piece="b" color="b" />
      <span className="grow">
        <strong>Meus erros</strong>
        <span className="small muted">
          {pending
            ? data!.due === 1
              ? "1 posição das suas partidas para revisar"
              : `${data!.due} posições das suas partidas para revisar`
            : "Os erros das suas partidas viram exercícios"}
        </span>
      </span>
    </Link>
  );
}
