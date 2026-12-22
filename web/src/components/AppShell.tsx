import {
  HorseIcon,
  HouseIcon,
  TargetIcon,
  TrophyIcon,
  UserCircleIcon,
} from "@phosphor-icons/react";
import { NavLink, Outlet } from "react-router";
import "./AppShell.css";

const TABS = [
  { to: "/", label: "Início", Icon: HouseIcon },
  { to: "/treinar", label: "Treinar", Icon: TargetIcon },
  { to: "/jogar", label: "Jogar", Icon: HorseIcon },
  { to: "/clube", label: "Clube", Icon: TrophyIcon },
  { to: "/perfil", label: "Perfil", Icon: UserCircleIcon },
];

export function AppShell() {
  return (
    <div className="shell">
      <main className="shell-content">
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
