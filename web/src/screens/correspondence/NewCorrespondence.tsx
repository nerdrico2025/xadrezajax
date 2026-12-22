import { ArrowLeftIcon } from "@phosphor-icons/react";
import { useState } from "react";
import type { FormEvent } from "react";
import { Link, useNavigate } from "react-router";
import { Avatar } from "@/components/Avatar";
import { Field } from "@/components/Field";
import { useRemote } from "@/hooks/useRemote";
import { daysLabel } from "@/lib/correspondence";
import { errorText } from "@/services/api";
import { challenge, getFriends, isGameLimit, joinQueue } from "@/services/correspondence";
import type { DaysPerMove } from "@/services/correspondence";
import { getProfile, saveUsername } from "@/services/player";
import "./Correspondence.css";

const LIST = "/jogar/correspondencia";
const DAYS: DaysPerMove[] = [1, 3, 7];

/** Aceita o nome colado com "@". */
const cleanUsername = (value: string): string => value.trim().replace(/^@/, "");

export function NewCorrespondence() {
  const navigate = useNavigate();
  const friends = useRemote(getFriends);
  const [days, setDays] = useState<DaysPerMove>(3);
  const [username, setUsername] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const run = async (action: () => Promise<string>) => {
    setBusy(true);
    setError(null);
    try {
      navigate(await action(), { replace: true });
    } catch (e) {
      setError(
        isGameLimit(e)
          ? "Você já tem 2 partidas em andamento, o limite do plano grátis. Termine uma para começar outra."
          : errorText(e)
      );
      setBusy(false);
    }
  };

  const findAnyone = () =>
    run(async () => {
      const found = await joinQueue(days);
      return found.queued ? LIST : `${LIST}/${found.id}`;
    });

  const challengePlayer = (name: string) =>
    run(async () => {
      await challenge(name, days);
      return LIST;
    });

  const submit = (e: FormEvent) => {
    e.preventDefault();
    challengePlayer(cleanUsername(username));
  };

  const challengeable = friends.data?.filter((f) => f.username) ?? [];
  return (
    <main className="page page--full">
      <div className="page-head">
        <Link className="icon-btn" to={LIST} aria-label="Voltar">
          <ArrowLeftIcon size={22} />
        </Link>
        <h1>Nova partida</h1>
      </div>

      <section className="stack">
        <h2>Tempo para cada lance</h2>
        <div className="choices">
          {DAYS.map((option) => (
            <button
              key={option}
              type="button"
              className="choice"
              aria-pressed={days === option}
              onClick={() => setDays(option)}
            >
              {daysLabel(option)}
            </button>
          ))}
        </div>
      </section>

      {error && (
        <p className="error" role="alert">
          {error}
        </p>
      )}

      <button type="button" className="btn btn--accent" disabled={busy} onClick={findAnyone}>
        Procurar adversário
      </button>

      <section className="card stack">
        <h2>Desafiar alguém</h2>
        <form className="username-form" onSubmit={submit}>
          <Field
            label="Nome de usuário do adversário"
            type="text"
            autoComplete="off"
            value={username}
            onChange={setUsername}
          />
          <button
            type="submit"
            className="btn btn--ghost"
            disabled={busy || !cleanUsername(username)}
          >
            Desafiar
          </button>
        </form>
        {challengeable.map((friend) => (
          <button
            key={friend.id}
            type="button"
            className="row choice friend tool"
            disabled={busy}
            onClick={() => challengePlayer(friend.username!)}
          >
            <Avatar name={friend.full_name} src={friend.avatar} size={44} />
            <span className="grow">
              <strong>{friend.full_name}</strong>
              <span className="small muted">@{friend.username}</span>
            </span>
          </button>
        ))}
      </section>

      <OwnUsername />
    </main>
  );
}

/** Quem não tem nome de usuário não pode ser desafiado: cria aqui mesmo. */
function OwnUsername() {
  const profile = useRemote(getProfile);
  const [value, setValue] = useState("");
  const [saved, setSaved] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  if (!profile.data) return null;
  const current = saved ?? profile.data.username;
  if (current) {
    return (
      <p className="small muted">
        Para ser desafiado, passe o seu nome de usuário: <strong>@{current}</strong>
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
      <p className="small muted">É com ele que os outros jogadores desafiam você.</p>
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
