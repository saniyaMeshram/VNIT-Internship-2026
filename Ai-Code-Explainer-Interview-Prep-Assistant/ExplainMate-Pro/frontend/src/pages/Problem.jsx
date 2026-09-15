import { useState } from "react";

function Problem() {
  const [code, setCode] = useState(
`x = 10
y = 20
z = x + y
print(z)`
  );

  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);

  const analyzeCode = async () => {
    try {
      setLoading(true);
      setResult(null);

      const response = await fetch(
        "http://127.0.0.1:8000/analyze",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            code: code,
            language: "python",
          }),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.detail || "Analysis failed");
      }

      setResult(data);

    } catch (error) {
      setResult({
        success: false,
        error: error.message,
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 text-white p-6">

      <div className="max-w-7xl mx-auto">

        <h1 className="text-4xl font-bold mb-2">
          ExplainMate Pro
        </h1>

        <p className="text-slate-400 mb-8">
          Understand code step-by-step in simple language.
        </p>

        {/* CODE INPUT */}

        <div className="bg-slate-900 rounded-xl border border-slate-700 p-5">

          <h2 className="text-xl font-semibold mb-3">
            💻 Enter Your Python Code
          </h2>

          <textarea
            value={code}
            onChange={(e) => setCode(e.target.value)}
            className="w-full h-72 bg-slate-950 border border-slate-700 rounded-lg p-4 font-mono text-green-400 outline-none focus:border-blue-500"
            spellCheck="false"
          />

          <button
            onClick={analyzeCode}
            disabled={loading}
            className="mt-4 bg-blue-600 hover:bg-blue-700 disabled:bg-slate-600 px-6 py-3 rounded-lg font-semibold"
          >
            {loading ? "🔄 Analyzing..." : "🧠 Analyze Code"}
          </button>

        </div>

        {/* RESULT */}

        {result && result.success && (

          <div className="mt-6 space-y-6">

            {/* CONCEPTS */}

            <div className="bg-slate-900 border border-slate-700 rounded-xl p-5">

              <h2 className="text-xl font-semibold mb-3">
                🧠 Detected Concepts
              </h2>

              <div className="flex flex-wrap gap-2">

                {result.concepts?.map((concept, index) => (
                  <span
                    key={index}
                    className="bg-blue-600/20 text-blue-300 border border-blue-500/30 px-3 py-1 rounded-full"
                  >
                    {concept}
                  </span>
                ))}

              </div>

            </div>

            {/* EXECUTION */}

            <div className="bg-slate-900 border border-slate-700 rounded-xl p-5">

              <h2 className="text-xl font-semibold mb-4">
                ▶️ Program Execution
              </h2>

              <div className="space-y-4">

                {result.execution?.steps?.map((step) => (

                  <div
                    key={step.step}
                    className="border border-slate-700 rounded-lg p-4"
                  >

                    <div className="text-blue-400 font-semibold mb-2">
                      Step {step.step} — Line {step.line_number}
                    </div>

                    <pre className="bg-slate-950 p-3 rounded text-green-400 font-mono">
                      {step.code}
                    </pre>

                    <div className="mt-3">

                      <p className="text-slate-400 text-sm mb-2">
                        Variables at this point:
                      </p>

                      <pre className="bg-black p-3 rounded text-yellow-300">
                        {JSON.stringify(
                          step.variables,
                          null,
                          2
                        )}
                      </pre>

                    </div>

                  </div>

                ))}

              </div>

            </div>

            {/* EXPLANATION */}

            <div className="bg-slate-900 border border-slate-700 rounded-xl p-5">

              <h2 className="text-xl font-semibold mb-4">
                👩‍🏫 Beginner Explanation
              </h2>

              <div className="space-y-5">

                {result.explanation?.steps?.map((step) => (

                  <div
                    key={step.step}
                    className="border-l-4 border-blue-500 pl-4"
                  >

                    <div className="text-blue-400 font-semibold">
                      Line {step.line_number}
                    </div>

                    <pre className="text-green-400 font-mono my-2">
                      {step.code}
                    </pre>

                    <h3 className="text-lg font-semibold">
                      {step.explanation?.summary}
                    </h3>

                    <p className="text-slate-300 mt-2">
                      {step.explanation?.logic}
                    </p>

                    {step.explanation?.details?.length > 0 && (

                      <ul className="list-disc list-inside text-slate-400 mt-2">

                        {step.explanation.details.map(
                          (detail, index) => (
                            <li key={index}>
                              {detail}
                            </li>
                          )
                        )}

                      </ul>

                    )}

                  </div>

                ))}

              </div>

            </div>

            {/* OUTPUT */}

            <div className="bg-black border border-slate-700 rounded-xl p-5">

              <h2 className="text-green-400 font-semibold mb-3">
                🖥️ Output
              </h2>

              <pre className="text-green-400">
                {result.execution?.output}
              </pre>

            </div>

          </div>

        )}

        {/* ERROR */}

        {result && !result.success && (

          <div className="mt-6 bg-red-950/50 border border-red-500 rounded-xl p-5">

            <h2 className="text-red-400 font-semibold">
              ❌ Error
            </h2>

            <p className="text-red-300 mt-2">
              {result.error}
            </p>

          </div>

        )}

      </div>

    </div>
  );
}

export default Problem;