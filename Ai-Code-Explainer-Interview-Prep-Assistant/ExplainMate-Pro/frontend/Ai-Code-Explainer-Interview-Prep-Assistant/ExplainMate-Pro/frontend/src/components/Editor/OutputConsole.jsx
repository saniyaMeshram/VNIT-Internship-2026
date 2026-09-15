function OutputConsole({ output }) {
  return (
    <div className="bg-black border-t border-slate-700 p-4 h-40 overflow-auto">

      <h2 className="text-green-400 font-bold mb-3">
        🖥 Output
      </h2>

      <pre className="text-green-400 whitespace-pre-wrap">
        {output || "Run your program to see the output here."}
      </pre>

    </div>
  );
}

export default OutputConsole;