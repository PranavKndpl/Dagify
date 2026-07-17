import { Handle, useReactFlow } from "reactflow";
import { useStore } from "../store";

const themeMap = {
  "bg-blue-500": { bg: "bg-blue-100", text: "text-blue-600" },
  "bg-emerald-500": { bg: "bg-emerald-100", text: "text-emerald-600" },
  "bg-violet-500": { bg: "bg-violet-100", text: "text-violet-600" },
  "bg-cyan-500": { bg: "bg-cyan-100", text: "text-cyan-600" },
  "bg-amber-500": { bg: "bg-amber-100", text: "text-amber-600" },
  "bg-orange-500": { bg: "bg-orange-100", text: "text-orange-600" },
  "bg-yellow-400": { bg: "bg-yellow-100", text: "text-yellow-600" },
  "bg-sky-500": { bg: "bg-sky-100", text: "text-sky-600" },
};

export const BaseNode = ({
  id,
  title,
  children,
  handles = [],
  fields = [],
  color = "bg-indigo-500",
  icon: Icon,
  iconSize = 16,
}) => {
  const { setNodes, setEdges } = useReactFlow();

  const edges = useStore((state) => state.edges);

  const handleDelete = () => {
    setNodes((nodes) => nodes.filter((node) => node.id !== id));
    setEdges((edges) =>
      edges.filter((edge) => edge.source !== id && edge.target !== id)
    );
  };

  const theme =
    themeMap[color] || {
      bg: "bg-indigo-100",
      text: "text-indigo-600",
    };

  return (
    <div
      className="
        group
        relative
        min-w-[16rem]
        w-fit
        bg-white
        rounded-xl
        border
        border-slate-200
        shadow-sm
        hover:shadow-lg
        hover:border-indigo-300
        hover:-translate-y-0.5
        transition-all
        duration-200
      "
    >
      <div className={`h-1 rounded-t-xl ${color}`} />

      {handles.map((handle) => {
        const isConnected = edges.some(
          (edge) =>
            edge.sourceHandle === handle.id ||
            edge.targetHandle === handle.id
        );

        return (
          <Handle
            key={handle.id}
            {...handle}
            style={{
              ...handle.style,
              width: "12px",
              height: "12px",
              minWidth: "12px",
              minHeight: "12px",
              backgroundColor: isConnected ? "#6366f1" : "#ffffff",
              border: "2px solid #6366f1",
              [handle.position === "right" ? "right" : "left"]: "-6px",
            }}
            className="transition-all hover:scale-125 cursor-crosshair"
          />
        );
      })}

      <div className="px-5 py-4">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <div
              className={`
                w-8
                h-8
                shrink-0
                rounded-lg
                flex
                items-center
                justify-center
                ${theme.bg}
              `}
            >
              {Icon && (
                <Icon
                  size={iconSize}
                  className={theme.text}
                  strokeWidth={2}
                />
              )}
            </div>

            <span className="font-semibold text-slate-800 text-sm">
              {title}
            </span>
          </div>

          <button
            onClick={handleDelete}
            className="
              opacity-0
              group-hover:opacity-100
              w-7
              h-7
              rounded-md
              hover:bg-red-50
              text-slate-400
              hover:text-red-500
              transition
              flex
              items-center
              justify-center
            "
            title="Delete Node"
          >
            ×
          </button>
        </div>

        <div className="flex flex-col gap-4 text-xs text-slate-600">
          {fields.map((field, index) => (
            <div key={index} className="w-full">
              {field.type === "select" ? (
                <select
                  value={field.value}
                  onChange={(e) => field.onChange(e.target.value)}
                  className="
                    w-full rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-sm
                    outline-none transition focus:border-indigo-400 focus:ring-2 focus:ring-indigo-100
                  "
                >
                  <option value="" disabled hidden>{field.label}</option>
                  {field.options.map((opt) => (
                    <option key={opt}>{opt}</option>
                  ))}
                </select>
              ) : (
                <input
                  type={field.type}
                  value={field.value}
                  onChange={(e) => field.onChange(e.target.value)}
                  placeholder={field.placeholder || field.label} 
                  className="
                    w-full rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-sm
                    outline-none transition focus:border-indigo-400 focus:ring-2 focus:ring-indigo-100
                    placeholder:text-slate-400
                  "
                />
              )}
            </div>
          ))}

          {children}
        </div>
      </div>
    </div>
  );
};