import { useState } from "react";
import { Bot, Send } from "lucide-react";

function AIChat({ code }) {
  const [loading, setLoading] = useState(false);
  const [answer, setAnswer] = useState("");

  const explainCode = async () => {
    console.log("Button Clicked");
    setLoading(true);

    try {
      const response = await fetch("http://127.0.0.1:8000/explain", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          code: code,
        }),
      });

      const data = await response.json();

      setAnswer(data.explanation);
    } catch (err) {
          console.error("Fetch Error:", err);

          if (err instanceof Error) {
             setAnswer(err.message);
           } else {
             setAnswer("Unknown Error");
           }
         }

    setLoading(false);
  };

  return (
    <div className="bg-slate-900 h-full border-l border-slate-700 p-4 flex flex-col">

      <div className="flex items-center gap-2 mb-5">
        <Bot className="text-blue-400" />
        <h2 className="text-white text-xl font-bold">
          ExplainMate AI
        </h2>
      </div>

      <button
        onClick={explainCode}
        className="bg-blue-600 hover:bg-blue-700 text-white rounded-lg p-3 mb-4"
      >
        {loading ? "Explaining..." : "🚀 Explain Code"}
      </button>

      <div className="flex-1 bg-slate-800 rounded-xl p-4 overflow-auto text-slate-300 whitespace-pre-wrap">
        {answer || "Click 'Explain Code' to analyze your code."}
      </div>

    </div>
  );
}

export default AIChat;