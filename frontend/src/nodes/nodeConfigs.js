export const nodeConfigs = [
  {
    type: "customInput",
    label: "Input",
    title: "Input",
    fields: [
      {
        name: "inputName",
        label: "Name",
        kind: "text",
        defaultValue: "input_1",
      },
      {
        name: "inputType",
        label: "Type",
        kind: "select",
        options: ["Text", "File"],
        defaultValue: "Text",
      },
    ],
    handles: [{ id: "value", type: "source", position: "Right" }],
  },
  {
    type: "customOutput",
    label: "Output",
    title: "Output",
    fields: [
      {
        name: "outputName",
        label: "Name",
        kind: "text",
        defaultValue: "output_1",
      },
      {
        name: "outputType",
        label: "Type",
        kind: "select",
        options: ["Text", "Image"],
        defaultValue: "Text",
      },
    ],
    handles: [{ id: "value", type: "target", position: "Left" }],
  },
  {
    type: "llm",
    label: "LLM",
    title: "LLM",
    description: "This is a LLM.",
    fields: [],
    handles: [
      { id: "system", type: "target", position: "Left", top: "33%" },
      { id: "prompt", type: "target", position: "Left", top: "66%" },
      { id: "response", type: "source", position: "Right" },
    ],
  },
  {
    type: "text",
    label: "Text",
    title: "Text",
    fields: [
      {
        name: "text",
        label: "Text",
        kind: "textarea",
        defaultValue: "{{input}}",
        autoGrow: true,
        generatesHandles: true,
      },
    ],
    handles: [{ id: "output", type: "source", position: "Right" }],
  },

  {
    type: "math",
    label: "Math",
    title: "Math",
    fields: [
      {
        name: "operation",
        label: "Operation",
        kind: "select",
        options: ["Add", "Subtract", "Multiply", "Divide"],
        defaultValue: "Add",
      },
    ],
    handles: [
      { id: "a", type: "target", position: "Left", top: "33%" },
      { id: "b", type: "target", position: "Left", top: "66%" },
      { id: "result", type: "source", position: "Right" },
    ],
  },
  {
    type: "condition",
    label: "Condition",
    title: "Condition",
    fields: [
      {
        name: "operator",
        label: "Operator",
        kind: "select",
        options: ["==", "!=", ">", "<"],
        defaultValue: "==",
      },
    ],
    handles: [
      { id: "left", type: "target", position: "Left", top: "33%" },
      { id: "right", type: "target", position: "Left", top: "66%" },
      { id: "true", type: "source", position: "Right", top: "33%" },
      { id: "false", type: "source", position: "Right", top: "66%" },
    ],
  },
  {
    type: "apiRequest",
    label: "API Request",
    title: "API Request",
    fields: [
      {
        name: "url",
        label: "URL",
        kind: "text",
        defaultValue: "https://api.example.com",
      },
      {
        name: "method",
        label: "Method",
        kind: "select",
        options: ["GET", "POST", "PUT", "DELETE"],
        defaultValue: "GET",
      },
    ],
    handles: [
      { id: "trigger", type: "target", position: "Left" },
      { id: "response", type: "source", position: "Right" },
    ],
  },
  {
    type: "delay",
    label: "Delay",
    title: "Delay",
    fields: [
      {
        name: "duration",
        label: "Duration (ms)",
        kind: "text",
        defaultValue: "1000",
      },
    ],
    handles: [
      { id: "input", type: "target", position: "Left" },
      { id: "output", type: "source", position: "Right" },
    ],
  },
  {
    type: "note",
    label: "Note",
    title: "Note",
    fields: [
      {
        name: "text",
        label: "Comment",
        kind: "textarea",
        defaultValue: "Leave a note...",
      },
    ],
    handles: [],
  },
];
