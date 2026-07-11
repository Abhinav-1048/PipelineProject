// submit.js

import { useState } from "react";
import { shallow } from "zustand/shallow";
import { useStore } from "../store";
import { PipelineResultDialog } from "./PipelineResultDialog";

const BACKEND_URL = "http://localhost:8000";

const selector = (state) => ({
  nodes: state.nodes,
  edges: state.edges,
});

export const SubmitButton = () => {
  const { nodes, edges } = useStore(selector, shallow);
  const [result, setResult] = useState(null);

  const handleSubmit = async () => {
    try {
      const response = await fetch(`${BACKEND_URL}/pipelines/parse`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ nodes, edges }),
      });

      if (!response.ok) {
        throw new Error(`Backend responded with status ${response.status}`);
      }

      const data = await response.json();
      setResult(data);
    } catch (err) {
      setResult({ error: err.message });
    }
  };

  return (
    <>
      <button
        type="button"
        onClick={handleSubmit}
        className="rounded-md bg-[var(--color-accent)] px-4 py-2 text-sm font-medium text-[var(--color-accentForeground)] transition-opacity hover:opacity-90"
      >
        Submit
      </button>

      <PipelineResultDialog result={result} onClose={() => setResult(null)} />
    </>
  );
};
