import { useEffect } from "react";

export const PipelineResultDialog = ({ result, onClose }) => {
  useEffect(() => {
    if (!result) return;
    const handleKeyDown = (event) => {
      if (event.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [result, onClose]);

  if (!result) return null;

  if (result.error) {
    return (
      <div
        className="fixed inset-0 z-50 flex items-end justify-center animate-overlay-fade-in sm:items-center"
        style={{ background: "rgba(0, 0, 0, 0.4)" }}
        onClick={onClose}
      >
        <div
          role="dialog"
          aria-modal="true"
          onClick={(event) => event.stopPropagation()}
          className="w-full max-w-sm animate-dialog-slide-up rounded-t-2xl border p-6 shadow-xl sm:rounded-2xl"
          style={{
            background: "var(--color-surface)",
            borderColor: "var(--color-border)",
            color: "var(--color-text)",
          }}
        >
          <h2
            className="text-lg font-semibold"
            style={{ color: "var(--color-danger)" }}
          >
            Could not reach the backend
          </h2>
          <p
            className="mt-3 text-sm"
            style={{ color: "var(--color-textMuted)" }}
          >
            {result.error}
          </p>
          <button
            type="button"
            onClick={onClose}
            className="mt-6 w-full rounded-md px-4 py-2 text-sm font-medium transition-opacity hover:opacity-90"
            style={{
              background: "var(--color-accent)",
              color: "var(--color-accentForeground)",
            }}
          >
            Close
          </button>
        </div>
      </div>
    );
  }

  const isDag = !!result.is_dag;

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center animate-overlay-fade-in sm:items-center"
      style={{ background: "rgba(0, 0, 0, 0.4)" }}
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        onClick={(event) => event.stopPropagation()}
        className="w-full max-w-sm animate-dialog-slide-up rounded-t-2xl border p-6 shadow-xl sm:rounded-2xl"
        style={{
          background: "var(--color-surface)",
          borderColor: "var(--color-border)",
          color: "var(--color-text)",
        }}
      >
        <h2 className="text-lg font-semibold">Pipeline summary</h2>

        <dl className="mt-4 space-y-3 text-sm">
          <div className="flex items-center justify-between">
            <dt style={{ color: "var(--color-textMuted)" }}>Nodes</dt>
            <dd className="font-medium">{result.num_nodes}</dd>
          </div>
          <div className="flex items-center justify-between">
            <dt style={{ color: "var(--color-textMuted)" }}>Edges</dt>
            <dd className="font-medium">{result.num_edges}</dd>
          </div>
          <div className="flex items-center justify-between">
            <dt style={{ color: "var(--color-textMuted)" }}>Valid DAG</dt>
            <dd
              className="font-medium"
              style={{
                color: isDag ? "var(--color-success)" : "var(--color-danger)",
              }}
            >
              {isDag ? "Yes" : "No"}
            </dd>
          </div>
        </dl>

        {!isDag && (
          <p
            className="mt-4 rounded-md border px-3 py-2 text-sm"
            style={{
              borderColor: "var(--color-danger)",
              color: "var(--color-danger)",
              background:
                "color-mix(in srgb, var(--color-danger) 10%, transparent)",
            }}
          >
            Found a cycle, please recreate the pipeline.
          </p>
        )}

        <button
          type="button"
          onClick={onClose}
          className="mt-6 w-full rounded-md px-4 py-2 text-sm font-medium transition-opacity hover:opacity-90"
          style={{
            background: "var(--color-accent)",
            color: "var(--color-accentForeground)",
          }}
        >
          Close
        </button>
      </div>
    </div>
  );
};
