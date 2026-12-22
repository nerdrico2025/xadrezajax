import { SparkleIcon } from "@phosphor-icons/react";
import "./Xp.css";

/** XP ganho agora. Não aparece quando não houve. */
export function XpGain({ xp }: { xp: number | null | undefined }) {
  if (!xp) return null;
  return (
    <span className="xp-gain pop">
      <SparkleIcon size={20} weight="fill" />+{xp} XP
    </span>
  );
}
