import { useState } from "react";
import type { FormEvent } from "react";
import { Field } from "@/components/Field";
import { useRemote } from "@/hooks/useRemote";
import { errorText } from "@/services/api";
import { cleanUsername, getProfile, saveUsername } from "@/services/player";

/** Quem não tem nome de usuário não pode ser encontrado: cria aqui mesmo. */
export function OwnUsername({ purpose }: { purpose: string }) {
  const profile = useRemote(getProfile);
  const [value, setValue] = useState("");
  const [saved, setSaved] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  if (!profile.data) return null;
  const current = saved ?? profile.data.username;
  if (current) {
    return (
      <p className="small muted">
        {purpose}, passe o seu nome de usuário: <strong>@{current}</strong>
      </p>
    );
  }

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    setError(null);
    try {
      setSaved((await saveUsername(cleanUsername(value))).username);
    } catch (e) {
      setError(errorText(e));
    }
  };
  return (
    <form className="card username-form" onSubmit={submit}>
      <h2>Crie o seu nome de usuário</h2>
      <p className="small muted">É com ele que os outros jogadores encontram você.</p>
      <Field
        label="Seu nome de usuário"
        type="text"
        autoComplete="off"
        value={value}
        onChange={setValue}
      />
      {error && (
        <p className="error" role="alert">
          {error}
        </p>
      )}
      <button type="submit" className="btn btn--ghost" disabled={!cleanUsername(value)}>
        Salvar
      </button>
    </form>
  );
}
