import { useState } from "react";

function DSAVisualizer({ analysis }) {
  const [currentStep, setCurrentStep] = useState(0);

  // No analysis yet
  if (!analysis) {
    return (
      <div className="bg-slate-900 border border-slate-700 rounded-xl p-6 text-white">
        <h2 className="text-xl font-bold mb-2">
          🎯 Visual Learning
        </h2>

        <p className="text-slate-400">
          Click the Visualize button to understand your code
          step by step.
        </p>
      </div>
    );
  }

  // Get execution steps
  const steps =
    analysis.execution?.steps || [];

  if (steps.length === 0) {
    return (
      <div className="bg-slate-900 border border-slate-700 rounded-xl p-6 text-white">
        <h2 className="text-xl font-bold">
          No visualization steps found.
        </h2>

        <p className="text-slate-400 mt-2">
          Try another Python program.
        </p>
      </div>
    );
  }

  // Current step
  const step = steps[currentStep];

  // Variables
  const variables = step.variables || {};

  // Convert array
  let array = null;

  if (variables.arr) {
    try {
      array = JSON.parse(variables.arr);
    } catch {
      array = null;
    }
  }

  // Concepts
  const concepts =
    analysis.concepts || [];

  // Previous
  const handlePrevious = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1);
    }
  };

  // Next
  const handleNext = () => {
    if (currentStep < steps.length - 1) {
      setCurrentStep(currentStep + 1);
    }
  };

  return (
    <div className="bg-slate-950 border border-slate-700 rounded-2xl overflow-hidden text-white">

      {/* =====================================
          HEADER
      ===================================== */}

      <div className="p-6 border-b border-slate-800">

        <div className="flex justify-between items-center">

          <div>
            <h2 className="text-2xl font-bold">
              🎯 Visual Learning
            </h2>

            <p className="text-slate-400 mt-1">
              Understand your program step by step
            </p>
          </div>

          <div className="bg-blue-600 px-4 py-2 rounded-lg font-semibold">
            Step {currentStep + 1} / {steps.length}
          </div>

        </div>

      </div>


      {/* =====================================
          CONCEPTS
      ===================================== */}

      <div className="p-5 border-b border-slate-800">

        <h3 className="font-semibold mb-3">
          🧠 Concepts Detected
        </h3>

        <div className="flex flex-wrap gap-2">

          {concepts.map((concept, index) => (

            <span
              key={index}
              className="bg-purple-600/20 border border-purple-500/30 text-purple-300 px-3 py-1 rounded-full text-sm"
            >
              {String(concept).replaceAll(
                "_",
                " "
              )}
            </span>

          ))}

        </div>

      </div>


      {/* =====================================
          VISUALIZATION
      ===================================== */}

      <div className="p-8">

        <h3 className="text-lg font-semibold mb-6">
          📊 What is happening?
        </h3>


        {/* ARRAY VISUALIZATION */}

        {array ? (

          <div className="flex justify-center gap-4 flex-wrap">

            {array.map((value, index) => {

              const mid =
                variables.mid !== undefined
                  ? Number(variables.mid)
                  : null;

              const left =
                variables.left !== undefined
                  ? Number(variables.left)
                  : null;

              const right =
                variables.right !== undefined
                  ? Number(variables.right)
                  : null;

              const isMiddle =
                index === mid;

              const isInsideRange =
                left !== null &&
                right !== null &&
                index >= left &&
                index <= right;

              return (

                <div
                  key={index}
                  className="flex flex-col items-center"
                >

                  <div
                    className={`
                      w-20
                      h-20
                      rounded-xl
                      flex
                      items-center
                      justify-center
                      text-xl
                      font-bold
                      border-2
                      transition-all
                      duration-300

                      ${
                        isMiddle
                          ? "bg-yellow-500 text-black border-yellow-300 scale-110"
                          : isInsideRange
                          ? "bg-blue-600 border-blue-400"
                          : "bg-slate-800 border-slate-700 opacity-40"
                      }
                    `}
                  >

                    {value}

                  </div>

                  <span className="text-xs text-slate-500 mt-2">
                    index {index}
                  </span>

                  {isMiddle && (

                    <span className="text-yellow-400 text-xs font-bold mt-1">
                      MID
                    </span>

                  )}

                </div>

              );

            })}

          </div>

        ) : (

          <div className="bg-slate-900 rounded-xl p-8 text-center">

            <p className="text-slate-400">
              Current operation
            </p>

            <p className="text-green-400 font-mono mt-3">
              {step.code}
            </p>

          </div>

        )}

      </div>


      {/* =====================================
          CURRENT CODE
      ===================================== */}

      <div className="p-5 bg-slate-900 border-t border-slate-800">

        <h3 className="text-sm text-slate-400 mb-2">
          💻 Current Line
        </h3>

        <div className="bg-black rounded-lg p-4">

          <code className="text-green-400">
            {step.code}
          </code>

        </div>

      </div>


      {/* =====================================
          BEGINNER EXPLANATION
      ===================================== */}

      <div className="p-5 border-t border-slate-800">

        <h3 className="text-lg font-semibold mb-3">
          👨‍🏫 Beginner Explanation
        </h3>

        <div className="bg-blue-950/40 border border-blue-900 rounded-xl p-5">

          <p className="text-slate-200 leading-7">

            {step.explanation?.logic ||
              step.explanation?.summary ||
              "The program is executing this line."}

          </p>

        </div>

      </div>


      {/* =====================================
          VARIABLES
      ===================================== */}

      <div className="p-5 border-t border-slate-800">

        <h3 className="text-lg font-semibold mb-4">
          📦 Variables
        </h3>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">

          {Object.entries(variables).map(
            ([name, value]) => (

              <div
                key={name}
                className="bg-slate-900 border border-slate-800 rounded-xl p-4"
              >

                <p className="text-sm text-slate-400">
                  {name}
                </p>

                <p className="text-blue-300 font-mono mt-2 break-all">
                  {String(value)}
                </p>

              </div>

            )
          )}

        </div>

      </div>


      {/* =====================================
          NAVIGATION
      ===================================== */}

      <div className="p-5 border-t border-slate-800 flex justify-between">

        <button
          onClick={handlePrevious}
          disabled={currentStep === 0}
          className="px-5 py-2 bg-slate-800 hover:bg-slate-700 rounded-lg disabled:opacity-40"
        >
          ← Previous
        </button>


        <button
          onClick={handleNext}
          disabled={
            currentStep === steps.length - 1
          }
          className="px-5 py-2 bg-blue-600 hover:bg-blue-700 rounded-lg disabled:opacity-40"
        >
          Next →
        </button>

      </div>

    </div>
  );
}

export default DSAVisualizer;