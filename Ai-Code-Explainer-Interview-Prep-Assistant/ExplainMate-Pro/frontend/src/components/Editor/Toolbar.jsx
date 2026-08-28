import {
  Play,
  Brain,
  Bug,
  Zap,
  Download,
} from "lucide-react";

function Toolbar({
  onRun,
  onExplain,
  onDebug,
  onOptimize,
}) {
  return (
    <div className="bg-slate-900 border-b border-slate-700 p-3 flex gap-3">

      <button
        onClick={onRun}
        className="bg-green-600 hover:bg-green-700 px-4 py-2 rounded-lg flex items-center gap-2 text-white"
      >
        <Play size={18} />
        Run
      </button>

      <button
        onClick={onExplain}
        className="bg-blue-600 hover:bg-blue-700 px-4 py-2 rounded-lg flex items-center gap-2 text-white"
      >
        <Brain size={18} />
        Explain
      </button>

      <button
        onClick={onDebug}
        className="bg-red-600 hover:bg-red-700 px-4 py-2 rounded-lg flex items-center gap-2 text-white"
      >
        <Bug size={18} />
        Debug
      </button>

      <button
        onClick={onOptimize}
        className="bg-purple-600 hover:bg-purple-700 px-4 py-2 rounded-lg flex items-center gap-2 text-white"
      >
        <Zap size={18} />
        Optimize
      </button>

      <button
        className="bg-slate-700 hover:bg-slate-600 px-4 py-2 rounded-lg flex items-center gap-2 text-white"
      >
        <Download size={18} />
        Download
      </button>

    </div>
  );
}

export default Toolbar;