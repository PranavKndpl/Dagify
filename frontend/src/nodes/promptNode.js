import { useState } from "react";
import { Position } from "reactflow";
import { MessageSquare } from "lucide-react";
import { BaseNode } from "./BaseNode";
import { useStore } from "../store";

export const PromptNode = ({ id, data }) => {
  const [prompt, setPrompt] = useState(data?.prompt || "");
  const updateNodeField = useStore((state) => state.updateNodeField);

  const handlePromptChange = (e) => {
    const val = e.target.value;
    setPrompt(val);
    updateNodeField(id, "prompt", val);
  };

  return (
    <BaseNode
      id={id}
      title="Prompt"
      color="bg-violet-500"
      icon={MessageSquare}
      handles={[{ type: "source", position: Position.Right, id: `${id}-output` }]}
    >
      <label className="space-y-1">
        <span className="text-xs font-medium text-slate-500">Template</span>
        <textarea
          value={prompt}
          onChange={handlePromptChange} 
          placeholder="Enter prompt..."
          className="w-full h-20 rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-sm resize-none outline-none focus:border-indigo-400 focus:ring-2 focus:ring-indigo-100"
        />
      </label>
    </BaseNode>
  );
};