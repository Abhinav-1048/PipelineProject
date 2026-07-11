import { useState, useCallback, useMemo, useRef, useLayoutEffect } from "react";
import { Handle, Position } from "reactflow";
import { useStore } from "../store";
import { extractTemplateVariables } from "../utils/templateVariables";

const updateNodeFieldSelector = (state) => state.updateNodeField;

const controlClassName =
  "w-full rounded-md border border-[var(--color-border)] bg-[var(--color-surface)] px-2 py-1 text-sm text-[var(--color-text)] outline-none transition-colors focus:border-[var(--color-accent)]";

const AutoGrowTextarea = ({ value, onChange }) => {
  const ref = useRef(null);

  useLayoutEffect(() => {
    const textAreaRef = ref.current;
    if (!textAreaRef) return;
    textAreaRef.style.width = "auto";
    textAreaRef.style.height = "auto";
    textAreaRef.style.width = `${textAreaRef.scrollWidth}px`;
    textAreaRef.style.height = `${textAreaRef.scrollHeight}px`;
  }, [value]);

  return (
    <textarea
      ref={ref}
      value={value}
      onChange={onChange}
      rows={3}
      wrap="off"
      className={`${controlClassName} resize-none overflow-hidden whitespace-pre`}
    />
  );
};

const FieldControl = ({ field, value, onChange }) => {
  switch (field.kind) {
    case "select":
      return (
        <select value={value} onChange={onChange} className={controlClassName}>
          {field.options.map((opt) => (
            <option key={opt} value={opt}>
              {opt}
            </option>
          ))}
        </select>
      );
    case "textarea":
      if (field.autoGrow) {
        return <AutoGrowTextarea value={value} onChange={onChange} />;
      }
      return (
        <textarea
          value={value}
          onChange={onChange}
          rows={field.rows || 3}
          className={`${controlClassName} resize-none`}
        />
      );
    case "text":
    default:
      return (
        <input
          type="text"
          value={value}
          onChange={onChange}
          className={controlClassName}
        />
      );
  }
};

export const BaseNode = ({ id, data, config }) => {
  const updateNodeField = useStore(updateNodeFieldSelector);

  const initialValues = (config.fields || []).reduce((acc, field) => {
    acc[field.name] = data?.[field.name] ?? field.defaultValue ?? "";
    return acc;
  }, {});
  const [values, setValues] = useState(initialValues);

  const handleFieldChange = useCallback(
    (fieldName) => (e) => {
      const value = e.target.value;
      setValues((prev) => ({ ...prev, [fieldName]: value }));
      updateNodeField(id, fieldName, value);
    },
    [id, updateNodeField],
  );

  const dynamicHandles = useMemo(() => {
    const field = (config.fields || []).find((f) => f.generatesHandles);
    if (!field) return [];
    const variables = extractTemplateVariables(values[field.name]);
    return variables.map((varName, i) => ({
      id: `var-${varName}`,
      type: "target",
      position: "Left",
      top: `${((i + 1) / (variables.length + 1)) * 100}%`,
    }));
  }, [config.fields, values]);

  const allHandles = [...(config.handles || []), ...dynamicHandles];

  return (
    <div
      className="w-fit min-w-56 rounded-lg border border-[var(--color-border)] bg-[var(--color-surface)] shadow-sm"
      data-node-type={config.type}
    >
      {allHandles
        .filter((h) => h.type === "target")
        .map((h) => (
          <Handle
            key={h.id}
            type="target"
            position={Position[h.position || "Left"]}
            id={`${id}-${h.id}`}
            style={h.top ? { top: h.top } : undefined}
          />
        ))}

      <div className="rounded-t-lg border-b border-[var(--color-border)] bg-[var(--color-surfaceMuted)] px-3 py-2">
        <span className="text-sm font-semibold text-[var(--color-text)]">
          {config.title}
        </span>
      </div>

      {config.description && (
        <div className="px-3 pt-2 text-xs text-[var(--color-textMuted)]">
          {config.description}
        </div>
      )}

      {(config.fields || []).length > 0 && (
        <div className="flex flex-col gap-2 px-3 py-2.5">
          {config.fields.map((field) => (
            <label key={field.name} className="flex flex-col gap-1">
              <span className="text-xs font-medium text-[var(--color-textMuted)]">
                {field.label}
              </span>
              <FieldControl
                field={field}
                value={values[field.name]}
                onChange={handleFieldChange(field.name)}
              />
            </label>
          ))}
        </div>
      )}

      {(config.fields || []).length === 0 && !config.description && (
        <div className="h-2" />
      )}

      {allHandles
        .filter((h) => h.type === "source")
        .map((h) => (
          <Handle
            key={h.id}
            type="source"
            position={Position[h.position || "Right"]}
            id={`${id}-${h.id}`}
            style={h.top ? { top: h.top } : undefined}
          />
        ))}
    </div>
  );
};
