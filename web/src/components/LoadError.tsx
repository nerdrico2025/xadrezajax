export function LoadError({ message, onRetry }: { message: string; onRetry: () => void }) {
  return (
    <div className="card stack" role="alert">
      <p>{message}</p>
      <button type="button" className="btn btn--ghost" onClick={onRetry}>
        Tentar de novo
      </button>
    </div>
  );
}
