import { useState } from "react";
import { Position } from "reactflow";
import { Upload } from "lucide-react";
import { BaseNode } from "./BaseNode";
import { useStore } from "../store";

export const OutputNode = ({ id, data }) => {
  const [currName, setCurrName] = useState(data?.outputName || "");

  const [outputType, setOutputType] = useState(
    data?.outputType || "Text"
  );

  const updateNodeField = useStore((state) => state.updateNodeField);

  const handleNameChange = (val) => {
    setCurrName(val);
    updateNodeField(id, "outputName", val);
  };

  const handleTypeChange = (val) => {
    setOutputType(val);
    updateNodeField(id, "outputType", val);
  };

  const defaultPlaceholder = id.replace("customOutput-", "output ");

  return (
    <BaseNode
      id={id}
      title="Output"
      color="bg-emerald-500"
      icon={Upload}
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
          value: outputType,
          options: ["Text", "Image"],
          onChange: handleTypeChange,
        },
      ]}
      handles={[
        {
          type: "target",
          position: Position.Left,
          id: `${id}-value`,
        },
      ]}
    />
  );
};