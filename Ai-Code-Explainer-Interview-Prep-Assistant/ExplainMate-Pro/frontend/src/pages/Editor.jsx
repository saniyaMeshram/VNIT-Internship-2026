import { useEffect, useMemo, useRef, useState } from "react";

import {

  Play,

  Sparkles,

  Zap,

  Copy,

  RotateCcw,

  Trash2,

  ChevronLeft,

  ChevronRight,

  PlayCircle,

  PauseCircle,

  Video,

  CheckCircle2,

  AlertCircle,

  Code2,

  Brain,

  Layers3,

  Clock3,

  Database,

  Minus,

  Plus,

  Maximize2,

  Minimize2,

} from "lucide-react";
import LogicGraph from "../components/LogicGraph";



const API_BASE = "http://127.0.0.1:8000";



const EXAMPLES = {

  Python: `def add_numbers(a, b):

    result = a + b

    return result



x = 10

y = 20



answer = add_numbers(x, y)

print(answer)`,



  Java: `public class Main {

    public static void main(String[] args) {

        int x = 10;

        int y = 20;

        int result = x + y;



        System.out.println(result);

    }

}`,



  "C++": `#include <iostream>

using namespace std;



int main() {

    int x = 10;

    int y = 20;

    int result = x + y;



    cout << result << endl;



    return 0;

}`,



  JavaScript: `function addNumbers(a, b) {

    const result = a + b;

    return result;

}



const x = 10;

const y = 20;



const answer = addNumbers(x, y);

console.log(answer);`,



  C: `#include <stdio.h>



int main() {

    int x = 10;

    int y = 20;

    printf("%d\\\n", x + y);

    return 0;

}`,



  HTML: `<!DOCTYPE html>

<html>

<head>

  <title>Student Profile</title>

</head>

<body>

  <h1>Saniya's Profile</h1>

  <p>Welcome to my webpage.</p>

</body>

</html>`,



  CSS: `body {

  font-family: Arial, sans-serif;

  margin: 20px;

}



h1 {

  font-size: 32px;

}`,



  TypeScript: `function add(a: number, b: number): number {

  return a + b;

}



console.log(add(10, 20));`,



  SQL: `CREATE TABLE students (

  id INT,

  name VARCHAR(100)

);



SELECT * FROM students;`,

};



function createCssPreviewDocument(css) {

  return `<!DOCTYPE html>

<html>

<head>

  <meta charset="UTF-8" />

  <meta name="viewport" content="width=device-width, initial-scale=1.0" />

  <style>

    ${css || ""}

    html, body { min-height: 100%; }

    body { margin: 0; }

  </style>

</head>

<body>

  <main class="preview-page">

    <header class="preview-header">

      <h1>CSS Browser Preview</h1>

      <p>This page is generated automatically to preview your CSS.</p>

    </header>



    <section class="card">

      <h2>Styled Card</h2>

      <p>Your CSS is applied to this real HTML content.</p>

      <button>Sample Button</button>

    </section>



    <section class="content">

      <h2>Content Section</h2>

      <p>Lorem ipsum dolor sit amet. This helps demonstrate text styling, spacing and layout.</p>

      <ul>

        <li>First item</li>

        <li>Second item</li>

        <li>Third item</li>

      </ul>

    </section>

  </main>

</body>

</html>`;

}



const LANGUAGES = [

  "Python",

  "Java",

  "C",

  "C++",

  "JavaScript",

  "HTML",

  "CSS",

  "TypeScript",

  "SQL",

];



function getLanguageValue(language) {

  if (language === "Python") return "python";

  if (language === "Java") return "java";

  if (language === "C") return "c";

  if (language === "C++") return "cpp";

  if (language === "JavaScript") return "javascript";

  if (language === "TypeScript") return "typescript";

  if (language === "HTML") return "html";

  if (language === "CSS") return "css";

  if (language === "SQL") return "sql";



  return language.toLowerCase();

}



function getCodeTitle(code) {

  const functionMatch = code.match(

    /(?:def|function|public\s+static|int|void)\s+([A-Za-z_][A-Za-z0-9_]*)/

  );



  if (functionMatch?.[1]) {

    return functionMatch[1]

      .replace(/_/g, " ")

      .replace(/\b\w/g, (letter) =>

        letter.toUpperCase()

      );

  }



  return "Code Explanation";

}



function getStepExplanation(step) {

  if (!step) {

    return "No explanation available for this step.";

  }



  if (typeof step.explanation === "string") {

    return step.explanation;

  }



  if (step.explanation?.logic) {

    return step.explanation.logic;

  }



  if (step.explanation?.summary) {

    return step.explanation.summary;

  }



  if (step.explanation?.details?.length) {

    return step.explanation.details.join(" • ");

  }



  return "The program is executing this line.";

}



function PanelButton({

  minimized,

  onClick,

  title,

}) {

  return (

    <button

      onClick={onClick}

      title={title}

      className="rounded-lg border border-white/10 bg-white/5 p-2 text-slate-400 transition hover:bg-white/10 hover:text-white"

    >

      {minimized ? (

        <Plus size={16} />

      ) : (

        <Minus size={16} />

      )}

    </button>

  );

}



