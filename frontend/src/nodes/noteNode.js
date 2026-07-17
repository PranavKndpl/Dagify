import { useState } from "react";
import { StickyNote } from "lucide-react";
import { BaseNode } from "./BaseNode";
import { useStore } from "../store"; 

export const NoteNode = ({ id, data }) => {
  const [note, setNote] = useState(
    data?.note || "Add a comment..."
  );

  const updateNodeField = useStore((state) => state.updateNodeField); 

  const handleNoteChange = (e) => { 
    const val = e.target.value; 
    setNote(val); 
    updateNodeField(id, "note", val); 
  }; 

  return (
    <BaseNode
      id={id}
      title="Note"
      color="bg-yellow-400"
      icon={StickyNote}
      handles={[]}
    >
      <textarea
        value={note}
        onChange={handleNoteChange} 
        className="
          w-full
          h-24

          rounded-lg

          bg-yellow-100

          border
          border-yellow-200

          p-3

          text-sm
          text-slate-700

          resize-none

          outline-none

          focus:ring-2
          focus:ring-yellow-300
        "
        placeholder="Add a comment..."
      />
    </BaseNode>
  );
};