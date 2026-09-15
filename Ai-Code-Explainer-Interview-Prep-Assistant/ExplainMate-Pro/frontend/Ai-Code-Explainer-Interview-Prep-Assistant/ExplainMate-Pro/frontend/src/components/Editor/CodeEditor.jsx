import Editor from "@monaco-editor/react";

function CodeEditor({ code, setCode }) {
  return (
    <div className="h-full">
      <Editor
        height="100%"
        language="python"
        theme="vs-dark"
        value={code}
        onChange={(value) => setCode(value || "")}
      />
    </div>
  );
}

export default CodeEditor;