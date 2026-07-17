import { useState } from 'react';
import { useStore } from './store';
import { shallow } from 'zustand/shallow';

export const SubmitButton = () => {
    const { nodes, edges } = useStore(
        (state) => ({
            nodes: state.nodes,
            edges: state.edges,
        }),
        shallow
    );

    const [isOpen, setIsOpen] = useState(false);
    const [result, setResult] = useState(null);
    const [isLoading, setIsLoading] = useState(false);

    const handleSubmit = async () => {
        const backendUrl =
            process.env.REACT_APP_BACKEND_URL || "http://localhost:8000";

        setIsLoading(true);

        try {
            const response = await fetch(`${backendUrl}/pipelines/parse`, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({
                    nodes,
                    edges,
                }),
            });

            if (!response.ok) {
                throw new Error(`HTTP ${response.status}`);
            }

            const data = await response.json();

            setResult(data);
            setIsOpen(true);
        } catch (error) {
            console.error("Error submitting pipeline:", error);
            setResult({
                error: "Failed to connect to the backend.",
            });
            setIsOpen(true);
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <>
            <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-50">
                <button
                    type="button"
                    onClick={handleSubmit}
                    disabled={isLoading}
                    className="
                        bg-indigo-600 hover:bg-indigo-700
                        text-white font-semibold
                        px-6 py-3 rounded-full
                        shadow-lg hover:shadow-xl
                        transition-all active:scale-95
                        flex items-center gap-2
                        disabled:opacity-70 disabled:cursor-not-allowed
                    "
                >
                    {isLoading ? "⏳ Analyzing..." : "🚀 Submit Pipeline"}
                </button>
            </div>

            {isOpen && (
                <div className="fixed inset-0 z-[100] flex items-center justify-center bg-slate-900/40 backdrop-blur-sm transition-opacity">
                    <div className="bg-white rounded-2xl shadow-2xl border border-slate-100 w-full max-w-sm overflow-hidden animate-in fade-in zoom-in duration-200">

                        <div className="bg-indigo-50 px-6 py-4 border-b border-indigo-100 flex items-center justify-between">
                            <h3 className="font-semibold text-indigo-900 flex items-center gap-2">
                                🚀 Analysis Complete
                            </h3>

                            <button
                                onClick={() => setIsOpen(false)}
                                className="text-indigo-400 hover:text-indigo-700 transition-colors"
                            >
                                ✕
                            </button>
                        </div>

                        <div className="p-6 space-y-4">
                            {result?.error ? (
                                <div className="text-red-500 font-medium flex items-center gap-2">
                                    ❌ {result.error}
                                </div>
                            ) : (
                                <>
                                    <div className="flex items-center justify-between bg-slate-50 p-3 rounded-lg border border-slate-100">
                                        <span className="text-slate-600 font-medium">
                                            📦 Nodes Found
                                        </span>
                                        <span className="text-slate-900 font-bold text-lg">
                                            {result?.num_nodes}
                                        </span>
                                    </div>

                                    <div className="flex items-center justify-between bg-slate-50 p-3 rounded-lg border border-slate-100">
                                        <span className="text-slate-600 font-medium">
                                            🔗 Edges Found
                                        </span>
                                        <span className="text-slate-900 font-bold text-lg">
                                            {result?.num_edges}
                                        </span>
                                    </div>

                                    <div
                                        className={`flex items-center justify-between p-3 rounded-lg border ${
                                            result?.is_dag
                                                ? "bg-emerald-50 border-emerald-100"
                                                : "bg-red-50 border-red-100"
                                        }`}
                                    >
                                        <span
                                            className={`font-medium ${
                                                result?.is_dag
                                                    ? "text-emerald-700"
                                                    : "text-red-700"
                                            }`}
                                        >
                                            {result?.is_dag
                                                ? "✅ Valid DAG"
                                                : "❌ Invalid DAG (Cycle)"}
                                        </span>

                                        <span
                                            className={`font-bold text-lg ${
                                                result?.is_dag
                                                    ? "text-emerald-700"
                                                    : "text-red-700"
                                            }`}
                                        >
                                            {result?.is_dag ? "Yes" : "No"}
                                        </span>
                                    </div>
                                </>
                            )}
                        </div>

                        <div className="px-6 py-4 bg-slate-50 border-t border-slate-100 flex justify-end">
                            <button
                                onClick={() => setIsOpen(false)}
                                className="bg-white border border-slate-200 hover:border-slate-300 text-slate-700 font-medium px-4 py-2 rounded-lg transition-colors shadow-sm active:scale-95"
                            >
                                Close
                            </button>
                        </div>

                    </div>
                </div>
            )}
        </>
    );
};