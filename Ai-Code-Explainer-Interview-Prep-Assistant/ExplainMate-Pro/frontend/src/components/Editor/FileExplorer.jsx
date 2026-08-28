import {
  FileCode,
  FileJson,
  Folder,
  FileText,
} from "lucide-react";

const files = [
  {
    icon: Folder,
    name: "src",
  },
  {
    icon: FileCode,
    name: "main.py",
  },
  {
    icon: FileCode,
    name: "app.js",
  },
  {
    icon: FileJson,
    name: "package.json",
  },
  {
    icon: FileText,
    name: "README.md",
  },
];

function FileExplorer() {
  return (
    <div className="bg-slate-900 h-full border-r border-slate-700 p-4">

      <h2 className="text-white text-xl font-bold mb-6">
        Explorer
      </h2>

      <div className="space-y-3">

        {files.map((file, index) => {
          const Icon = file.icon;

          return (
            <div
              key={index}
              className="flex items-center gap-3
              p-2 rounded-lg
              hover:bg-slate-800
              cursor-pointer
              transition"
            >
              <Icon size={18} className="text-blue-400" />

              <span className="text-slate-300">
                {file.name}
              </span>
            </div>
          );
        })}

      </div>

    </div>
  );
}

export default FileExplorer;