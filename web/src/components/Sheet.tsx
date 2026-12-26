import { useEffect, useRef } from "react";
import type { ReactNode } from "react";

interface SheetProps {
  title: string;
  children?: ReactNode;
  /** Sem ele, a folha só tem o botão de fechar. */
  confirmLabel?: string;
  danger?: boolean;
  onConfirm?: () => void;
  cancelLabel?: string;
  onCancel: () => void;
}

/** Folha de confirmação. Renderize só enquanto estiver aberta. */
export function Sheet(props: SheetProps) {
  const ref = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = ref.current;
    dialog?.showModal();
    return () => dialog?.close();
  }, []);

  return (
    <dialog
      ref={ref}
      className="sheet rise"
      aria-label={props.title}
      onCancel={(e) => {
        e.preventDefault();
        props.onCancel();
      }}
      onClick={(e) => e.target === ref.current && props.onCancel()}
    >
      <div className="stack">
        <h2>{props.title}</h2>
        {props.children && <p className="muted">{props.children}</p>}
        {props.confirmLabel && (
          <button
            type="button"
            className={`btn ${props.danger ? "btn--danger" : "btn--accent"}`}
            onClick={props.onConfirm}
          >
            {props.confirmLabel}
          </button>
        )}
        <button type="button" className="btn btn--ghost" onClick={props.onCancel}>
          {props.cancelLabel ?? "Voltar"}
        </button>
      </div>
    </dialog>
  );
}