function RecursionTreeDiagram({ nodes }) {
  const items = (Array.isArray(nodes) ? nodes : []).map((node, index) => {
    const id = String(node.id ?? node.call_id ?? index + 1);
    const rawParent = node.parent_id ?? node.parentId ?? node.parent ?? null;
    const parent =
      rawParent == null || rawParent === ""
        ? null
        : String(
            typeof rawParent === "object"
              ? rawParent.id ?? rawParent.call_id ?? ""
              : rawParent
          );
    return { node, id, parent, index };
  });

  const [timelineStep, setTimelineStep] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [speed, setSpeed] = useState(900);

  // Animation state is reset by the Restart control and when a new tree is loaded.
  // Avoid synchronous setState calls inside an effect to satisfy React Hooks lint rules.

  const totalSteps = Math.max(1, items.length * 2);
  useEffect(() => {
    if (!playing || items.length === 0) return undefined;
    const timer = setInterval(() => {
      setTimelineStep((current) => {
        if (current >= totalSteps - 1) {
          setPlaying(false);
          return current;
        }
        return current + 1;
      });
    }, speed);
    return () => clearInterval(timer);
  }, [playing, speed, totalSteps, items.length]);

  const isReturning = timelineStep >= items.length;
  const callCount = isReturning
    ? items.length
    : Math.min(items.length, timelineStep + 1);
  const returnedCount = isReturning ? timelineStep - items.length + 1 : 0;
  const activeItemIndex = isReturning
    ? Math.max(0, items.length - returnedCount)
    : Math.max(0, callCount - 1);

  const byId = new Map(items.map((item) => [item.id, item]));
  const depthOf = (item) => {
    let depth = 0;
    let parentId = item.parent;
    const visited = new Set([item.id]);
    while (parentId && byId.has(parentId) && !visited.has(parentId)) {
      visited.add(parentId);
      depth += 1;
      parentId = byId.get(parentId).parent;
    }
    return depth;
  };

  const levels = new Map();
  items.forEach((item) => {
    const depth = depthOf(item);
    if (!levels.has(depth)) levels.set(depth, []);
    levels.get(depth).push(item);
  });

  const nodeRadius = 66;
  const rowGap = 190;
  const topPadding = 88;
  const sidePadding = 110;
  const maxNodesInLevel = Math.max(1, ...Array.from(levels.values(), (level) => level.length));
  const width = Math.max(760, maxNodesInLevel * 230 + sidePadding * 2);
  const positions = new Map();

  levels.forEach((level, depth) => {
    const spacing = width / (level.length + 1);
    level.forEach((item, index) => {
      positions.set(item.id, {
        ...item,
        x: spacing * (index + 1),
        y: topPadding + depth * rowGap,
      });
    });
  });

  const maxDepth = Math.max(0, ...levels.keys());
  const height = topPadding + maxDepth * rowGap + nodeRadius + 45;
  const getLabel = (node) =>
    node.function_name ?? node.function ?? node.name ?? node.func ?? "Function call";
  const getArgs = (node) => node.args ?? node.arguments ?? node.parameters ?? {};
  const getResult = (node) => node.result ?? node.return_value ?? node.returnValue;
  const progress = items.length ? Math.min(100, ((timelineStep + 1) / totalSteps) * 100) : 0;

  const restart = () => {
    setTimelineStep(0);
    setPlaying(false);
  };

  return (
    <div className="overflow-hidden rounded-xl border border-white/10 bg-[#070c1b]">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 bg-[#0b1124] p-4">
        <div>
          <p className="font-semibold text-white">Animated recursion playback</p>
          <p className="mt-1 text-xs text-slate-400">
            {items.length === 0
              ? "No recursive calls were returned."
              : isReturning
                ? "Return phase: results travel back up the call stack."
                : "Call phase: each function call appears in order."}
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={restart}
            className="flex items-center gap-2 rounded-lg border border-white/10 px-3 py-2 text-xs font-semibold text-slate-200 hover:bg-white/10"
          >
            <RotateCcw size={14} /> Restart
          </button>
          <button
            type="button"
            onClick={() => {
              if (timelineStep >= totalSteps - 1) setTimelineStep(0);
              setPlaying((value) => !(value && timelineStep < totalSteps - 1));
            }}
            disabled={items.length === 0}
            className="flex items-center gap-2 rounded-lg bg-violet-600 px-4 py-2 text-xs font-semibold hover:bg-violet-500 disabled:opacity-40"
          >
            {playing ? <PauseCircle size={15} /> : <PlayCircle size={15} />}
            {playing ? "Pause" : "Play"}
          </button>
          <label className="flex items-center gap-2 text-xs text-slate-400">
            Speed
            <select
              value={speed}
              onChange={(event) => setSpeed(Number(event.target.value))}
              className="rounded-lg border border-white/10 bg-[#070b18] px-2 py-2 text-white"
            >
              <option value={1500}>0.5×</option>
              <option value={900}>1×</option>
              <option value={450}>2×</option>
            </select>
          </label>
        </div>
      </div>

      <div className="h-1.5 bg-white/5">
        <div
          className="h-full bg-gradient-to-r from-violet-500 to-cyan-400 transition-all duration-300"
          style={{ width: `${progress}%` }}
        />
      </div>

      <div className="flex flex-wrap items-center justify-between gap-2 px-4 py-3 text-xs">
        <span className="text-violet-300">
          Step {items.length ? Math.min(timelineStep + 1, totalSteps) : 0} / {items.length ? totalSteps : 0}
        </span>
        <span className={isReturning ? "text-emerald-300" : "text-cyan-300"}>
          {isReturning ? "↩ Returning values" : "↘ Creating calls"}
        </span>
        <div className="flex gap-2">
          <button
            type="button"
            onClick={() => { setPlaying(false); setTimelineStep((step) => Math.max(0, step - 1)); }}
            disabled={timelineStep === 0}
            className="rounded-md border border-white/10 px-3 py-1.5 text-slate-300 hover:bg-white/10 disabled:opacity-30"
          >
            Previous
          </button>
          <button
            type="button"
            onClick={() => { setPlaying(false); setTimelineStep((step) => Math.min(totalSteps - 1, step + 1)); }}
            disabled={timelineStep >= totalSteps - 1}
            className="rounded-md border border-white/10 px-3 py-1.5 text-slate-300 hover:bg-white/10 disabled:opacity-30"
          >
            Next
          </button>
        </div>
      </div>

      <div className="w-full overflow-auto">
        <svg
          width={width}
          height={height}
          viewBox={`0 0 ${width} ${height}`}
          role="img"
          aria-label="Animated connected recursion tree with circular function-call nodes"
          className="block min-w-full"
        >
          <defs>
            <marker id="recursion-tree-arrow" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto">
              <path d="M0,0 L6,3 L0,6 Z" fill="#818cf8" />
            </marker>
            <filter id="recursion-tree-glow" x="-30%" y="-30%" width="160%" height="160%">
              <feGaussianBlur stdDeviation="3" result="blur" />
              <feMerge><feMergeNode in="blur" /><feMergeNode in="SourceGraphic" /></feMerge>
            </filter>
          </defs>

          {items.map((item) => {
            const child = positions.get(item.id);
            const parent = item.parent ? positions.get(item.parent) : null;
            if (!child || !parent || item.index >= callCount) return null;
            const startY = parent.y + nodeRadius - 4;
            const endY = child.y - nodeRadius + 4;
            const middleY = (startY + endY) / 2;
            return (
              <g key={`edge-${item.id}`}>
                <path
                  d={`M ${parent.x} ${startY} C ${parent.x} ${middleY}, ${child.x} ${middleY}, ${child.x} ${endY}`}
                  fill="none"
                  stroke={isReturning && item.index >= activeItemIndex ? "#34d399" : "#818cf8"}
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeDasharray="600"
                  strokeDashoffset="0"
                  markerEnd="url(#recursion-tree-arrow)"
                  style={{ transition: "stroke 450ms ease, opacity 450ms ease" }}
                />
              </g>
            );
          })}

          {items.map((item) => {
            const point = positions.get(item.id);
            if (!point || item.index >= callCount) return null;
            const args = getArgs(item.node);
            const argsText = typeof args === "string" ? args : JSON.stringify(args);
            const result = getResult(item.node);
            const label = String(getLabel(item.node));
            const callNumber = item.node.call_number ?? item.node.callNumber ?? item.id;
            const returned = isReturning && item.index >= activeItemIndex;
            const active = item.index === activeItemIndex;
            return (
              <g
                key={`node-${item.id}`}
                style={{ opacity: 1, transition: "opacity 400ms ease, transform 400ms ease" }}
              >
                <circle
                  cx={point.x}
                  cy={point.y}
                  r={active ? nodeRadius + 5 : nodeRadius}
                  fill={returned ? "#063d35" : "#151438"}
                  stroke={returned ? "#34d399" : active ? "#67e8f9" : "#818cf8"}
                  strokeWidth={active ? "4" : "2.5"}
                  filter={active ? "url(#recursion-tree-glow)" : undefined}
                  style={{ transition: "all 450ms ease" }}
                />
                <text x={point.x} y={point.y - 28} textAnchor="middle" fill="#c4b5fd" fontSize="12" fontWeight="600">
                  {`Call #${callNumber}`}
                </text>
                <text x={point.x} y={point.y - 7} textAnchor="middle" fill="#67e8f9" fontSize="13" fontWeight="700">
                  {label.length > 18 ? `${label.slice(0, 16)}…` : label}
                </text>
                <text x={point.x} y={point.y + 14} textAnchor="middle" fill="#e2e8f0" fontSize="11">
                  {String(argsText ?? "{}").length > 22 ? `${String(argsText).slice(0, 20)}…` : String(argsText ?? "{}")}
                </text>
                <text x={point.x} y={point.y + 36} textAnchor="middle" fill={returned ? "#6ee7b7" : "#94a3b8"} fontSize="12">
                  {returned ? `Return: ${String(result ?? "done").slice(0, 14)}` : "Calling…"}
                </text>
              </g>
            );
          })}
          {items.length === 0 && (
            <text x={width / 2} y={height / 2} textAnchor="middle" fill="#94a3b8" fontSize="16">
              No recursion calls found in this code.
            </text>
          )}
        </svg>
      </div>
    </div>
  );
}

function Editor() {

  const [language, setLanguage] =

    useState("Python");



  const [code, setCode] = useState(

    EXAMPLES.Python

  );



  const [output, setOutput] =

    useState("");



  const [explanation, setExplanation] =

    useState("");



  const [concepts, setConcepts] =

    useState([]);



  const [steps, setSteps] =

    useState([]);

  const [logicGraph, setLogicGraph] = useState(null);



  const [currentStep, setCurrentStep] =

    useState(0);



  const [loading, setLoading] =

    useState(false);



  const [videoLoading, setVideoLoading] =

    useState(false);



  const [videoUrl, setVideoUrl] =

    useState("");

  const [recursionTree, setRecursionTree] = useState(null);
  const [recursionLoading, setRecursionLoading] = useState(false);
  const [recursionError, setRecursionError] = useState("");



  const [fontSize, setFontSize] =

    useState(14);



  const [isPlaying, setIsPlaying] =

    useState(false);



  const [copied, setCopied] =

    useState(false);



  const [error, setError] =

    useState("");



  const [panels, setPanels] =

    useState({

      code: false,

      visual: false,

      teacher: false,

      output: false,

      video: false,

    });



  const [fullscreen, setFullscreen] =

    useState(null);



  const codePanelRef =

    useRef(null);



  const currentExecutionStep =

    steps[currentStep];



  const lines = useMemo(

    () => code.split("\n"),

    [code]

  );



  /* =====================================================

     PANEL TOGGLE

  ===================================================== */



  const togglePanel = (panel) => {

    setPanels((previous) => ({

      ...previous,

      [panel]: !previous[panel],

    }));

  };



  /* =====================================================

     FULLSCREEN CODE EDITOR

  ===================================================== */



  const handleCodeFullscreen = async () => {

    try {

      if (!document.fullscreenElement) {

        await codePanelRef.current?.requestFullscreen();

        setFullscreen("code");

      } else {

        await document.exitFullscreen();

        setFullscreen(null);

      }

    } catch (error) {

      console.error(

        "Fullscreen error:",

        error

      );

    }

  };





  useEffect(() => {

    const handleFullscreenChange = () => {

      if (!document.fullscreenElement) {

        setFullscreen(null);

      }

    };



    document.addEventListener(

      "fullscreenchange",

      handleFullscreenChange

    );



    return () => {

      document.removeEventListener(

        "fullscreenchange",

        handleFullscreenChange

      );

    };

  }, []);



  /* =====================================================

     CHANGE LANGUAGE

  ===================================================== */



  const handleLanguageChange = (

    newLanguage

  ) => {

    setLanguage(newLanguage);



    setCode(EXAMPLES[newLanguage]);



    setOutput("");

    setExplanation("");

    setConcepts([]);

    setSteps([]);
    setLogicGraph(null);

    setCurrentStep(0);

    setVideoUrl("");

    setError("");

    setIsPlaying(false);

  };



  /* =====================================================

     RUN CODE

  ===================================================== */



  const handleRun = async () => {

    if (!code.trim()) {

      setError(

        "Please enter some code first."

      );

      return;

    }



    setLoading(true);

    setOutput("Running your code...");

    setError("");



    try {

      const response = await fetch(

        `${API_BASE}/execute`,

        {

          method: "POST",

          headers: {

            "Content-Type":

              "application/json",

          },

          body: JSON.stringify({

            code,

            language: getLanguageValue(language),

          }),

        }

      );



      const text =

        await response.text();



      let data = {};



      try {

        data = text

          ? JSON.parse(text)

          : {};

      } catch {

        throw new Error(

          `Backend returned invalid JSON. Response: ${text}`

        );

      }



      if (!response.ok) {

        throw new Error(

          data?.detail?.[0]?.msg ||

            data?.detail ||

            data?.error ||

            `Backend error: ${response.status}`

        );

      }



      if (data.execution) {

        if (data.execution.output) {

          setOutput(

            data.execution.output

          );

        } else if (data.execution.error) {

          setOutput(

            data.execution.error

          );

        } else {

          setOutput(

            "Program executed successfully."

          );

        }

      } else if (data.output) {

        setOutput(data.output);

      } else {

        setOutput(

          "Program executed successfully."

        );

      }

    } catch (err) {

      console.error(

        "Run error:",

        err

      );



      setOutput("");



      setError(

        err?.message ||

          "Unable to execute code. Please make sure the backend is running."

      );

    } finally {

      setLoading(false);

    }

  };



  /* =====================================================

     ANALYZE CODE

  ===================================================== */



  const handleAnalyze = async () => {

    if (!code.trim()) {

      setError(

        "Please enter some code first."

      );

      return;

    }



    setLoading(true);

    setError("");



    setExplanation(

      "🤖 ExplainMate AI is understanding your code..."

    );



    setConcepts([]);

    setSteps([]);

    setCurrentStep(0);

    setVideoUrl("");

    setIsPlaying(false);



    try {

      const response = await fetch(

        `${API_BASE}/analyze`,

        {

          method: "POST",

          headers: {

            "Content-Type":

              "application/json",

          },

          body: JSON.stringify({

            code: code,

            language:

              getLanguageValue(language),

          }),

        }

      );



      /*

       * Read response safely.

       * This gives us a much better error

       * than simply showing "Failed to fetch".

       */



      const text =

        await response.text();



      let data = {};



      try {

        data = text

          ? JSON.parse(text)

          : {};

      } catch {

        throw new Error(

          `Backend returned invalid JSON. Response: ${text}`

        );

      }



      if (!response.ok) {

        throw new Error(

          data?.detail?.[0]?.msg ||

            data?.detail ||

            data?.error ||

            `Backend error: ${response.status}`

        );

      }



      if (data.success === false) {

        throw new Error(

          data.error ||

            "Code analysis failed."

        );

      }



      setLogicGraph(data.logic_graph || null);

      /* ==========================================

         EXPLANATION

      ========================================== */



      if (

        typeof data.explanation ===

        "string"

      ) {

        setExplanation(

          data.explanation

        );

      } else if (

        data.explanation?.explanation

      ) {

        setExplanation(

          data.explanation.explanation

        );

      } else if (data.explanation) {

        setExplanation(

          JSON.stringify(

            data.explanation,

            null,

            2

          )

        );

      } else {

        setExplanation(

          "The code was analyzed successfully."

        );

      }



      /* ==========================================

         CONCEPTS

      ========================================== */



      if (Array.isArray(data.concepts)) {

        setConcepts(

          data.concepts

        );

      }



      /* ==========================================

         EXECUTION STEPS

      ========================================== */



      let detectedSteps = [];



      if (

        Array.isArray(

          data.execution?.steps

        )

      ) {

        detectedSteps =

          data.execution.steps;

      } else if (

        Array.isArray(

          data.explanation?.steps

        )

      ) {

        detectedSteps =

          data.explanation.steps;

      }



      setSteps(detectedSteps);



      /* ==========================================

         OUTPUT

      ========================================== */



      if (data.execution?.output) {

        setOutput(

          data.execution.output

        );

      }



    } catch (err) {

      console.error(

        "Analyze error:",

        err

      );



      setExplanation("");



      setError(

        err?.message ||

          "Unable to connect to ExplainMate backend."

      );

    } finally {

      setLoading(false);

    }

  };



  /* =====================================================

     UNDERSTAND

  ===================================================== */



  const handleGenerateRecursionTree = async () => {
    if (language !== "Python") {
      setRecursionError("The recursion tree currently supports Python only.");
      setRecursionTree(null);
      return;
    }
    if (!code.trim()) {
      setRecursionError("Please enter Python code first.");
      setRecursionTree(null);
      return;
    }
    setRecursionLoading(true);
    setRecursionError("");
    setRecursionTree(null);
    try {
      const response = await fetch(`${API_BASE}/recursion-tree`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ code, max_calls: 300 }),
      });
      const data = await response.json();
      if (!response.ok || data.success === false) {
        const detail = Array.isArray(data.detail)
          ? data.detail.map((item) => item.msg || String(item)).join("; ")
          : data.detail;
        throw new Error(data.error || detail || "Unable to generate recursion tree.");
      }
      setRecursionTree(data);
    } catch (err) {
      setRecursionError(err.message || "Could not connect to the backend.");
    } finally {
      setRecursionLoading(false);
    }
  };

  const handleUnderstand = async () => {

    await handleAnalyze();

  };



  /* =====================================================

     GENERATE VIDEO

  ===================================================== */



  const handleGenerateVideo = async () => {

    if (!code.trim()) {

      setError(

        "Please enter some code first."

      );

      return;

    }



    setVideoLoading(true);

    setVideoUrl("");

    setError("");



    try {

      const title =

        getCodeTitle(code);



      const response = await fetch(

        `${API_BASE}/generate-video`,

        {

          method: "POST",

          headers: {

            "Content-Type":

              "application/json",

          },

          body: JSON.stringify({

            code,

            problem_title: title,

            language: getLanguageValue(language),

          }),

        }

      );



      const text =

        await response.text();



      let data = {};



      try {

        data = text

          ? JSON.parse(text)

          : {};

      } catch {

        throw new Error(

          `Backend returned invalid JSON. Response: ${text}`

        );

      }



      if (!response.ok) {

        throw new Error(

          data?.detail?.[0]?.msg ||

            data?.detail ||

            data?.error ||

            `Backend error: ${response.status}`

        );

      }



      if (data.success === false) {

        throw new Error(

          data.error ||

            "Video generation failed."

        );

      }



      if (!data.video_path) {

        throw new Error(

          "Backend generated the video but did not return a video path."

        );

      }



      const encodedPath =

        encodeURIComponent(

          data.video_path

        );



      const playableUrl =

        `${API_BASE}/video?path=${encodedPath}`;



      setVideoUrl(

        playableUrl

      );

    } catch (err) {

      console.error(

        "Video error:",

        err

      );



      setError(

        err?.message ||

          "Unable to generate explanation video."

      );

    } finally {

      setVideoLoading(false);

    }

  };



  /* =====================================================

     COPY

  ===================================================== */



  const handleCopy = async () => {

    try {

      await navigator.clipboard.writeText(

        code

      );



      setCopied(true);



      setTimeout(() => {

        setCopied(false);

      }, 1500);

    } catch {

      setError(

        "Unable to copy code."

      );

    }

  };



  /* =====================================================

     RESET

  ===================================================== */



  const handleReset = () => {

    setCode(

      EXAMPLES[language]

    );



    setOutput("");

    setExplanation("");

    setConcepts([]);

    setSteps([]);
    setLogicGraph(null);

    setCurrentStep(0);

    setVideoUrl("");

    setError("");

    setIsPlaying(false);

  };



  /* =====================================================

     CLEAR

  ===================================================== */



  const handleClear = () => {

    setCode("");



    setOutput("");

    setExplanation("");

    setConcepts([]);

    setSteps([]);
    setLogicGraph(null);

    setCurrentStep(0);

    setVideoUrl("");

    setError("");

    setIsPlaying(false);

  };



  /* =====================================================

     STEP NAVIGATION

  ===================================================== */



  const previousStep = () => {

    setCurrentStep((previous) =>

      Math.max(

        0,

        previous - 1

      )

    );

  };



  const nextStep = () => {

    setCurrentStep((previous) =>

      Math.min(

        Math.max(

          steps.length - 1,

          0

        ),

        previous + 1

      )

    );

  };



  /* =====================================================

     AUTO PLAY

  ===================================================== */



  useEffect(() => {

    if (

      !isPlaying ||

      steps.length === 0

    ) {

      return;

    }



    const timer =

      setInterval(() => {

        setCurrentStep(

          (previous) => {

            if (

              previous >=

              steps.length - 1

            ) {

              setIsPlaying(false);

              return previous;

            }



            return previous + 1;

          }

        );

      }, 2200);



    return () =>

      clearInterval(timer);

  }, [

    isPlaying,

    steps.length,

  ]);



  /* =====================================================

     MAIN UI

  ===================================================== */



  return (

    <div className="min-h-screen bg-[#050816] text-white">



      {/* =================================================

          HEADER

      ================================================= */}



      <header className="sticky top-0 z-40 border-b border-white/10 bg-[#080d20]/95 backdrop-blur-xl">



        <div className="flex flex-wrap items-center justify-between gap-3 px-5 py-3">



          <div className="flex items-center gap-3">



            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-blue-500 to-violet-600 shadow-lg shadow-blue-500/20">

              <Brain size={21} />

            </div>



            <div>

              <h1 className="text-lg font-bold">

                ExplainMate Pro

              </h1>



              <p className="text-xs text-slate-400">

                See how your code works

              </p>

            </div>



          </div>



          <div className="flex flex-wrap items-center gap-2">



            <button

              onClick={handleRun}

              disabled={loading}

              className="flex items-center gap-2 rounded-lg bg-emerald-600 px-4 py-2 text-sm font-semibold transition hover:bg-emerald-500 disabled:cursor-not-allowed disabled:opacity-50"

            >

              <Play size={16} />



              {loading

                ? "Running..."

                : "Run"}

            </button>



            <button

              onClick={handleUnderstand}

              disabled={loading}

              className="flex items-center gap-2 rounded-lg bg-blue-600 px-4 py-2 text-sm font-semibold transition hover:bg-blue-500 disabled:cursor-not-allowed disabled:opacity-50"

            >

              <Sparkles size={16} />



              {loading

                ? "Understanding..."

                : "Understand My Code"}

            </button>



            <button

              onClick={

                handleGenerateVideo

              }

              disabled={

                videoLoading

              }

              className="flex items-center gap-2 rounded-lg bg-gradient-to-r from-violet-600 to-fuchsia-600 px-4 py-2 text-sm font-semibold transition hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-50"

            >

              <Video size={16} />



              {videoLoading

                ? "Creating Lesson..."

                : "Generate Video"}

            </button>

            <button
              onClick={handleGenerateRecursionTree}
              disabled={recursionLoading}
              className="flex items-center gap-2 rounded-lg bg-violet-600 px-4 py-2 text-sm font-semibold transition hover:bg-violet-500 disabled:cursor-not-allowed disabled:opacity-50"
            >
              <Layers3 size={16} />
              {recursionLoading ? "Generating Tree..." : "Recursion Tree"}
            </button>



          </div>



        </div>



      </header>



      {/* =================================================

          ERROR

      ================================================= */}



      {error && (

        <div className="mx-5 mt-4 flex items-start gap-3 rounded-xl border border-red-500/30 bg-red-500/10 p-4 text-sm text-red-300">



          <AlertCircle

            size={18}

            className="mt-0.5 shrink-0"

          />



          <div>

            <p className="font-semibold">

              Something went wrong

            </p>



            <p className="mt-1 break-words text-red-200/80">

              {error}

            </p>

          </div>



        </div>

      )}



      {/* =================================================

          WORKSPACE

      ================================================= */}



      <main className="p-5">



        <div

          className={`grid gap-4 ${

            panels.code &&

            panels.visual &&

            panels.teacher

              ? "grid-cols-1"

              : "grid-cols-1 xl:grid-cols-[minmax(380px,0.9fr)_minmax(420px,1.1fr)_minmax(300px,0.7fr)]"

          }`}

        >



          {/* =================================================

              CODE PANEL

          ================================================= */}



          <section

            ref={codePanelRef}

            className={`flex flex-col overflow-hidden rounded-2xl border border-white/10 bg-[#0b1124] shadow-2xl ${

              fullscreen === "code"

                ? "h-screen"

                : ""

            }`}

          >



            <div className="flex items-center justify-between border-b border-white/10 bg-[#10172d] px-4 py-3">



              <div className="flex items-center gap-2">



                <Code2

                  size={18}

                  className="text-blue-400"

                />



                <span className="font-semibold">

                  Your Code

                </span>



              </div>



              <div className="flex items-center gap-2">



                <select

                  value={language}

                  onChange={(e) =>

                    handleLanguageChange(

                      e.target.value

                    )

                  }

                  className="rounded-lg border border-white/10 bg-[#070b18] px-3 py-1.5 text-xs text-white outline-none"

                >



                  {LANGUAGES.map(

                    (item) => (

                      <option

                        key={item}

                        value={item}

                      >

                        {item}

                      </option>

                    )

                  )}



                </select>



                <PanelButton

                  minimized={

                    panels.code

                  }

                  onClick={() =>

                    togglePanel(

                      "code"

                    )

                  }

                  title={

                    panels.code

                      ? "Expand code editor"

                      : "Minimize code editor"

                  }

                />



                <button

                  onClick={

                    handleCodeFullscreen

                  }

                  title="Fullscreen"

                  className="rounded-lg border border-white/10 bg-white/5 p-2 text-slate-400 transition hover:bg-white/10 hover:text-white"

                >

                  {fullscreen ===

                  "code" ? (

                    <Minimize2

                      size={16}

                    />

                  ) : (

                    <Maximize2

                      size={16}

                    />

                  )}

                </button>



              </div>



            </div>



            {!panels.code && (

              <>



                {/* CODE TOOLBAR */}



                <div className="flex items-center justify-between border-b border-white/10 px-4 py-2">



                  <div className="flex items-center gap-1">



                    <button

                      onClick={

                        handleCopy

                      }

                      title="Copy code"

                      className="rounded-lg p-2 text-slate-400 transition hover:bg-white/5 hover:text-white"

                    >

                      {copied ? (

                        <CheckCircle2

                          size={16}

                        />

                      ) : (

                        <Copy

                          size={16}

                        />

                      )}

                    </button>



                    <button

                      onClick={

                        handleReset

                      }

                      title="Reset code"

                      className="rounded-lg p-2 text-slate-400 transition hover:bg-white/5 hover:text-white"

                    >

                      <RotateCcw

                        size={16}

                      />

                    </button>



                    <button

                      onClick={

                        handleClear

                      }

                      title="Clear code"

                      className="rounded-lg p-2 text-slate-400 transition hover:bg-white/5 hover:text-red-400"

                    >

                      <Trash2

                        size={16}

                      />

                    </button>



                  </div>



                  <div className="flex items-center gap-2">



                    <span className="text-xs text-slate-500">

                      Font

                    </span>



                    <button

                      onClick={() =>

                        setFontSize(

                          (size) =>

                            Math.max(

                              11,

                              size - 1

                            )

                        )

                      }

                      className="rounded bg-white/5 px-2 py-1 text-xs"

                    >

                      −

                    </button>



                    <span className="w-6 text-center text-xs text-slate-400">

                      {fontSize}

                    </span>



                    <button

                      onClick={() =>

                        setFontSize(

                          (size) =>

                            Math.min(

                              22,

                              size + 1

                            )

                        )

                      }

                      className="rounded bg-white/5 px-2 py-1 text-xs"

                    >

                      +

                    </button>



                  </div>



                </div>



                {/* EDITOR */}



                <div className="relative flex min-h-[600px] flex-1 overflow-hidden bg-[#050816]">



                  <div className="select-none border-r border-white/5 bg-[#080d1c] px-3 py-4 text-right font-mono text-slate-600">



                    {lines.map(

                      (_, index) => (

                        <div

                          key={index}

                          className="leading-6"

                          style={{

                            fontSize,

                          }}

                        >

                          {index + 1}

                        </div>

                      )

                    )}



                  </div>



                  <textarea

                    value={code}

                    onChange={(e) => {

                      setCode(

                        e.target.value

                      );

                      setError("");

                    }}

                    spellCheck="false"

                    wrap="off"

                    className="min-h-full flex-1 resize-none overflow-auto bg-transparent p-4 font-mono leading-6 text-slate-200 outline-none"

                    style={{

                      fontSize,

                    }}

                    placeholder="Paste or write your code here..."

                  />



                </div>



                <div className="flex items-center justify-between border-t border-white/10 bg-[#0b1124] px-4 py-2 text-xs text-slate-500">



                  <span>

                    {lines.length} lines

                  </span>



                  <span>

                    {code.length} characters

                  </span>



                </div>



              </>

            )}



          </section>



          {/* =================================================

              VISUALIZATION

          ================================================= */}



          <section className="flex min-h-[650px] flex-col overflow-hidden rounded-2xl border border-white/10 bg-[#0b1124]">



            <div className="flex items-center justify-between border-b border-white/10 bg-[#10172d] px-5 py-4">



              <div className="flex items-center gap-2">



                <Layers3

                  size={18}

                  className="text-violet-400"

                />



                <div>

                  <h2 className="font-bold">

                    Watch Your Code Run

                  </h2>



                  <p className="text-xs text-slate-500">

                    Understand what happens inside the computer

                  </p>

                </div>



              </div>



              <div className="flex items-center gap-2">



                {steps.length > 0 && (

                  <div className="text-xs text-blue-400">

                    Step{" "}

                    {currentStep + 1} /{" "}

                    {steps.length}

                  </div>

                )}



                <PanelButton

                  minimized={

                    panels.visual

                  }

                  onClick={() =>

                    togglePanel(

                      "visual"

                    )

                  }

                  title={

                    panels.visual

                      ? "Expand visualization"

                      : "Minimize visualization"

                  }

                />



              </div>



            </div>



            {!panels.visual && (

              <>



                {steps.length > 0 && (

                  <div className="h-1.5 overflow-hidden bg-white/5">



                    <div

                      className="h-full rounded-full bg-gradient-to-r from-blue-500 to-violet-500 transition-all duration-300"

                      style={{

                        width: `${

                          ((currentStep + 1) /

                            steps.length) *

                          100

                        }%`,

                      }}

                    />



                  </div>

                )}



                <div className="border-b border-white/10 p-5">



                  <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-blue-400">

                    Current Line

                  </p>



                  {currentExecutionStep ? (

                    <div className="rounded-xl border border-blue-500/30 bg-blue-500/10 p-4">



                      <div className="mb-2 flex items-center justify-between">



                        <span className="rounded-md bg-blue-500/20 px-2 py-1 text-xs text-blue-300">

                          Line{" "}

                          {currentExecutionStep.line_number ??

                            "-"}

                        </span>



                        <span className="text-xs text-slate-500">

                          Execution Step{" "}

                          {currentExecutionStep.step ??

                            currentStep +

                              1}

                        </span>



                      </div>



                      <pre className="overflow-x-auto font-mono text-sm text-blue-100">

                        {

                          currentExecutionStep.code

                        }

                      </pre>



                    </div>

                  ) : (

                    <div className="rounded-xl border border-dashed border-white/10 p-6 text-center text-sm text-slate-500">

                      Click{" "}

                      <span className="text-blue-400">

                        Understand My Code

                      </span>{" "}

                      to start the visual lesson.

                    </div>

                  )}



                </div>



                <div className="flex-1 overflow-auto p-5">



                  <div className="rounded-2xl border border-white/10 bg-[#080d1c] p-5">



                    <div className="mb-4 flex items-center gap-2">



                      <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-violet-500/10">



                        <Sparkles

                          size={18}

                          className="text-violet-400"

                        />



                      </div>



                      <div>

                        <h3 className="font-bold">

                          What is happening?

                        </h3>



                        <p className="text-xs text-slate-500">

                          Beginner-friendly explanation

                        </p>

                      </div>



                    </div>



                    {currentExecutionStep ? (

                      <p className="text-sm leading-7 text-slate-300">

                        {getStepExplanation(

                          currentExecutionStep

                        )}

                      </p>

                    ) : (

                      <p className="text-sm leading-7 text-slate-500">

                        Your code execution will appear here step-by-step.

                      </p>

                    )}



                  </div>



                  {currentExecutionStep?.variables &&

                    Object.keys(

                      currentExecutionStep.variables

                    ).length > 0 && (

                      <div className="mt-4">



                        <div className="mb-3 flex items-center gap-2">



                          <Database

                            size={16}

                            className="text-emerald-400"

                          />



                          <h3 className="text-sm font-semibold">

                            What is happening to your data?

                          </h3>



                        </div>



                        <div className="grid grid-cols-2 gap-3">



                          {Object.entries(

                            currentExecutionStep.variables

                          ).map(

                            ([

                              name,

                              value,

                            ]) => (

                              <div

                                key={name}

                                className="rounded-xl border border-white/10 bg-[#10172d] p-3"

                              >



                                <p className="text-xs text-slate-500">

                                  {name}

                                </p>



                                <p className="mt-1 break-all font-mono text-sm text-emerald-300">

                                  {String(

                                    value

                                  )}

                                </p>



                              </div>

                            )

                          )}



                        </div>



                      </div>

                    )}



                </div>



                <div className="border-t border-white/10 bg-[#10172d] p-4">



                  <div className="flex items-center justify-center gap-2">



                    <button

                      onClick={

                        previousStep

                      }

                      disabled={

                        steps.length ===

                          0 ||

                        currentStep ===

                          0

                      }

                      className="flex items-center gap-1 rounded-lg bg-white/5 px-3 py-2 text-xs font-semibold transition hover:bg-white/10 disabled:opacity-30"

                    >

                      <ChevronLeft

                        size={15}

                      />

                      Previous

                    </button>



                    <button

                      onClick={() =>

                        setIsPlaying(

                          (value) =>

                            !value

                        )

                      }

                      disabled={

                        steps.length ===

                        0

                      }

                      className="flex items-center gap-1 rounded-lg bg-blue-600 px-4 py-2 text-xs font-semibold transition hover:bg-blue-500 disabled:opacity-30"

                    >

                      {isPlaying ? (

                        <>

                          <PauseCircle

                            size={15}

                          />

                          Pause

                        </>

                      ) : (

                        <>

                          <PlayCircle

                            size={15}

                          />

                          Auto Play

                        </>

                      )}

                    </button>



                    <button

                      onClick={

                        nextStep

                      }

                      disabled={

                        steps.length ===

                          0 ||

                        currentStep >=

                          steps.length -

                            1

                      }

                      className="flex items-center gap-1 rounded-lg bg-white/5 px-3 py-2 text-xs font-semibold transition hover:bg-white/10 disabled:opacity-30"

                    >

                      Next

                      <ChevronRight

                        size={15}

                      />

                    </button>



                  </div>



                </div>



              </>

            )}



          </section>



          {/* =================================================

              AI TEACHER

          ================================================= */}



          <section className="flex min-h-[650px] flex-col overflow-hidden rounded-2xl border border-white/10 bg-[#0b1124]">



            <div className="flex items-center justify-between border-b border-white/10 bg-[#10172d] px-5 py-4">



              <div className="flex items-center gap-3">



                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-blue-500/20 to-violet-500/20">



                  <Brain

                    size={20}

                    className="text-violet-400"

                  />



                </div>



                <div>

                  <h2 className="font-bold">

                    AI Teacher

                  </h2>



                  <p className="text-xs text-slate-500">

                    Your personal coding teacher

                  </p>

                </div>



              </div>



              <PanelButton

                minimized={

                  panels.teacher

                }

                onClick={() =>

                  togglePanel(

                    "teacher"

                  )

                }

                title={

                  panels.teacher

                    ? "Expand AI Teacher"

                    : "Minimize AI Teacher"

                }

              />



            </div>



            {!panels.teacher && (

              <div className="flex-1 overflow-auto p-5">



                {!explanation ? (

                  <div className="flex h-full min-h-[400px] flex-col items-center justify-center text-center">



                    <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-blue-500/10">



                      <Sparkles

                        size={28}

                        className="text-blue-400"

                      />



                    </div>



                    <h3 className="font-semibold">

                      Ready to teach you

                    </h3>



                    <p className="mt-2 max-w-xs text-sm leading-6 text-slate-500">

                      Paste your code and click

                      "Understand My Code".

                      ExplainMate will break it down

                      into simple steps.

                    </p>



                  </div>

                ) : (

                  <div className="space-y-5">



                    <div>



                      <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-blue-400">

                        Big Picture

                      </p>



                      <div className="rounded-xl border border-white/10 bg-[#080d1c] p-4">



                        <p className="whitespace-pre-wrap text-sm leading-7 text-slate-300">

                          {explanation}

                        </p>



                      </div>



                    </div>



                    {concepts.length >

                      0 && (

                      <div>



                        <div className="mb-3 flex items-center gap-2">



                          <Zap

                            size={16}

                            className="text-yellow-400"

                          />



                          <p className="text-sm font-semibold">

                            Concepts Detected

                          </p>



                        </div>



                        <div className="flex flex-wrap gap-2">



                          {concepts.map(

                            (

                              concept,

                              index

                            ) => {



                              const label =

                                typeof concept ===

                                "string"

                                  ? concept

                                  : concept?.name ||

                                    concept?.concept ||

                                    JSON.stringify(

                                      concept

                                    );



                              return (

                                <span

                                  key={

                                    index

                                  }

                                  className="rounded-full border border-blue-500/20 bg-blue-500/10 px-3 py-1.5 text-xs text-blue-300"

                                >

                                  {

                                    label

                                  }

                                </span>

                              );

                            }

                          )}



                        </div>



                      </div>

                    )}



                    <div className="rounded-xl border border-emerald-500/20 bg-emerald-500/5 p-4">



                      <div className="flex items-center gap-2">



                        <CheckCircle2

                          size={16}

                          className="text-emerald-400"

                        />



                        <p className="text-sm font-semibold text-emerald-300">

                          Learning Tip

                        </p>



                      </div>



                      <p className="mt-2 text-xs leading-6 text-slate-400">

                        Don't just read the explanation.

                        Use Previous, Next and Auto Play

                        to understand how the program changes step-by-step.

                      </p>



                    </div>



                  </div>

                )}



              </div>

            )}



          </section>



        </div>



                {/* =================================================
             LOGIC GRAPH
        ================================================= */}
        <section className="mt-4 overflow-hidden rounded-2xl border border-cyan-500/20 bg-[#0b1124]">
          <div className="border-b border-white/10 bg-[#10172d] px-5 py-4">
            <h2 className="font-bold">Program Logic Graph</h2>
            <p className="mt-1 text-xs text-slate-400">
              Explore execution steps and inferred control-flow links for your code.
            </p>
          </div>
          <div className="p-4">
            <LogicGraph graph={logicGraph} />
          </div>
        </section>

        {/* =================================================
            CONNECTED RECURSION TREE
        ================================================= */}
        {(recursionTree || recursionError || recursionLoading) && (
          <section className="mt-4 overflow-hidden rounded-2xl border border-violet-500/20 bg-[#0b1124]">
            <div className="border-b border-white/10 bg-[#10172d] px-5 py-4">
              <h2 className="font-bold">Connected Recursion Tree</h2>
              <p className="mt-1 text-xs text-slate-400">Function calls returned by your Python execution tracker.</p>
            </div>
            <div className="p-5">
              {recursionLoading && <p className="text-sm text-violet-300">Generating recursion tree…</p>}
              {recursionError && <p role="alert" className="rounded-lg border border-red-500/20 bg-red-500/10 p-3 text-sm text-red-300">{recursionError}</p>}
              {recursionTree && <>
                <div className="mb-4 flex flex-wrap gap-3 text-xs">
                  <span className="rounded-full bg-violet-500/10 px-3 py-2 text-violet-300">Calls: {recursionTree.callCount ?? (Array.isArray(recursionTree.nodes) ? recursionTree.nodes.length : "—")}</span>
                  <span className="rounded-full bg-emerald-500/10 px-3 py-2 text-emerald-300">Output: {String(recursionTree.output ?? "—").trim() || "No output"}</span>
                  {recursionTree.truncated && <span className="rounded-full bg-amber-500/10 px-3 py-2 text-amber-300">Tree truncated at call limit</span>}
                </div>
                {Array.isArray(recursionTree.nodes) && recursionTree.nodes.length > 0 ? (
                  <RecursionTreeDiagram nodes={recursionTree.nodes} />
                ) : (
                  <pre className="overflow-auto rounded-xl bg-[#050816] p-4 text-xs leading-6 text-slate-300">{JSON.stringify(recursionTree, null, 2)}</pre>
                )}
              </>}
            </div>
          </section>
        )}

        {/* =================================================

            OUTPUT

        ================================================= */}



        <section className="mt-4 overflow-hidden rounded-2xl border border-white/10 bg-[#0b1124]">



          <div className="flex items-center justify-between border-b border-white/10 bg-[#10172d] px-5 py-3">



            <div className="flex items-center gap-2">



              <Play

                size={16}

                className="text-emerald-400"

              />



              <h2 className="text-sm font-semibold">

                Program Output

              </h2>



            </div>



            <PanelButton

              minimized={

                panels.output

              }

              onClick={() =>

                togglePanel(

                  "output"

                )

              }

              title={

                panels.output

                  ? "Expand output"

                  : "Minimize output"

              }

            />



          </div>



          {!panels.output && (

            language === "HTML" || language === "CSS" ? (

              <div className="bg-[#03050d] p-4">

                <div className="overflow-hidden rounded-xl border border-white/10 bg-white shadow-2xl">

                  <div className="flex items-center gap-2 border-b border-slate-200 bg-slate-100 px-4 py-2">

                    <span className="h-3 w-3 rounded-full bg-red-400" />

                    <span className="h-3 w-3 rounded-full bg-yellow-400" />

                    <span className="h-3 w-3 rounded-full bg-green-400" />

                    <div className="ml-3 flex-1 rounded-md border border-slate-200 bg-white px-3 py-1 text-xs text-slate-500">

                      localhost:5173 / {language} Browser Preview

                    </div>

                  </div>



                  <iframe

                    title={`${language} Browser Output`}

                    srcDoc={

                      language === "HTML"

                        ? code

                        : createCssPreviewDocument(code)

                    }

                    sandbox="allow-scripts allow-forms"

                    className="h-[500px] w-full bg-white"

                  />

                </div>

              </div>

            ) : (

              <pre className="min-h-[100px] overflow-auto bg-[#03050d] p-5 font-mono text-sm leading-6 text-emerald-300">

                {output ||

                  "Run your program to see the output here."}

              </pre>

            )

          )}



        </section>



        {/* =================================================

            VIDEO LESSON

        ================================================= */}



        <section className="mt-4 overflow-hidden rounded-2xl border border-violet-500/20 bg-gradient-to-br from-[#0b1124] to-[#120b24]">



          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/10 px-5 py-4">



            <div className="flex items-center gap-3">



              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-violet-500/20 to-fuchsia-500/20">



                <Video

                  size={21}

                  className="text-violet-400"

                />



              </div>



              <div>



                <h2 className="font-bold">

                  AI Visual Lesson

                </h2>



                <p className="text-xs text-slate-500">

                  Turn your code into an animated explanation

                </p>



              </div>



            </div>



            <div className="flex items-center gap-2">



              <button

                onClick={

                  handleGenerateVideo

                }

                disabled={

                  videoLoading

                }

                className="flex items-center gap-2 rounded-xl bg-gradient-to-r from-violet-600 to-fuchsia-600 px-5 py-2.5 text-sm font-semibold transition hover:scale-[1.02] disabled:opacity-50"

              >



                <Video size={17} />



                {videoLoading

                  ? "Generating..."

                  : "Generate Visual Lesson"}



              </button>



              <PanelButton

                minimized={

                  panels.video

                }

                onClick={() =>

                  togglePanel(

                    "video"

                  )

                }

                title={

                  panels.video

                    ? "Expand video"

                    : "Minimize video"

                }

              />



            </div>



          </div>



          {!panels.video && (

            <div className="p-5">



              {videoUrl ? (

                <div>



                  <div className="overflow-hidden rounded-2xl border border-white/10 bg-black shadow-2xl">



                    <video

                      controls

                      playsInline

                      className="max-h-[650px] w-full"

                      src={videoUrl}

                    >

                      Your browser does not support video playback.

                    </video>



                  </div>



                  <div className="mt-3 flex items-center gap-2 text-sm text-emerald-400">



                    <CheckCircle2

                      size={16}

                    />



                    <span>

                      Visual lesson generated successfully.

                    </span>



                  </div>



                </div>

              ) : (

                <div className="flex min-h-[220px] flex-col items-center justify-center rounded-2xl border border-dashed border-violet-500/20 bg-black/20 text-center">



                  <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-violet-500/10">



                    <Video

                      size={25}

                      className="text-violet-400"

                    />



                  </div>



                  <h3 className="font-semibold">

                    Learn visually

                  </h3>



                  <p className="mt-2 max-w-md text-sm leading-6 text-slate-500">

                    Generate a visual lesson from your code,

                    execution steps and beginner-friendly explanations.

                  </p>



                </div>

              )}



            </div>

          )}



        </section>



        {/* =================================================

            SUMMARY

        ================================================= */}



        <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-3">



          <div className="rounded-2xl border border-white/10 bg-[#0b1124] p-5">



            <div className="flex items-center gap-3">



              <div className="rounded-xl bg-blue-500/10 p-2">



                <Code2

                  size={18}

                  className="text-blue-400"

                />



              </div>



              <div>



                <p className="text-xs text-slate-500">

                  Language

                </p>



                <p className="font-semibold">

                  {language}

                </p>



              </div>



            </div>



          </div>



          <div className="rounded-2xl border border-white/10 bg-[#0b1124] p-5">



            <div className="flex items-center gap-3">



              <div className="rounded-xl bg-violet-500/10 p-2">



                <Clock3

                  size={18}

                  className="text-violet-400"

                />



              </div>



              <div>



                <p className="text-xs text-slate-500">

                  Execution Steps

                </p>



                <p className="font-semibold">

                  {steps.length}

                </p>



              </div>



            </div>



          </div>



          <div className="rounded-2xl border border-white/10 bg-[#0b1124] p-5">



            <div className="flex items-center gap-3">



              <div className="rounded-xl bg-emerald-500/10 p-2">



                <Layers3

                  size={18}

                  className="text-emerald-400"

                />



              </div>



              <div>



                <p className="text-xs text-slate-500">

                  Concepts

                </p>



                <p className="font-semibold">

                  {concepts.length}

                </p>



              </div>



            </div>



          </div>



        </div>



        <div className="py-8 text-center">



          <p className="text-sm text-slate-600">

            Understand → Visualize → Practice → Master 🚀

          </p>



        </div>



      </main>



    </div>

  );

}



export default Editor;