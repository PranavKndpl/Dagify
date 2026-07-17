import { useState } from "react";
import { Position } from "reactflow";
import { Split } from "lucide-react";
import { BaseNode } from "./BaseNode";
import { useStore } from "../store";

export const ConditionNode = ({ id, data }) => {
  const [condition, setCondition] = useState(
    data?.condition || "=="
  );

  const updateNodeField = useStore((state) => state.updateNodeField);

  const handleConditionChange = (val) => {
    setCondition(val);
    updateNodeField(id, "condition", val);
  };

  return (
    <BaseNode
      id={id}
      title="Condition"
      color="bg-amber-500"
      icon={Split}
      fields={[
        {
          label: "Operator",
          type: "select",
          value: condition,
          options: ["==", "!=", ">", "<"],
          onChange: handleConditionChange,
        },
      ]}
      handles={[
        {
          type: "target",
          position: Position.Left,
          id: `${id}-input`,
        },
        {
          type: "source",
          position: Position.Right,
          id: `${id}-true`,
          style: { top: "30%" },
        },
        {
          type: "source",
          position: Position.Right,
          id: `${id}-false`,
          style: { top: "70%" },
        },
      ]}
    />
  );
};