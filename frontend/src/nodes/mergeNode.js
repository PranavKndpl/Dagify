import { Position } from "reactflow";
import { Merge } from "lucide-react";
import { BaseNode } from "./BaseNode";

export const MergeNode = ({ id }) => {
  return (
    <BaseNode
      id={id}
      title="Merge"
      color="bg-orange-500"
      icon={Merge}
      handles={[
        {
          type: "target",
          position: Position.Left,
          id: `${id}-input1`,
          style: { top: "25%" },
        },
        {
          type: "target",
          position: Position.Left,
          id: `${id}-input2`,
          style: { top: "50%" },
        },
        {
          type: "target",
          position: Position.Left,
          id: `${id}-input3`,
          style: { top: "75%" },
        },
        {
          type: "source",
          position: Position.Right,
          id: `${id}-output`,
        },
      ]}
    >
      <p className="text-sm text-slate-500 text-center py-2">
        Merges 3 inputs into an array.
      </p>
    </BaseNode>
  );
};