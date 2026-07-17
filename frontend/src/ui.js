import { useState, useRef, useCallback } from "react";
import ReactFlow, {
  Controls,
  Background,
  MiniMap,
  MarkerType,
  ConnectionLineType,
} from "reactflow";

import { useStore } from "./store";
import { shallow } from "zustand/shallow";

import { InputNode } from "./nodes/inputNode";
import { LLMNode } from "./nodes/llmNode";
import { OutputNode } from "./nodes/outputNode";
import { TextNode } from "./nodes/textNode";

import { PromptNode } from "./nodes/promptNode";
import { ConditionNode } from "./nodes/conditionNode";
import { ApiNode } from "./nodes/apiNode";
import { MergeNode } from "./nodes/mergeNode";
import { NoteNode } from "./nodes/noteNode";

import "reactflow/dist/style.css";

const gridSize = 20;

const proOptions = {
  hideAttribution: true,
};

const defaultEdgeOptions = {
  type: "default",
  style: {
    stroke: "#94a3b8",
    strokeWidth: 2,
  },
  markerEnd: {
    type: MarkerType.ArrowClosed,
    width: 18,
    height: 18,
    color: "#94a3b8",
  },
};

const nodeTypes = {
  customInput: InputNode,
  llm: LLMNode,
  customOutput: OutputNode,
  text: TextNode,

  prompt: PromptNode,
  condition: ConditionNode,
  api: ApiNode,
  merge: MergeNode,
  note: NoteNode,
};

const selector = (state) => ({
  nodes: state.nodes,
  edges: state.edges,

  getNodeID: state.getNodeID,
  addNode: state.addNode,

  onNodesChange: state.onNodesChange,
  onEdgesChange: state.onEdgesChange,
  onConnect: state.onConnect,
  removeEdge: state.removeEdge,
});

export const PipelineUI = () => {
  const reactFlowWrapper = useRef(null);

  const [reactFlowInstance, setReactFlowInstance] =
    useState(null);

  const {
    nodes,
    edges,

    getNodeID,
    addNode,

    onNodesChange,
    onEdgesChange,
    onConnect,
    removeEdge,
  } = useStore(selector, shallow);

  const getInitNodeData = (nodeID, type) => ({
    id: nodeID,
    nodeType: `${type}`,
  });

  const onDrop = useCallback(
    (event) => {
      event.preventDefault();

      const reactFlowBounds =
        reactFlowWrapper.current.getBoundingClientRect();

      const data =
        event.dataTransfer.getData(
          "application/reactflow"
        );

      if (!data) return;

      const appData = JSON.parse(data);

      const type = appData?.nodeType;

      if (!type || !reactFlowInstance) {
        return;
      }

      const position =
        reactFlowInstance.project({
          x:
            event.clientX -
            reactFlowBounds.left,

          y:
            event.clientY -
            reactFlowBounds.top,
        });

      const nodeID = getNodeID(type);

      const newNode = {
        id: nodeID,
        type,

        position,

        data: getInitNodeData(
          nodeID,
          type
        ),
      };

      addNode(newNode);
    },
    [
      reactFlowInstance,
      getNodeID,
      addNode,
    ]
  );

  const onDragOver = useCallback((event) => {
    event.preventDefault();

    event.dataTransfer.dropEffect = "move";
  }, []);

  const onEdgeDoubleClick = useCallback((event, edge) => {
    event.stopPropagation();
    removeEdge(edge.id);
  }, [removeEdge]);

  return (
    <div
      ref={reactFlowWrapper}
      className="w-full h-full bg-slate-50"
    >
      <ReactFlow
        nodes={nodes}
        edges={edges}
        onNodesChange={onNodesChange}
        onEdgesChange={onEdgesChange}
        onConnect={onConnect}
        onDrop={onDrop}
        onEdgeDoubleClick={onEdgeDoubleClick}
        onDragOver={onDragOver}
        onInit={setReactFlowInstance}
        nodeTypes={nodeTypes}
        proOptions={proOptions}
        snapGrid={[
          gridSize,
          gridSize,
        ]}
        defaultEdgeOptions={defaultEdgeOptions}
        connectionLineType={ConnectionLineType.Bezier}
        connectionLineStyle={{
          stroke: "#6366f1",
          strokeWidth: 2,
        }}
      >
        <Background
          color="#d4d4d8"
          gap={24}
          size={1}
        />

        <MiniMap
          nodeStrokeColor="#6366f1"
          nodeColor="#eef2ff"
          maskColor="
            rgba(248,250,252,0.7)
          "
          className="
            rounded-xl
            border
            border-slate-200
            bg-white
            shadow-lg
            overflow-hidden
          "
        />

        <Controls
          className="
            rounded-xl
            border
            border-slate-200
            bg-white
            shadow-md
            overflow-hidden
          "
        />
      </ReactFlow>
    </div>
  );
};