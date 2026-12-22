import { ArrowLeftIcon } from "@phosphor-icons/react";
import { useEffect, useState } from "react";
import type { FormEvent } from "react";
import { Link } from "react-router";
import { Avatar } from "@/components/Avatar";
import { Field } from "@/components/Field";
import { LoadError } from "@/components/LoadError";
import { OwnUsername } from "@/components/OwnUsername";
import { Sheet } from "@/components/Sheet";
import { useAuth } from "@/context/AuthContext";
import { useOnlineGame } from "@/context/OnlineGameContext";
import { useRemote } from "@/hooks/useRemote";
import type { PlayerColor } from "@/lib/aiLevels";
import { ONLINE_TIMES } from "@/lib/onlineGame";
import { errorText } from "@/services/api";
import {
  acceptFriend,
  getFriendRequests,
  getFriends,
  removeFriend,
  requestFriend,
} from "@/services/friends";
import type { Friend } from "@/services/friends";
import { cleanUsername, getProfile, playerCard } from "@/services/player";
import "./Friends.css";

const POLL_MS = 15_000;

export function Friends() {
  const friends = useRemote(getFriends);
  const requests = useRemote(getFriendRequests);
  const [openId, setOpenId] = useState<number | null>(null);
  const [error, setError] = useState<string | null>(null);

  // Quem está online muda a toda hora.
  const { reload: reloadFriends } = friends;
  const { reload: reloadRequests } = requests;
  useEffect(() => {
    const timer = setInterval(() => {
      if (document.hidden) return;
      reloadFriends();
      reloadRequests();
    }, POLL_MS);
    return () => clearInterval(timer);
  }, [reloadFriends, reloadRequests]);

  const run = async (action: Promise<unknown>) => {
    setError(null);
    try {
      await action;
    } catch (e) {
      setError(errorText(e));
    }
    reloadFriends();
    reloadRequests();
  };

  const loadError = friends.error ?? requests.error;
  return (
    <main className="page page--full">
      <div className="page-head">
        <Link className="icon-btn" to="/clube" aria-label="Voltar">
          <ArrowLeftIcon size={22} />
        </Link>
        <h1>Amigos</h1>
      </div>

      {loadError && (
        <LoadError
          message={loadError}
          onRetry={() => {
            reloadFriends();
            reloadRequests();
          }}
        />
      )}
      {error && (
        <p className="error" role="alert">
          {error}
        </p>
      )}

      {requests.data && requests.data.length > 0 && (
        <section className="stack">
          <h2>Pedidos</h2>
          {requests.data.map((request) => (
            <div key={request.id} className="card card--highlight stack">
              <div className="row">
                <Avatar name={request.full_name} src={request.avatar} size={52} />
                <PlayerName {...request} />
              </div>
              <div className="friend-actions">
                <button
                  type="button"
                  className="btn btn--accent btn--small"
                  onClick={() => run(acceptFriend(request.id))}
                >
                  Aceitar
                </button>
                <button
                  type="button"
                  className="btn btn--ghost btn--small"
                  onClick={() => run(removeFriend(request.id))}
                >
                  Recusar
                </button>
              </div>
            </div>
          ))}
        </section>
      )}

      {friends.data && friends.data.length > 0 && (
        <section className="stack">
          {friends.data.map((friend) => (
            <FriendRow
              key={friend.id}
              friend={friend}
              open={openId === friend.id}
              onToggle={() => setOpenId(openId === friend.id ? null : friend.id)}
              onRemove={() => run(removeFriend(friend.friendship_id))}
            />
          ))}
        </section>
      )}

      <AddFriend />
      <OwnUsername purpose="Para ser adicionado" />
    </main>
  );
}

function PlayerName({ full_name, username }: Pick<Friend, "full_name" | "username">) {
  return (
    <span className="grow">
      <strong>{full_name}</strong>
      {username && <span className="small muted">@{username}</span>}
    </span>
  );
}

