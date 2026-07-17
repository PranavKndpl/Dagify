import { useState } from "react";
import { Position } from "reactflow";
import { Inbox } from "lucide-react";
import { BaseNode } from "./BaseNode";
import { useStore } from "../store";

export const InputNode = ({ id, data }) => {
  const [currName, setCurrName] = useState(data?.inputName || "");
  const [inputType, setInputType] = useState(data?.inputType || "Text");

  const updateNodeField = useStore((state) => state.updateNodeField);

  const handleNameChange = (val) => {
    setCurrName(val);
    updateNodeField(id, "inputName", val);
  };

  const handleTypeChange = (val) => {
    setInputType(val);
    updateNodeField(id, "inputType", val);
  };

  const defaultPlaceholder = id.replace("customInput-", "input ");

  return (
    <BaseNode
      id={id}
      title="Input"
      color="bg-blue-500"
      icon={Inbox}
      fields={[
        {
          label: "Name",
          type: "text",
          value: currName,
          onChange: handleNameChange,
          placeholder: defaultPlaceholder, 
        },
        {
          label: "Type",
          type: "select",
          value: inputType,
          options: ["Text", "File"],
          onChange: handleTypeChange,
        },
      ]}
      handles={[
        { type: "source", position: Position.Right, id: `${id}-value` },
      ]}
    />
  );
};