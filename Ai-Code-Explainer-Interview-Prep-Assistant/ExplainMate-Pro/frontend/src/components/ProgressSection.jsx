import { Flame, BookOpen, Trophy, Clock } from "lucide-react";

function ProgressSection() {
  return (
    <div className="grid grid-cols-2 gap-6 mt-10">

      {/* Learning Progress */}
      <div className="bg-slate-900 rounded-2xl p-6 shadow-xl">

        <h2 className="text-2xl font-bold text-white mb-6">
          📈 Learning Progress
        </h2>

        <div className="space-y-5">

          <div>
            <div className="flex justify-between text-white mb-2">
              <span>Python</span>
              <span>80%</span>
            </div>

            <div className="bg-slate-700 rounded-full h-3">
              <div className="bg-blue-500 h-3 rounded-full w-4/5"></div>
            </div>
          </div>

          <div>
            <div className="flex justify-between text-white mb-2">
              <span>Java</span>
              <span>65%</span>
            </div>

            <div className="bg-slate-700 rounded-full h-3">
              <div className="bg-orange-500 h-3 rounded-full w-2/3"></div>
            </div>
          </div>

          <div>
            <div className="flex justify-between text-white mb-2">
              <span>C++</span>
              <span>45%</span>
            </div>

            <div className="bg-slate-700 rounded-full h-3">
              <div className="bg-purple-500 h-3 rounded-full w-1/2"></div>
            </div>
          </div>

        </div>

      </div>

      {/* Activity */}
      <div className="bg-slate-900 rounded-2xl p-6 shadow-xl">

        <h2 className="text-2xl font-bold text-white mb-6">
          🔥 Today's Activity
        </h2>

        <div className="space-y-5">

          <div className="flex items-center gap-4">
            <Flame className="text-orange-500" />
            <div>
              <h3 className="text-white font-bold">
                15 Day Streak
              </h3>
              <p className="text-slate-400">
                Keep learning daily
              </p>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <BookOpen className="text-blue-400" />
            <div>
              <h3 className="text-white font-bold">
                152 Problems Solved
              </h3>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <Trophy className="text-yellow-400" />
            <div>
              <h3 className="text-white font-bold">
                Interview Score 92%
              </h3>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <Clock className="text-green-400" />
            <div>
              <h3 className="text-white font-bold">
                12 Hours This Week
              </h3>
            </div>
          </div>

        </div>

      </div>

    </div>
  );
}

export default ProgressSection;