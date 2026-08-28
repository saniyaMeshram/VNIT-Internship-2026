import { useState } from "react";
import { Play, Pause, RotateCcw, ChevronLeft, ChevronRight } from "lucide-react";

function RecursionVisualizer() {
  const [step, setStep] = useState(0);
  const [playing, setPlaying] = useState(false);

  const steps = [
    {
      disk: 1,
      from: "A",
      to: "C",
      description: "Move disk 1 from A to C",
    },
    {
      disk: 2,
      from: "A",
      to: "B",
      description: "Move disk 2 from A to B",
    },
    {
      disk: 1,
      from: "C",
      to: "B",
      description: "Move disk 1 from C to B",
    },
    {
      disk: 3,
      from: "A",
      to: "C",
      description: "Move disk 3 from A to C",
    },
    {
      disk: 1,
      from: "B",
      to: "A",
      description: "Move disk 1 from B to A",
    },
    {
      disk: 2,
      from: "B",
      to: "C",
      description: "Move disk 2 from B to C",
    },
    {
      disk: 1,
      from: "A",
      to: "C",
      description: "Move disk 1 from A to C",
    },
  ];

  const nextStep = () => {
    setStep((current) =>
      Math.min(current + 1, steps.length - 1)
    );
  };

  const previousStep = () => {
    setStep((current) =>
      Math.max(current - 1, 0)
    );
  };

  const reset = () => {
    setStep(0);
    setPlaying(false);
  };

  return (
    <div className="min-h-screen bg-slate-950 text-white p-6">

      {/* Header */}

      <div className="mb-8">

        <h1 className="text-3xl font-bold">
          🎬 Recursion Visualizer
        </h1>

        <p className="text-slate-400 mt-2">
          Step-by-step visualization of Tower of Hanoi
        </p>

      </div>

      {/* Main Card */}

      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6">

        {/* Step Information */}

        <div className="text-center mb-8">

          <p className="text-slate-400">
            Step
          </p>

          <h2 className="text-3xl font-bold text-blue-400">
            {step + 1} / {steps.length}
          </h2>

          <p className="text-xl mt-3">
            {steps[step].description}
          </p>

        </div>

        {/* Towers */}

        <div className="grid grid-cols-3 gap-6">

          {/* Tower A */}

          <div className="bg-slate-800 rounded-xl p-6">

            <h3 className="text-center text-xl font-bold mb-4">
              Tower A
            </h3>

            <div className="h-56 flex justify-center items-end">

              <div className="relative h-44 w-2 bg-slate-500">

                <div className="absolute bottom-0 left-1/2 -translate-x-1/2">

                  <div className="w-32 h-4 bg-blue-500 rounded mb-1" />

                  <div className="w-24 h-4 bg-blue-500 rounded mb-1" />

                  <div className="w-16 h-4 bg-blue-500 rounded" />

                </div>

              </div>

            </div>

          </div>

          {/* Tower B */}

          <div className="bg-slate-800 rounded-xl p-6">

            <h3 className="text-center text-xl font-bold mb-4">
              Tower B
            </h3>

            <div className="h-56 flex justify-center items-end">

              <div className="relative h-44 w-2 bg-slate-500">

                <div className="absolute bottom-0 left-1/2 -translate-x-1/2">

                  {steps[step].to === "B" && (
                    <>
                      <div className="w-16 h-4 bg-green-500 rounded" />
                    </>
                  )}

                </div>

              </div>

            </div>

          </div>

          {/* Tower C */}

          <div className="bg-slate-800 rounded-xl p-6">

            <h3 className="text-center text-xl font-bold mb-4">
              Tower C
            </h3>

            <div className="h-56 flex justify-center items-end">

              <div className="relative h-44 w-2 bg-slate-500">

                <div className="absolute bottom-0 left-1/2 -translate-x-1/2">

                  {steps[step].to === "C" && (
                    <>
                      <div className="w-16 h-4 bg-green-500 rounded" />
                    </>
                  )}

                </div>

              </div>

            </div>

          </div>

        </div>

        {/* Current Move */}

        <div className="mt-8 bg-slate-800 rounded-xl p-5 text-center">

          <p className="text-slate-400">
            Current Move
          </p>

          <p className="text-2xl font-bold mt-2">

            Disk {steps[step].disk}

            <span className="text-blue-400 mx-3">
              {steps[step].from} → {steps[step].to}
            </span>

          </p>

        </div>

        {/* Controls */}

        <div className="flex justify-center items-center gap-3 mt-8">

          <button
            onClick={previousStep}
            disabled={step === 0}
            className="flex items-center gap-2 px-4 py-3 rounded-xl bg-slate-800 hover:bg-slate-700 disabled:opacity-40"
          >

            <ChevronLeft size={20} />

            Previous

          </button>

          <button
            onClick={() => setPlaying(!playing)}
            className="flex items-center gap-2 px-5 py-3 rounded-xl bg-blue-600 hover:bg-blue-700"
          >

            {playing ? (
              <>
                <Pause size={20} />
                Pause
              </>
            ) : (
              <>
                <Play size={20} />
                Play
              </>
            )}

          </button>

          <button
            onClick={nextStep}
            disabled={step === steps.length - 1}
            className="flex items-center gap-2 px-4 py-3 rounded-xl bg-slate-800 hover:bg-slate-700 disabled:opacity-40"
          >

            Next

            <ChevronRight size={20} />

          </button>

          <button
            onClick={reset}
            className="p-3 rounded-xl bg-slate-800 hover:bg-slate-700"
          >

            <RotateCcw size={20} />

          </button>

        </div>

      </div>

    </div>
  );
}

export default RecursionVisualizer;