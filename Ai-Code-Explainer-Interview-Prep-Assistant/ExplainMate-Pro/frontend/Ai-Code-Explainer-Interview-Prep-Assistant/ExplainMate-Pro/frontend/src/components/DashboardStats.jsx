import { Code2, Brain, Trophy, Video } from "lucide-react";

const stats = [
  {
    title: "Problems Solved",
    value: "152",
    icon: Code2,
    color: "bg-blue-600",
  },
  {
    title: "AI Explanations",
    value: "98",
    icon: Brain,
    color: "bg-purple-600",
  },
  {
    title: "Interview Score",
    value: "92%",
    icon: Trophy,
    color: "bg-green-600",
  },
  {
    title: "Videos Generated",
    value: "25",
    icon: Video,
    color: "bg-orange-600",
  },
];

function DashboardStats() {
  return (
    <div className="grid grid-cols-4 gap-6 mt-8">
      {stats.map((item, index) => {
        const Icon = item.icon;

        return (
          <div
            key={index}
            className={`${item.color} rounded-2xl p-6 shadow-xl hover:scale-105 transition`}
          >
            <Icon size={35} className="text-white" />

            <h2 className="text-white text-3xl font-bold mt-4">
              {item.value}
            </h2>

            <p className="text-white mt-2">
              {item.title}
            </p>
          </div>
        );
      })}
    </div>
  );
}

export default DashboardStats;