interface FriendRowProps {
  friend: Friend;
  open: boolean;
  onToggle: () => void;
  onRemove: () => void;
}

function FriendRow({ friend, open, onToggle, onRemove }: FriendRowProps) {
  const [removing, setRemoving] = useState(false);
  return (
    <div className="card stack">
      <button type="button" className="row friend friend-toggle" aria-expanded={open} onClick={onToggle}>
        <Avatar name={friend.full_name} src={friend.avatar} size={52} />
        <PlayerName {...friend} />
        <span className={friend.is_online ? "chip chip--online" : "chip"}>
          {friend.is_online ? "Online" : "Offline"}
        </span>
      </button>
      {open && (
        <>
          <Challenge friend={friend} />
          <button type="button" className="btn btn--quiet btn--small" onClick={() => setRemoving(true)}>
            Desfazer amizade
          </button>
        </>
      )}
      {removing && (
        <Sheet
          title={`Desfazer a amizade com ${friend.full_name}?`}
          confirmLabel="Desfazer"
          danger
          onConfirm={() => {
            setRemoving(false);
            onRemove();
          }}
          onCancel={() => setRemoving(false)}
        />
      )}
    </div>
  );
}

function Challenge({ friend }: { friend: Friend }) {
  const { user } = useAuth();
  const { state, invite } = useOnlineGame();
  const profile = useRemote(getProfile);
  const [seconds, setSeconds] = useState(600);
  const [color, setColor] = useState<PlayerColor>("w");

  if (!friend.is_online) {
    return (
      <>
        <p className="small muted">
          Para jogar ao vivo, {friend.full_name} precisa estar com o app aberto.
        </p>
        <Link className="btn btn--ghost" to="/jogar/correspondencia/nova">
          Jogar por correspondência
        </Link>
      </>
    );
  }

  const send = () =>
    invite(
      { id: friend.id, name: friend.full_name },
      { ...playerCard(user!, profile.data, seconds), time_control: seconds, color }
    );
  return (
    <>
      <div className="choices challenge-times" role="group" aria-label="Tempo por jogador">
        {ONLINE_TIMES.map((time) => (
          <button
            key={time}
            type="button"
            className="choice"
            aria-pressed={seconds === time}
            onClick={() => setSeconds(time)}
          >
            {time / 60} min
          </button>
        ))}
      </div>
      <div className="choices challenge-colors" role="group" aria-label="Suas peças">
        {(["w", "b"] as const).map((option) => (
          <button
            key={option}
            type="button"
            className="choice"
            aria-pressed={color === option}
            onClick={() => setColor(option)}
          >
            {option === "w" ? "Brancas" : "Pretas"}
          </button>
        ))}
      </div>
      <button
        type="button"
        className="btn btn--accent"
        disabled={!state.online || state.phase === "playing"}
        onClick={send}
      >
        Desafiar agora
      </button>
    </>
  );
}

function AddFriend() {
  const [username, setUsername] = useState("");
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState<{ text: string; ok: boolean } | null>(null);

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    const name = cleanUsername(username);
    setBusy(true);
    setMessage(null);
    try {
      await requestFriend(name);
      setMessage({ text: `Pedido enviado para @${name}.`, ok: true });
      setUsername("");
    } catch (e) {
      setMessage({ text: errorText(e), ok: false });
    }
    setBusy(false);
  };

  return (
    <form className="card username-form" onSubmit={submit}>
      <h2>Adicionar amigo</h2>
      <Field
        label="Nome de usuário do amigo"
        type="text"
        autoComplete="off"
        autoCapitalize="none"
        value={username}
        onChange={setUsername}
      />
      {message && (
        <p className={message.ok ? "is-done" : "error"} role={message.ok ? "status" : "alert"}>
          {message.text}
        </p>
      )}
      <button
        type="submit"
        className="btn btn--ghost"
        disabled={busy || !cleanUsername(username)}
      >
        Enviar pedido
      </button>
    </form>
  );
}
