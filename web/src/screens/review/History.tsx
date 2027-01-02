import { CaretRightIcon } from "@phosphor-icons/react";
import { useCallback, useState } from "react";
import { Link } from "react-router";
import { Avatar } from "@/components/Avatar";
import { LoadError } from "@/components/LoadError";
import { useRemote } from "@/hooks/useRemote";
import { LEGENDS } from "@/lib/legends";
import { levelImage } from "@/lib/pieces";
import { PuzzlePage } from "@/screens/puzzles/PuzzlePage";
import { errorText } from "@/services/api";
import { HISTORY_PAGE, getHistory } from "@/services/games";
import type { HistoryEntry, HistoryFilter } from "@/services/games";
import "./Review.css";

const FILTERS: { id: HistoryFilter; label: string }[] = [
  { id: "all", label: "Todas" },
  { id: "ranked", label: "Com rating" },
  { id: "ai", label: "Contra a IA" },
];

const RESULTS = { win: "Vitória", loss: "Derrota", draw: "Empate" };

export function History() {
  const [filter, setFilter] = useState<HistoryFilter>("all");
  return (
    <PuzzlePage title="Suas partidas" back="/perfil">
      <div className="choices" role="group" aria-label="Filtro">
        {FILTERS.map(({ id, label }) => (
          <button
            key={id}
            type="button"
            className="choice"
            aria-pressed={filter === id}
            onClick={() => setFilter(id)}
          >
            {label}
          </button>
        ))}
      </div>
      <Games key={filter} filter={filter} />
    </PuzzlePage>
  );
}

function Games({ filter }: { filter: HistoryFilter }) {
  const load = useCallback(() => getHistory(filter, 0), [filter]);
  const { data: first, error, reload } = useRemote(load);
  const [more, setMore] = useState<HistoryEntry[]>([]);
  const [ended, setEnded] = useState(false);
  const [moreError, setMoreError] = useState<string | null>(null);

  if (error) return <LoadError message={error} onRetry={reload} />;
  if (!first) return null;
  if (first.length === 0) {
    return (
      <section className="card stack">
        <p className="muted">Nenhuma partida aqui ainda.</p>
        <Link className="btn btn--accent" to="/jogar">
          Jogar
        </Link>
      </section>
    );
  }

  const games = [...first, ...more];
  const loadMore = async () => {
    setMoreError(null);
    try {
      const page = await getHistory(filter, games.length);
      setMore([...more, ...page]);
      setEnded(page.length < HISTORY_PAGE);
    } catch (e) {
      setMoreError(errorText(e));
    }
  };

  return (
    <>
      <ul className="history">
        {games.map((game) => (
          <li key={game.id}>
            {game.game_public_id ? (
              <Link className="card row card-link" to={`/partidas/${game.game_public_id}`}>
                <Entry game={game} />
                <CaretRightIcon size={18} className="muted" aria-hidden="true" />
              </Link>
            ) : (
              <div className="card row" title="Esta partida é de antes de o app guardar os lances">
                <Entry game={game} />
                <span className="small muted">Sem lances salvos</span>
              </div>
            )}
          </li>
        ))}
      </ul>
      {moreError && (
        <p className="error" role="alert">
          {moreError}
        </p>
      )}
      {!ended && first.length === HISTORY_PAGE && (
        <button type="button" className="btn btn--ghost" onClick={loadMore}>
          Carregar mais
        </button>
      )}
    </>
  );
}

function OpponentPicture({ game }: { game: HistoryEntry }) {
  if (!game.ai_difficulty) {
    return <Avatar name={game.opponent_name || "Adversário"} src={game.opponent_avatar} size={48} />;
  }
  // "IA no estilo Tal": o servidor guarda só o nome.
  const legend = LEGENDS.find((l) => game.opponent_name.endsWith(l.name.split(" ").at(-1)!));
  return (
    <img
      className="avatar"
      src={legend?.image ?? levelImage(game.ai_difficulty)}
      alt=""
      width={48}
      height={48}
    />
  );
}

function Entry({ game }: { game: HistoryEntry }) {
  const day = new Date(game.played_at).toLocaleDateString("pt-BR", {
    day: "numeric",
    month: "short",
  });
  const { rating_delta: delta } = game;
  return (
    <>
      <span className={`result-mark result-mark--${game.result}`} aria-hidden="true" />
      <OpponentPicture game={game} />
      <span className="grow">
        <strong>{game.opponent_name || "Adversário"}</strong>
        <span className="small muted">
          {RESULTS[game.result]} · {day}
        </span>
      </span>
      {game.rated && (
        <span className={`chip ${delta < 0 ? "chip--down" : "chip--up"}`}>
          {delta < 0 ? `−${-delta}` : `+${delta}`}
        </span>
      )}
    </>
  );
}
