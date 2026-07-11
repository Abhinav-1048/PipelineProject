// store.js

import { create } from "zustand";
import {
  addEdge,
  applyNodeChanges,
  applyEdgeChanges,
  MarkerType,
} from "reactflow";
const UNDO_STACK_MAX_SIZE = 100;

export const useStore = create((set, get) => ({
  nodes: [],
  edges: [],
  undoStack: [],
  redoStack: [],

  pushToUndoStack: () => {
    const { nodes, edges, undoStack } = get();
    const newUndoStack = [...undoStack, { nodes, edges }];
    if (newUndoStack.length > UNDO_STACK_MAX_SIZE) {
      newUndoStack.shift();
    }
    set({ undoStack: newUndoStack, redoStack: [] });
  },
  undo: () => {
    const { undoStack, redoStack, nodes, edges } = get();
    if (undoStack.length === 0) return;
    const lastSavedState = undoStack[undoStack.length - 1];
    set({
      nodes: lastSavedState.nodes,
      edges: lastSavedState.edges,
      undoStack: undoStack.slice(0, -1),
      redoStack: [{ nodes, edges }, ...redoStack],
    });
  },
  redo: () => {
    const { undoStack, redoStack, nodes, edges } = get();
    if (redoStack.length === 0) return;

    const nextState = redoStack[0];
    set({
      nodes: nextState.nodes,
      edges: nextState.edges,
      undoStack: [...undoStack, { nodes, edges }],
      redoStack: redoStack.slice(1),
    });
  },
  getNodeID: (type) => {
    const newIDs = { ...get().nodeIDs };
    if (newIDs[type] === undefined) {
      newIDs[type] = 0;
    }
    newIDs[type] += 1;
    set({ nodeIDs: newIDs });
    return `${type}-${newIDs[type]}`;
  },
  addNode: (node) => {
    get().pushToUndoStack();
    set({
      nodes: [...get().nodes, node],
    });
  },
  onNodesChange: (changes) => {
    const isUndoableChange = changes.some(
      (change) =>
        change.type === "remove" ||
        (change.type === "position" && change.dragging === false),
    );
    if (isUndoableChange) {
      get().pushToUndoStack();
    }
    set({
      nodes: applyNodeChanges(changes, get().nodes),
    });
  },
  onEdgesChange: (changes) => {
    const isUndoableChange = changes.some((change) => change.type === "remove");
    if (isUndoableChange) {
      get().pushToUndoStack();
    }
    set({
      edges: applyEdgeChanges(changes, get().edges),
    });
  },
  onConnect: (connection) => {
    get().pushToUndoStack();
    set({
      edges: addEdge(
        {
          ...connection,
          type: "smoothstep",
          animated: true,
          markerEnd: { type: MarkerType.Arrow, height: "20px", width: "20px" },
        },
        get().edges,
      ),
    });
  },
  updateNodeField: (nodeId, fieldName, fieldValue) => {
    set({
      nodes: get().nodes.map((node) => {
        if (node.id === nodeId) {
          node.data = { ...node.data, [fieldName]: fieldValue };
        }

        return node;
      }),
    });
  },
}));
