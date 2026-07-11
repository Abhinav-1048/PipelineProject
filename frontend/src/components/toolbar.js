// toolbar.js

import { Workflow } from "lucide-react";
import { DraggableNode } from "./draggableNode";
import { nodeConfigs } from "../nodes";

export const PipelineToolbar = () => {
  return (
    <div className="flex items-center gap-4 px-4 py-3">
      <div className="flex items-center gap-2 text-[var(--color-text)]">
        <Workflow size={18} />
        <span className="text-sm font-semibold tracking-tight">Pipeline Builder</span>
      </div>
      <div className="h-5 w-px bg-[var(--color-border)]" />
      <div className="flex flex-1 flex-wrap items-center gap-2 overflow-x-auto">
        {nodeConfigs.map((config) => (
          <DraggableNode
            key={config.type}
            type={config.type}
            label={config.label}
          />
        ))}
      </div>
    </div>
  );
};
