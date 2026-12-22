import { ArrowsClockwiseIcon, PathIcon, PuzzlePieceIcon, UserFocusIcon } from "@phosphor-icons/react";
import { ComingSoon } from "@/components/ComingSoon";

export function Train() {
  return (
    <div className="page rise">
      <h1>Treinar</h1>
      <ComingSoon
        items={[
          { label: "Problema do dia", Icon: PuzzlePieceIcon },
          { label: "Trilha guiada", Icon: PathIcon },
          { label: "Meus erros", Icon: ArrowsClockwiseIcon },
          { label: "Lendas", Icon: UserFocusIcon },
        ]}
      />
    </div>
  );
}
