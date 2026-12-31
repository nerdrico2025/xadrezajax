import { Link } from "react-router";
import type { XpState } from "@/services/xp";
import "./Xp.css";

/** Meta do dia: o XP de hoje e a semana. Abre a escolha da meta. */
export function GoalCard({ xp }: { xp: XpState }) {
  const { goal, today, week } = xp;
  return (
    <Link className="card card-link stat-tile" to="/meta" aria-label="Meta do dia: mudar">
      <span className="label">{today >= goal ? "Meta cumprida!" : "Meta do dia"}</span>
      <span className="stat">
        <strong>{today}</strong> de {goal} XP
      </span>
      <ol className="week">
        {week.map((day, i) => (
          <WeekDay key={day.date} {...day} today={i === week.length - 1} />
        ))}
      </ol>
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
