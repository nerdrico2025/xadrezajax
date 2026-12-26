import { useCallback, useEffect, useState } from "react";
import { errorText } from "@/services/api";

export interface Remote<T> {
  data: T | null;
  error: string | null;
  reload: () => void;
}

/** Carrega um dado do servidor ao montar. `load` precisa ser estável. */
export function useRemote<T>(load: () => Promise<T>): Remote<T> {
  const [data, setData] = useState<T | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    let alive = true;
    load().then(
      (value) => alive && setData(value),
      (e) => alive && setError(errorText(e))
    );
    return () => {
      alive = false;
    };
  }, [load, attempt]);

  const reload = useCallback(() => {
    setError(null);
    setAttempt((n) => n + 1);
  }, []);

  return { data, error, reload };
}
