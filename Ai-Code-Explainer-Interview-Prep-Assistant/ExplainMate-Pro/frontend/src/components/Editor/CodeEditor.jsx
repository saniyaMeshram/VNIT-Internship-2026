import { useState } from "react";
import Editor from "@monaco-editor/react";

export default function CodeEditorPanel({
  code,
  setCode,
  language = "python",
  onRun,
}) {
  const [isMinimized, setIsMinimized] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);

  const handleEditorChange = (value) => {
    setCode(value || "");
  };

  /* ================================
     MINIMIZED VIEW
  ================================= */

  if (isMinimized) {
    return (
      <div className="w-full rounded-xl border border-slate-700 bg-slate-900 overflow-hidden">
        <div className="flex items-center justify-between px-4 py-3">
          <div className="flex items-center gap-3">
            <span className="text-lg">💻</span>

            <div>
              <h2 className="text-sm font-semibold text-white">
                Code Editor
              </h2>

              <p className="text-xs text-slate-400">
                {language.toUpperCase()}
              </p>
            </div>
          </div>

          <button
            onClick={() => setIsMinimized(false)}
            className="px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-white text-sm transition"
          >
            ＋ Expand
          </button>
        </div>
      </div>
    );
  }

  /* ================================
     NORMAL / FULLSCREEN VIEW
  ================================= */

  return (
    <div
      className={
        isFullscreen
          ? "fixed inset-0 z-50 bg-slate-950 p-4"
          : "w-full"
      }
    >
      <div className="h-full rounded-xl border border-slate-700 bg-slate-900 overflow-hidden flex flex-col">
        {/* HEADER */}

        <div className="flex items-center justify-between px-4 py-3 bg-slate-900 border-b border-slate-700">
          <div className="flex items-center gap-3">
            <span className="text-lg">💻</span>

            <div>
              <h2 className="text-sm font-semibold text-white">
                Code Editor
              </h2>

              <p className="text-xs text-slate-400">
                Write or paste your code
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            {/* RUN */}

            {onRun && (
              <button
                onClick={onRun}
                className="px-3 py-1.5 rounded-lg bg-green-600 hover:bg-green-500 text-white text-sm font-medium transition"
              >
                ▶ Run
              </button>
            )}

            {/* MINIMIZE */}

            <button
              onClick={() => setIsMinimized(true)}
              className="px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-white text-sm transition"
              title="Minimize editor"
            >
              −
            </button>

            {/* FULLSCREEN */}

            <button
              onClick={() => setIsFullscreen(!isFullscreen)}
              className="px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-white text-sm transition"
              title="Fullscreen"
            >
              {isFullscreen ? "⛶ Exit" : "⛶"}
            </button>
          </div>
        </div>

        {/* EDITOR */}

        <div
          className={
            isFullscreen
              ? "flex-1 min-h-0"
              : "h-[430px]"
          }
        >
          <Editor
            height="100%"
            language={language}
            value={code}
            onChange={handleEditorChange}
            theme="vs-dark"
            options={{
              automaticLayout: true,
              minimap: {
                enabled: false,
              },
              fontSize: 14,
              lineNumbers: "on",
              wordWrap: "on",
              scrollBeyondLastLine: false,
              padding: {
                top: 12,
                bottom: 12,
              },
              suggestOnTriggerCharacters: true,
              quickSuggestions: true,
            }}
          />
        </div>

        {/* FOOTER */}

        <div className="flex items-center justify-between px-4 py-2 bg-slate-950 border-t border-slate-700">
          <div className="text-xs text-slate-400">
            {language.toUpperCase()}
          </div>

          <div className="text-xs text-slate-500">
            {code?.split("\n").length || 0} lines
          </div>
        </div>
      </div>
    </div>
  );
}