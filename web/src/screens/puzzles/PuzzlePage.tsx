import { ArrowLeftIcon } from "@phosphor-icons/react";
import type { ReactNode } from "react";
import { Link } from "react-router";

export function PuzzlePage({
  title,
  back = "/treinar",
  aside,
  children,
}: {
  title: string;
  back?: string;
  /** À direita do título. */
  aside?: ReactNode;
  children: ReactNode;
}) {
  return (
    <main className="page page--full">
      <div className="page-head">
        <Link className="icon-btn" to={back} aria-label="Voltar">
          <ArrowLeftIcon size={22} />
        </Link>
        <h1 className="grow">{title}</h1>
        {aside}
      </div>
      {children}
    </main>
  );
}
