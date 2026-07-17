import { DraggableNode } from "./draggableNode";
import { Inbox, Bot, Upload, FileText, MessageSquare, Split, Globe, Merge, StickyNote } from "lucide-react";

export const PipelineToolbar = () => {
  return (
    <div className="sticky top-0 z-50 w-full bg-white/80 backdrop-blur-md border-b border-slate-200 px-6 py-4 shadow-sm">
      <div className="flex flex-wrap items-center justify-center gap-3">
        <DraggableNode type="customInput" label="Input" icon={Inbox} />
        <DraggableNode type="llm" label="LLM" icon={Bot} />
        <DraggableNode type="customOutput" label="Output" icon={Upload} />
        <DraggableNode type="text" label="Text" icon={FileText} />
        <DraggableNode type="prompt" label="Prompt" icon={MessageSquare} />
        <DraggableNode type="condition" label="Condition" icon={Split} />
        <DraggableNode type="api" label="API Request" icon={Globe} />
        <DraggableNode type="merge" label="Merge" icon={Merge} />
        <DraggableNode type="note" label="Note" icon={StickyNote} />
      </div>
    </div>
  );
};