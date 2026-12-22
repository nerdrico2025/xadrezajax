import {
  HorseIcon,
  HouseIcon,
  TargetIcon,
  TrophyIcon,
  UserCircleIcon,
} from "@phosphor-icons/react";
import { Link, NavLink, Outlet } from "react-router";
import { useOnlineGame } from "@/context/OnlineGameContext";
import "./AppShell.css";

const TABS = [
  { to: "/", label: "Início", Icon: HouseIcon },
  { to: "/treinar", label: "Treinar", Icon: TargetIcon },
  { to: "/jogar", label: "Jogar", Icon: HorseIcon },
  { to: "/clube", label: "Clube", Icon: TrophyIcon },
  { to: "/perfil", label: "Perfil", Icon: UserCircleIcon },
];

export function AppShell() {
  const { phase } = useOnlineGame().state;
  return (
    <div className="shell">
      <main className="shell-content">
        {phase === "playing" && (
          <Link className="live-game" to="/jogar/online">
            Partida em andamento <span>Voltar ao tabuleiro</span>
          </Link>
        )}
        <Outlet />
      </main>
      <nav className="tabs" aria-label="Navegação">
        {TABS.map(({ to, label, Icon }) => (
          <NavLink key={to} to={to} end className="tab">
            <Icon size={26} weight="duotone" />
            {label}
          </NavLink>
        ))}
      </nav>
    </div>
  );
}
