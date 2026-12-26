import { useEffect } from "react";
import { useAuth } from "@/context/AuthContext";
import { useOnlineGame } from "@/context/OnlineGameContext";
import { useRemote } from "@/hooks/useRemote";
import type { Invite } from "@/lib/onlineGame";
import { getFriends } from "@/services/friends";
import { getProfile, playerCard } from "@/services/player";
import { Sheet } from "./Sheet";

/** Convites para jogar ao vivo, por cima de qualquer tela. */
export function GameInvite() {
  const { state, closeInvite, dismissInviteNote } = useOnlineGame();
  const { invite, inviteNote } = state;

  if (invite?.kind === "sent") {
    return (
      <Sheet
        title={`Convite para ${invite.name}`}
        cancelLabel="Cancelar convite"
        onCancel={closeInvite}
      >
        Esperando a resposta…
      </Sheet>
    );
  }
  if (invite) return <Received key={invite.code} invite={invite} />;
  if (inviteNote) {
    return <Sheet title={inviteNote} cancelLabel="Fechar" onCancel={dismissInviteNote} />;
  }
  return null;
}

function Received({ invite }: { invite: Extract<Invite, { kind: "received" }> }) {
  const { user } = useAuth();
  const { acceptInvite, closeInvite } = useOnlineGame();
  const friends = useRemote(getFriends);
  const profile = useRemote(getProfile);

  // O nome vem da lista de amigos, não do convite: quem envia poderia escrever
  // qualquer coisa. Convite de quem não é amigo é recusado sem aparecer.
  const friend = friends.data?.find((f) => f.id === invite.fromId);
  const stranger = friends.data !== null && !friend;
  useEffect(() => {
    if (stranger) closeInvite();
  }, [stranger, closeInvite]);
  if (!friend) return null;

  const color = invite.myColor && (invite.myColor === "w" ? "brancas" : "pretas");
  return (
    <Sheet
      title={`${friend.full_name} chamou você para jogar`}
      confirmLabel="Jogar"
      onConfirm={() => acceptInvite(playerCard(user!, profile.data, invite.seconds))}
      cancelLabel="Agora não"
      onCancel={closeInvite}
    >
      {invite.seconds / 60} min{color && ` · você joga de ${color}`} · vale rating
    </Sheet>
  );
}
