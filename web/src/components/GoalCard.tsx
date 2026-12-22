import { CheckIcon } from "@phosphor-icons/react";
import { Link } from "react-router";
import type { XpState } from "@/services/xp";
import "./Xp.css";

const RADIUS = 38;
const LENGTH = 2 * Math.PI * RADIUS;

/** Meta do dia: o anel de XP e a semana. Abre a escolha da meta. */
export function GoalCard({ xp }: { xp: XpState }) {
  const { goal, today, week } = xp;
  const met = today >= goal;
  return (
    <Link className="card row card-link goal-card" to="/meta" aria-label="Meta do dia: mudar">
      <span className="goal-ring">
        <svg viewBox="0 0 88 88" aria-hidden="true">
          <circle cx="44" cy="44" r={RADIUS} />
          <circle
            className="goal-ring-done"
            cx="44"
            cy="44"
            r={RADIUS}
            strokeDasharray={LENGTH}
            strokeDashoffset={LENGTH * (1 - Math.min(1, today / goal))}
          />
        </svg>
        {met ? <CheckIcon size={32} weight="bold" /> : <strong>{today}</strong>}
      </span>
      <span className="grow">
        <strong>{met ? "Meta cumprida!" : "Meta do dia"}</strong>
        <span className="small muted">
          {today} de {goal} XP
        </span>
        <ol className="week">
          {week.map((day, i) => (
            <WeekDay key={day.date} {...day} today={i === week.length - 1} />
          ))}
        </ol>
      </span>
    </Link>
  );
}

function WeekDay({ date, xp, goal_met, today }: XpState["week"][number] & { today: boolean }) {
  // Meio-dia: só a data importa, em qualquer fuso.
  const name = new Date(`${date}T12:00`).toLocaleDateString("pt-BR", { weekday: "long" });
  return (
    <li
      className={goal_met ? "week-day week-day--on" : "week-day"}
      aria-current={today ? "date" : undefined}
      aria-label={`${name}: ${xp} XP${goal_met ? ", meta cumprida" : ""}`}
    >
      {name.charAt(0).toUpperCase()}
    </li>
  );
}
