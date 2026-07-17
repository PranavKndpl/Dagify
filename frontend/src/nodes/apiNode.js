import { useState } from "react";
import { Position } from "reactflow";
import { Globe } from "lucide-react";
import { BaseNode } from "./BaseNode";
import { useStore } from "../store";

export const ApiNode = ({ id, data }) => {
  const [url, setUrl] = useState(data?.url || "");
  const [method, setMethod] = useState(data?.method || "GET");

  const updateNodeField = useStore((state) => state.updateNodeField);

  const handleUrlChange = (val) => {
    setUrl(val);
    updateNodeField(id, "url", val);
  };

  const handleMethodChange = (val) => {
    setMethod(val);
    updateNodeField(id, "method", val);
  };

  return (
    <BaseNode
      id={id}
      title="API Request"
      color="bg-cyan-500"
      icon={Globe}
      fields={[
        {
          label: "URL",
          type: "text",
          value: url,
          onChange: handleUrlChange,
          placeholder: "https://api.example.com",
        },
        {
          label: "Method",
          type: "select",
          value: method,
          options: ["GET", "POST", "PUT", "DELETE"],
          onChange: handleMethodChange,
        },
      ]}
      handles={[
        { type: "target", position: Position.Left, id: `${id}-trigger` },
        { type: "source", position: Position.Right, id: `${id}-response` },
      ]}
    />
  );
};