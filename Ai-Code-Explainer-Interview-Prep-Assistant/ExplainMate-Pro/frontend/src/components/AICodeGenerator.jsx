import { useState } from "react";

function AICodeGenerator() {
  const [prompt, setPrompt] = useState("");
  const [language, setLanguage] = useState("Python");
  const [generatedCode, setGeneratedCode] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const generateCode = async () => {
    if (!prompt.trim()) {
      setError("Please describe what you want to build.");
      return;
    }

    setLoading(true);
    setError("");
    setGeneratedCode("");

    try {
      const response = await fetch(
        "http://127.0.0.1:8000/generate-code",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            prompt: prompt,
            language: language,
          }),
        }
      );

      const data = await response.json();

      if (!data.success) {
        throw new Error(data.error || "Code generation failed.");
      }

      setGeneratedCode(data.code);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const copyCode = async () => {
    if (!generatedCode) return;

    await navigator.clipboard.writeText(generatedCode);
    alert("Code copied!");
  };

  const downloadCode = () => {
    if (!generatedCode) return;

    const extensions = {
      Python: "py",
      Java: "java",
      C: "c",
      "C++": "cpp",
      JavaScript: "js",
      TypeScript: "ts",
      HTML: "html",
      CSS: "css",
      SQL: "sql",
    };

    const extension = extensions[language] || "txt";

    const blob = new Blob([generatedCode], {
      type: "text/plain",
    });

    const url = URL.createObjectURL(blob);

    const link = document.createElement("a");
    link.href = url;
    link.download = `generated_code.${extension}`;
    link.click();

    URL.revokeObjectURL(url);
  };

  return (
    <div className="p-6 max-w-6xl mx-auto">

      <h1 className="text-3xl font-bold mb-2">
        🤖 AI Code Generator
      </h1>

      <p className="text-gray-500 mb-6">
        Describe your programming problem and generate complete runnable code.
      </p>

      <label className="block font-semibold mb-2">
        Describe your program
      </label>

      <textarea
        value={prompt}
        onChange={(e) => setPrompt(e.target.value)}
        placeholder="Example: Create a program to find the second largest element in an array."
        className="w-full min-h-[160px] p-4 border rounded-lg mb-5"
      />

      <label className="block font-semibold mb-2">
        Select Language
      </label>

      <select
  value={language}
  onChange={(e) => setLanguage(e.target.value)}
  className="w-full p-3 border border-gray-600 rounded-lg mb-5 bg-[#070b18] text-white"
  style={{
    color: "white",
    backgroundColor: "#070b18",
    colorScheme: "dark",
  }}
>
  <option value="Python" style={{ backgroundColor: "#070b18", color: "white" }}>
    Python
  </option>

  <option value="Java" style={{ backgroundColor: "#070b18", color: "white" }}>
    Java
  </option>

  <option value="C" style={{ backgroundColor: "#070b18", color: "white" }}>
    C
  </option>

  <option value="C++" style={{ backgroundColor: "#070b18", color: "white" }}>
    C++
  </option>

  <option value="JavaScript" style={{ backgroundColor: "#070b18", color: "white" }}>
    JavaScript
  </option>

  <option value="TypeScript" style={{ backgroundColor: "#070b18", color: "white" }}>
    TypeScript
  </option>

  <option value="HTML" style={{ backgroundColor: "#070b18", color: "white" }}>
    HTML
  </option>

  <option value="CSS" style={{ backgroundColor: "#070b18", color: "white" }}>
    CSS
  </option>

  <option value="SQL" style={{ backgroundColor: "#070b18", color: "white" }}>
    SQL
  </option>
</select>

      <button
        onClick={generateCode}
        disabled={loading}
        className="px-6 py-3 rounded-lg bg-blue-600 text-white font-semibold"
      >
        {loading ? "⏳ Generating..." : "✨ Generate Code"}
      </button>

      {error && (
        <div className="mt-5 p-4 bg-red-100 text-red-700 rounded-lg">
          {error}
        </div>
      )}

      {generatedCode && (
        <div className="mt-8">

          <div className="flex justify-between items-center mb-3">
            <h2 className="text-xl font-bold">
              Generated Code
            </h2>

            <div className="flex gap-3">
              <button
                onClick={copyCode}
                className="px-4 py-2 border rounded-lg"
              >
                📋 Copy
              </button>

              <button
                onClick={downloadCode}
                className="px-4 py-2 border rounded-lg"
              >
                ⬇️ Download
              </button>
            </div>
          </div>

          <pre className="bg-gray-900 text-white p-5 rounded-lg overflow-auto">
            <code>{generatedCode}</code>
          </pre>

        </div>
      )}

    </div>
  );
}

export default AICodeGenerator;