import { ArrowLeftIcon, CameraIcon, LockSimpleIcon } from "@phosphor-icons/react";
import { useEffect, useState } from "react";
import type { FormEvent } from "react";
import { Link, useNavigate } from "react-router";
import { Avatar } from "@/components/Avatar";
import { Field } from "@/components/Field";
import { LoadError } from "@/components/LoadError";
import { useAuth } from "@/context/AuthContext";
import { useRemote } from "@/hooks/useRemote";
import { AJAX_AVATARS } from "@/lib/avatars";
import type { AjaxAvatar } from "@/lib/avatars";
import { assetFile, squarePhoto } from "@/lib/photo";
import { getJson, removeItem, setItem } from "@/lib/storage";
import { errorText } from "@/services/api";
import { cleanUsername, getAchievements, getProfile, saveProfile } from "@/services/player";
import type { UserProfile } from "@/services/player";
import "./Profile.css";

export function EditProfile() {
  const profile = useRemote(getProfile);
  return (
    <main className="page page--full">
      <div className="page-head">
        <Link className="icon-btn" to="/perfil" aria-label="Voltar">
          <ArrowLeftIcon size={22} />
        </Link>
        <h1>Editar perfil</h1>
      </div>
      {profile.error && <LoadError message={profile.error} onRetry={profile.reload} />}
      {profile.data && <Form profile={profile.data} />}
    </main>
  );
}

/** O servidor guarda o avatar como foto; o nome fica neste aparelho para marcar a escolha. */
const AVATAR_KEY = "ajax.avatarEscolhido";

function savedAvatarName(avatarUrl: string | null): string | null {
  const saved = getJson<{ url: string; name: string }>(AVATAR_KEY);
  return saved && avatarUrl && saved.url === avatarUrl ? saved.name : null;
}

function rememberAvatar(avatarUrl: string | null, name: string | null) {
  if (avatarUrl && name) setItem(AVATAR_KEY, JSON.stringify({ url: avatarUrl, name }));
  else removeItem(AVATAR_KEY);
}

function Form({ profile }: { profile: UserProfile }) {
  const navigate = useNavigate();
  const { updateUser } = useAuth();
  const achievements = useRemote(getAchievements);
  const [name, setName] = useState(profile.full_name);
  const [username, setUsername] = useState(profile.username ?? "");
  // undefined: mantém a foto atual. null: fica sem foto.
  const [photo, setPhoto] = useState<File | null>();
  const [preview, setPreview] = useState<string | null>(null);
  const [chosen, setChosen] = useState<string | null>(() => savedAvatarName(profile.avatar));
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => () => void (preview && URL.revokeObjectURL(preview)), [preview]);

  const pick = (file: File | null, avatarName: string | null = null) => {
    setError(null);
    setPhoto(file);
    setPreview(file && URL.createObjectURL(file));
    setChosen(avatarName);
  };

  const pickPhoto = (file: File | undefined) => {
    if (!file) return;
    squarePhoto(file).then(pick, () =>
      setError("Não foi possível abrir essa imagem. Escolha uma foto JPG ou PNG.")
    );
  };

  const pickAvatar = (avatar: AjaxAvatar) => {
    assetFile(avatar.image, avatar.name).then(
      (file) => pick(file, avatar.name),
      (e) => setError(errorText(e))
    );
  };

  const newUsername = cleanUsername(username);
  const submit = async (e: FormEvent) => {
    e.preventDefault();
    setBusy(true);
    setError(null);
    try {
      const saved = await saveProfile({
        full_name: name.trim(),
        ...(newUsername !== (profile.username ?? "") && { username: newUsername }),
        ...(photo !== undefined && { avatar: photo }),
      });
      if (photo !== undefined) rememberAvatar(saved.avatar, chosen);
      updateUser({ full_name: saved.full_name, username: saved.username });
      navigate("/perfil", { replace: true });
    } catch (e) {
      setError(errorText(e));
      setBusy(false);
    }
  };

  const hasPhoto = photo === undefined ? profile.avatar !== null : photo !== null;
  return (
    <form className="edit-profile" onSubmit={submit}>
      <div className="profile-head">
        {preview ? (
          <img className="avatar avatar--ring" src={preview} alt="" width={128} height={128} />
        ) : (
          <Avatar name={name} src={photo === null ? null : profile.avatar} size={128} ring />
        )}
        <label className="btn btn--ghost btn--small photo-input">
          <CameraIcon size={20} weight="duotone" />
          Enviar foto
          <input
            type="file"
            accept="image/*"
            onChange={(e) => {
              pickPhoto(e.target.files?.[0]);
              // Permite escolher de novo o mesmo arquivo.
              e.target.value = "";
            }}
          />
        </label>
        {hasPhoto && (
          <button type="button" className="link small" onClick={() => pick(null)}>
            Remover foto
          </button>
        )}
      </div>

      <section className="stack">
        <h2>Avatares AJAX</h2>
        <div className="avatar-grid">
          {AJAX_AVATARS.map((avatar) => {
            const goal = achievements.data?.find((a) => a.code === avatar.unlockedBy);
            const locked = avatar.unlockedBy !== undefined && !goal?.conquistada;
            return (
              <button
                key={avatar.name}
                type="button"
                className="avatar-option"
                aria-pressed={chosen === avatar.name}
                disabled={locked}
                onClick={() => pickAvatar(avatar)}
              >
                <img src={avatar.image} alt="" width={72} height={72} />
                <strong>{avatar.name}</strong>
                {locked && (
                  <span className="muted">
                    <LockSimpleIcon size={12} weight="fill" aria-label="Bloqueado:" />
                    {goal?.nome}
                  </span>
                )}
              </button>
            );
          })}
        </div>
      </section>

      <Field
        label="Nome"
        type="text"
        autoComplete="name"
        maxLength={150}
        value={name}
        onChange={setName}
      />
      <Field
        label="Nome de usuário"
        type="text"
        autoComplete="off"
        autoCapitalize="none"
        maxLength={30}
        required={profile.username !== null}
        value={username}
        onChange={setUsername}
      />

      {error && (
        <p className="error" role="alert">
          {error}
        </p>
      )}
      <button
        type="submit"
        className="btn btn--accent"
        disabled={busy || !name.trim() || (profile.username !== null && !newUsername)}
      >
        Salvar
      </button>
    </form>
  );
}
