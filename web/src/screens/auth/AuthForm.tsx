import { ArrowLeftIcon } from "@phosphor-icons/react";
import { useState } from "react";
import type { FormEvent, InputHTMLAttributes, ReactNode } from "react";
import { Link } from "react-router";
import { errorText } from "@/services/api";

interface FieldProps extends Omit<InputHTMLAttributes<HTMLInputElement>, "onChange"> {
  label: string;
  onChange: (value: string) => void;
}

export function Field({ label, onChange, ...input }: FieldProps) {
  return (
    <label className="field">
      {label}
      <input required {...input} onChange={(e) => onChange(e.target.value)} />
    </label>
  );
}

/** As mesmas regras do servidor, para avisar antes de enviar. */
export function passwordProblem(password: string, confirmation: string): string | null {
  if (password.length < 8) return "A senha precisa ter pelo menos 8 caracteres.";
  if (!/[A-Za-z]/.test(password) || !/\d/.test(password)) {
    return "A senha precisa ter letras e números.";
  }
  return password === confirmation ? null : "As senhas não coincidem.";
}

interface AuthFormProps {
  title: string;
  submitLabel: string;
  /** Lança para mostrar o erro no formulário. */
  onSubmit: () => Promise<void>;
  /** Devolve a mensagem do primeiro problema, ou null. */
  validate?: () => string | null;
  notice?: string | null;
  children: ReactNode;
  footer?: ReactNode;
}

export function AuthForm(props: AuthFormProps) {
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    const problem = props.validate?.() ?? null;
    setError(problem);
    if (problem) return;
    setBusy(true);
    try {
      await props.onSubmit();
    } catch (err) {
      setError(errorText(err));
    } finally {
      setBusy(false);
    }
  };

  return (
    <main className="page page--full">
      <div className="page-head">
        <Link className="icon-btn" to="/bem-vindo" aria-label="Voltar">
          <ArrowLeftIcon size={22} />
        </Link>
        <h1>{props.title}</h1>
      </div>
      {props.notice && (
        <p className="card" role="status">
          {props.notice}
        </p>
      )}
      <form className="stack" onSubmit={handleSubmit}>
        {props.children}
        {error && (
          <p className="error" role="alert">
            {error}
          </p>
        )}
        <button className="btn btn--accent" disabled={busy}>
          {busy ? "Aguarde…" : props.submitLabel}
        </button>
      </form>
      {props.footer}
    </main>
  );
}
