import { useState, useRef, useEffect, useMemo } from "react";
import { Position, useReactFlow } from "reactflow";
import { FileText } from "lucide-react";
import { BaseNode } from "./BaseNode";
import { useStore } from "../store"; 

export const TextNode = ({ id, data }) => {
  const [currText, setCurrText] = useState(data?.text || "");
  const textareaRef = useRef(null);

  const { setEdges } = useReactFlow();
  const updateNodeField = useStore((state) => state.updateNodeField); 

  useEffect(() => {
    const textarea = textareaRef.current;
    if (textarea) {
      textarea.style.height = "auto";
      textarea.style.width = "auto";

      textarea.style.height = `${Math.max(80, textarea.scrollHeight)}px`;
      textarea.style.width = `${Math.max(200, textarea.scrollWidth)}px`;
    }
  }, [currText]);

  const variables = useMemo(() => {
    const regex = /\{\{\s*([a-zA-Z_$][a-zA-Z0-9_$]*)\s*\}\}/g;
    const matches = new Set();
    let match;

    while ((match = regex.exec(currText)) !== null) {
      matches.add(match[1]);
    }

    return Array.from(matches);
  }, [currText]);

  useEffect(() => {
    setEdges((edges) =>
      edges.filter((edge) => {
        if (edge.target !== id) return true;

        if (edge.targetHandle && edge.targetHandle.includes("-var-")) {
          const handleVariable = edge.targetHandle.split("-var-")[1];
          return variables.includes(handleVariable);
        }

        return true;
      })
    );
  }, [variables, id, setEdges]);

  useEffect(() => {
    updateNodeField(id, "extractedVariables", variables); 
  }, [variables, id, updateNodeField]); 

  const handles = useMemo(() => {
    const variableHandles = variables.map((variable, index) => ({
      type: "target",
      position: Position.Left,
      id: `${id}-var-${variable}`,
      style: { top: `${((index + 1) * 100) / (variables.length + 1)}%` },
    }));

    return [
      ...variableHandles,
      {
        type: "source",
        position: Position.Right,
        id: `${id}-output`,
      },
    ];
  }, [variables, id]);

  const handleTextChange = (e) => { 
    const newText = e.target.value; 

    setCurrText(newText); 
    updateNodeField(id, "text", newText); 
  }; 

  return (
    <BaseNode
      id={id}
      title="Text"
      color="bg-sky-500"
      icon={FileText}
      handles={handles}
    >
      <label className="flex flex-col gap-2 w-full h-full">
        <span className="text-xs font-medium text-slate-500">
          Template
        </span>
        <textarea
          ref={textareaRef}
          value={currText}
          onChange={handleTextChange}
          placeholder="input"
          className="
            rounded-lg
            border border-slate-200
            bg-slate-50
            px-3 py-2
            text-sm
            text-slate-700
            resize-none
            outline-none
            focus:border-sky-400 focus:ring-2 focus:ring-sky-100
            overflow-hidden
            transition-colors
          "
        />
      </label>
    </BaseNode>
  );
};