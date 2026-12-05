import { Code2 } from "lucide-react";

const languages = [
  { name: "Python", icon: "🐍", color: "bg-blue-600" },
  { name: "Java", icon: "☕", color: "bg-orange-600" },
  { name: "C++", icon: "⚙️", color: "bg-purple-600" },
  { name: "JavaScript", icon: "🟨", color: "bg-yellow-500 text-black" },
  { name: "HTML", icon: "🐹", color: "bg-cyan-600" },
  { name: "CSS", icon: "🦀", color: "bg-red-600" },
  { name: "TypeScrips", icon: "🐘", color: "bg-indigo-600" },
  { name: "SQL", icon: "🗄️", color: "bg-green-600" },
];

function LanguageCards() {
  return (
    <div className="mt-12">
      <h2 className="text-3xl font-bold text-white mb-6">
        Choose Your Programming Language
      </h2>

      <div className="grid grid-cols-4 gap-6">
        {languages.map((lang) => (
          <div
            key={lang.name}
            className={`${lang.color} rounded-2xl p-6 shadow-xl cursor-pointer hover:scale-105 hover:shadow-2xl transition duration-300`}
          >
            <div className="text-5xl">{lang.icon}</div>

            <h3 className="text-2xl font-bold mt-4">
              {lang.name}
            </h3>

            <div className="flex items-center gap-2 mt-4">
              <Code2 size={18} />
              <span>Start Learning</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default LanguageCards;