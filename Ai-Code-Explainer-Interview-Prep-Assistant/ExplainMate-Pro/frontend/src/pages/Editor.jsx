import { useState } from "react";

import FileExplorer from "../components/Editor/FileExplorer";
import Toolbar from "../components/Editor/Toolbar";
import CodeEditor from "../components/Editor/CodeEditor";
import AIChat from "../components/Editor/AIChat";
import OutputConsole from "../components/Editor/OutputConsole";

function Editor() {
  const [code, setCode] = useState(`def binary_search(arr, target):
    left = 0
    right = len(arr) - 1

    while left <= right:
        mid = (left + right) // 2

        if arr[mid] == target:
            return mid

        elif arr[mid] < target:
            left = mid + 1

        else:
            right = mid - 1

    return -1


arr = [10, 20, 30, 40, 50]
target = 40

result = binary_search(arr, target)

print(result)
`);

  const [output, setOutput] = useState("");
  const [explanation, setExplanation] = useState("");
  const [currentLine, setCurrentLine] = useState(1);
  const [loading, setLoading] = useState(false);

  const lines = code.split("\n");

  // ==========================================
  // RUN
  // ==========================================

  const handleRun = async () => {
    try {
      setOutput("Running...");

      const response = await fetch(
        "http://127.0.0.1:8000/execute",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            code: code,
          }),
        }
      );

      const data = await response.json();

      if (data.error) {
        setOutput(`ERROR:\n${data.error}`);
      } else {
        setOutput(data.output || "Program completed successfully.");
      }
    } catch (error) {
      setOutput(
        `Backend connection error:\n${error.message}`
      );
    }
  };

  // ==========================================
  // AI EXPLAIN
  // ==========================================

  const handleExplain = async () => {
    try {
      setLoading(true);

      setExplanation(
        "🧠 AI is understanding your code..."
      );

      const response = await fetch(
        "http://127.0.0.1:8000/explain",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            code: code,
          }),
        }
      );

      const data = await response.json();

      if (data.success) {
        setExplanation(data.explanation);
      } else {
        setExplanation(
          data.error || "Unable to explain the code."
        );
      }
    } catch (error) {
      setExplanation(
        `Backend connection error:\n${error.message}`
      );
    } finally {
      setLoading(false);
    }
  };

  // ==========================================
  // EXPLAIN CURRENT LINE
  // ==========================================

  const handleExplainLine = async () => {
    try {
      setLoading(true);

      const selectedLine =
        lines[currentLine - 1] || "";

      setExplanation(
        `🧑‍🏫 Explaining line ${currentLine}...`
      );

      const response = await fetch(
        "http://127.0.0.1:8000/explain",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            code: `
Explain this Python code line to a complete beginner.

Line number: ${currentLine}

Code:
${selectedLine}

Explain:
1. What this line does
2. Why we use it
3. A simple real-world analogy
4. What changes after this line
`,
          }),
        }
      );

      const data = await response.json();

      if (data.success) {
        setExplanation(data.explanation);
      } else {
        setExplanation(
          data.error || "Unable to explain this line."
        );
      }
    } catch (error) {
      setExplanation(
        `Backend connection error:\n${error.message}`
      );
    } finally {
      setLoading(false);
    }
  };

  // ==========================================
  // DEBUG
  // ==========================================

  const handleDebug = () => {
    setExplanation(
      "🐞 Debug mode will analyze your code for errors and explain how to fix them."
    );
  };

  // ==========================================
  // OPTIMIZE
  // ==========================================

  const handleOptimize = () => {
    setExplanation(
      "⚡ Optimize mode will compare your current solution with a more efficient approach."
    );
  };

  // ==========================================
  // NEXT LINE
  // ==========================================

  const nextLine = () => {
    if (currentLine < lines.length) {
      setCurrentLine(currentLine + 1);
      setExplanation("");
    }
  };

  // ==========================================
  // PREVIOUS LINE
  // ==========================================

  const previousLine = () => {
    if (currentLine > 1) {
      setCurrentLine(currentLine - 1);
      setExplanation("");
    }
  };

  return (
    <div className="h-[calc(100vh-90px)] flex bg-slate-950">

      {/* =====================================
          FILE EXPLORER
      ====================================== */}

      <div className="w-64">
        <FileExplorer />
      </div>

      {/* =====================================
          MAIN AREA
      ====================================== */}

      <div className="flex-1 flex flex-col">

        {/* TOOLBAR */}

        <Toolbar
          onRun={handleRun}
          onExplain={handleExplain}
          onDebug={handleDebug}
          onOptimize={handleOptimize}
        />

        {/* ===================================
            BEGINNER STEP HEADER
        =================================== */}

        <div className="bg-slate-900 border-b border-slate-800 px-5 py-3 flex items-center justify-between">

          <div>
            <h2 className="text-white font-semibold">
              🧑‍🏫 Learn Your Code
            </h2>

            <p className="text-slate-400 text-sm">
              Click a line to understand what it does.
            </p>
          </div>

          <div className="text-sm text-blue-400">
            Step {currentLine} of {lines.length}
          </div>

        </div>

        {/* ===================================
            CODE + LEARNING PANEL
        =================================== */}

        <div className="flex-1 flex overflow-hidden">

          {/* CODE */}

          <div className="flex-1 overflow-auto">

            <div className="font-mono text-sm">

              {lines.map((line, index) => {
                const lineNumber = index + 1;

                const isActive =
                  lineNumber === currentLine;

                return (
                  <div
                    key={index}
                    onClick={() =>
                      setCurrentLine(lineNumber)
                    }
                    className={`flex cursor-pointer px-4 py-1 transition ${
                      isActive
                        ? "bg-blue-600/30 border-l-4 border-blue-500"
                        : "hover:bg-slate-800"
                    }`}
                  >

                    <span className="w-12 text-slate-500 select-none">
                      {lineNumber}
                    </span>

                    <span
                      className={
                        isActive
                          ? "text-blue-200"
                          : "text-slate-300"
                      }
                    >
                      {line || " "}
                    </span>

                  </div>
                );
              })}

            </div>

          </div>

          {/* =================================
              LEARNING PANEL
          ================================= */}

          <div className="w-96 border-l border-slate-800 bg-slate-900 p-5 overflow-auto">

            <h2 className="text-lg font-bold text-white mb-2">
              🧠 Understand This Line
            </h2>

            <p className="text-slate-400 text-sm mb-4">
              Currently selected: Line {currentLine}
            </p>

            {/* SELECTED CODE */}

            <div className="bg-slate-950 rounded-xl p-4 mb-4">

              <p className="text-xs text-slate-500 mb-2">
                CURRENT CODE
              </p>

              <code className="text-blue-300 text-sm">
                {lines[currentLine - 1] || "Empty line"}
              </code>

            </div>

            {/* EXPLAIN BUTTON */}

            <button
              onClick={handleExplainLine}
              disabled={loading}
              className="w-full bg-blue-600 hover:bg-blue-700 disabled:opacity-50 text-white py-3 rounded-xl font-semibold mb-4"
            >
              {loading
                ? "🧠 Thinking..."
                : "🧑‍🏫 Explain This Line"}
            </button>

            {/* NAVIGATION */}

            <div className="flex gap-2 mb-5">

              <button
                onClick={previousLine}
                disabled={currentLine === 1}
                className="flex-1 bg-slate-800 hover:bg-slate-700 disabled:opacity-30 py-2 rounded-lg"
              >
                ← Previous
              </button>

              <button
                onClick={nextLine}
                disabled={currentLine === lines.length}
                className="flex-1 bg-slate-800 hover:bg-slate-700 disabled:opacity-30 py-2 rounded-lg"
              >
                Next →
              </button>

            </div>

            {/* EXPLANATION */}

            {explanation && (
              <div className="bg-slate-950 rounded-xl p-4">

                <div className="text-green-400 font-semibold mb-3">
                  💡 Explanation
                </div>

                <div className="text-slate-300 text-sm leading-6 whitespace-pre-wrap">
                  {explanation}
                </div>

              </div>
            )}

          </div>

        </div>

        {/* ===================================
            OUTPUT
        =================================== */}

        <OutputConsole
          output={output}
        />

      </div>

      {/* =====================================
          AI CHAT
      ====================================== */}

      <div className="w-80">

        <AIChat
          code={code}
          explanation={explanation}
        />

      </div>

    </div>
  );
}

export default Editor;