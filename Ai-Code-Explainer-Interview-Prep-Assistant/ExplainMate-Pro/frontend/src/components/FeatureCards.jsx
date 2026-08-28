import {
  Brain,
  Bug,
  Zap,
  Mic,
  Video,
  Target,
} from "lucide-react";

const features = [
  {
    title: "Explain Code",
    icon: Brain,
    color: "from-blue-600 to-cyan-500",
  },
  {
    title: "Debug Code",
    icon: Bug,
    color: "from-red-600 to-orange-500",
  },
  {
    title: "Optimize Code",
    icon: Zap,
    color: "from-purple-600 to-pink-500",
  },
  {
    title: "Voice Tutor",
    icon: Mic,
    color: "from-green-600 to-emerald-500",
  },
  {
    title: "Video Lesson",
    icon: Video,
    color: "from-indigo-600 to-violet-500",
  },
  {
    title: "Interview Prep",
    icon: Target,
    color: "from-yellow-500 to-orange-500",
  },
];

function FeatureCards() {
  return (
    <div className="mt-10">
      <h2 className="text-3xl font-bold text-white mb-6">
        🤖 AI Features
      </h2>

      <div className="grid grid-cols-3 gap-6">
        {features.map((item, index) => {
          const Icon = item.icon;

          return (
            <div
              key={index}
              className={`bg-gradient-to-r ${item.color}
              rounded-2xl p-8 hover:scale-105
              transition duration-300 shadow-xl
              cursor-pointer`}
            >
              <Icon size={45} className="text-white mb-4" />

              <h3 className="text-2xl font-bold text-white">
                {item.title}
              </h3>

              <p className="text-white/80 mt-3">
                AI Powered Learning
              </p>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default FeatureCards;