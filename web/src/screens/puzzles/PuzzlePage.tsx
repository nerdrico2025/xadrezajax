import { ArrowLeftIcon } from "@phosphor-icons/react";
import type { ReactNode } from "react";
import { Link } from "react-router";

export function PuzzlePage({
  title,
  back = "/treinar",
  children,
}: {
  title: string;
  back?: string;
  children: ReactNode;
}) {
  return (
    <main className="page page--full">
      <div className="page-head">
        <Link className="icon-btn" to={back} aria-label="Voltar">
          <ArrowLeftIcon size={22} />
        </Link>
        <h1>{title}</h1>
      </div>
      {children}
    </main>
  );
}
