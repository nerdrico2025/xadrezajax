import { useState } from "react";
import type { PointerEvent } from "react";
import { useRemote } from "@/hooks/useRemote";
import { getRatingHistory, PROVISIONAL_GAMES } from "@/services/player";
import type { ModalityRating, RatingModality, RatingPoint } from "@/services/player";

const MODALITIES: { id: RatingModality; label: string }[] = [
  { id: "bullet", label: "Bullet" },
  { id: "blitz", label: "Blitz" },
  { id: "rapid", label: "Rápida" },
];

/** O rating de cada modalidade e o gráfico da escolhida. */
export function RatingCard({ ratings }: { ratings: Record<RatingModality, ModalityRating> }) {
  const history = useRemote(getRatingHistory).data;
  const [chosen, setChosen] = useState<RatingModality>(
    () =>
      MODALITIES.map(({ id }) => id).reduce((a, b) =>
        ratings[b].games_played > ratings[a].games_played ? b : a
      )
  );
  const points = history?.[chosen] ?? [];

  return (
    <section className="card stack">
      <div className="row">
        <h2 className="grow">Rating</h2>
        <span className="small muted">Glicko-2</span>
      </div>
      <div className="figures" role="group" aria-label="Modalidade">
        {MODALITIES.map(({ id, label }) => {
          const r = ratings[id];
          return (
            <button
              key={id}
              type="button"
              className="rating-tab"
              aria-pressed={chosen === id}
              onClick={() => setChosen(id)}
            >
              <strong>{r.games_played > 0 ? r.rating : "–"}</strong>
              <span>{label}</span>
              {r.games_played > 0 && r.provisional && <span>em calibração</span>}
            </button>
          );
        })}
      </div>
      {ratings[chosen].games_played > 0 && ratings[chosen].provisional && (
        <p className="small muted">
          Em calibração: o rating é provisório até {PROVISIONAL_GAMES} partidas nesta modalidade e
          muda mais rápido. {calibrationLeft(ratings[chosen].games_played)}
        </p>
      )}
      {points.length > 1 && <RatingChart key={chosen} points={points} />}
      {history && points.length < 2 && (
        <p className="small muted">O gráfico aparece depois de 2 partidas nesta modalidade.</p>
      )}
    </section>
  );
}

function calibrationLeft(played: number) {
  const left = PROVISIONAL_GAMES - played;
  return left === 1 ? "Falta 1 partida." : `Faltam ${left} partidas.`;
}

const WIDTH = 320;
const HEIGHT = 130;
const TOP = 10;
const BOTTOM = 10;
const LEFT = 36;
const RIGHT = 8;

const day = (iso: string) =>
  new Date(iso).toLocaleDateString("pt-BR", { day: "numeric", month: "short" });

function RatingChart({ points }: { points: RatingPoint[] }) {
  const last = points.length - 1;
  const [index, setIndex] = useState(last);
  const values = points.map((p) => p.rating);
  // Escala em dezenas, com ao menos 40 pontos para uma oscilação não virar um salto.
  const middle = (Math.min(...values) + Math.max(...values)) / 2;
  const reach = Math.max(20, (Math.max(...values) - Math.min(...values)) / 2);
  const low = Math.floor((middle - reach) / 10) * 10;
  const high = Math.ceil((middle + reach) / 10) * 10;
  const x = (i: number) => LEFT + (i / last) * (WIDTH - LEFT - RIGHT);
  const y = (rating: number) =>
    TOP + ((high - rating) / (high - low)) * (HEIGHT - TOP - BOTTOM);
  const shown = points[index];

  const inspect = (e: PointerEvent<SVGSVGElement>) => {
    const box = e.currentTarget.getBoundingClientRect();
    const at = ((e.clientX - box.left) / box.width) * WIDTH;
    const i = Math.round(((at - LEFT) / (WIDTH - LEFT - RIGHT)) * last);
    setIndex(Math.min(last, Math.max(0, i)));
  };

  return (
    <div>
      <p className="small rating-shown">
        <strong>{shown.rating}</strong> <span className="muted">em {day(shown.played_at)}</span>
      </p>
      <svg
        className="rating-chart"
        viewBox={`0 0 ${WIDTH} ${HEIGHT}`}
        role="img"
        aria-label={`Rating nas últimas ${points.length} partidas: de ${values[0]} para ${values[last]}, entre ${Math.min(...values)} e ${Math.max(...values)}.`}
        onPointerDown={inspect}
        onPointerMove={inspect}
        onPointerLeave={() => setIndex(last)}
      >
        {[high, (high + low) / 2, low].map((value) => (
          <g key={value}>
            <line className="rating-grid" x1={LEFT} x2={WIDTH - RIGHT} y1={y(value)} y2={y(value)} />
            <text className="rating-tick" x={LEFT - 6} y={y(value) + 4} textAnchor="end">
              {value}
            </text>
          </g>
        ))}
        {index !== last && (
          <line className="rating-cursor" x1={x(index)} x2={x(index)} y1={TOP} y2={HEIGHT - BOTTOM} />
        )}
        <polyline
          className="rating-line"
          points={values.map((value, i) => `${x(i)},${y(value)}`).join(" ")}
        />
        <circle className="rating-dot" cx={x(index)} cy={y(shown.rating)} r={5} />
      </svg>
      <div className="row small muted rating-dates">
        <span className="grow">{day(points[0].played_at)}</span>
        <span>{points.length} partidas</span>
      </div>
    </div>
  );
}
