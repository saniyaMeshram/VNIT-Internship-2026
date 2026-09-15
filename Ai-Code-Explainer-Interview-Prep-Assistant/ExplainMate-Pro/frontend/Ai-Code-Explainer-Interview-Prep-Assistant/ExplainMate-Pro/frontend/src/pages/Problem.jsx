import { useState } from "react";

function Problem() {
  const [currentStep, setCurrentStep] = useState(0);

  const steps = [
    {
      line: 1,
      code: "def binary_search(arr, target):",
      explanation:
        "We create a function called binary_search. It receives a sorted array and the value we want to find.",
      visual: "We are preparing our search algorithm.",
    },
    {
      line: 2,
      code: "left = 0",
      explanation:
        "We start from the first element. In Python, the first array position is index 0.",
      visual: "LEFT → index 0",
    },
    {
      line: 3,
      code: "right = len(arr) - 1",
      explanation:
        "We set right to the last position of the array.",
      visual: "RIGHT → index 4",
    },
    {
      line: 5,
      code: "while left <= right:",
      explanation:
        "We continue searching while there is still a valid section of the array to search.",
      visual: "Search area: indexes 0 → 4",
    },
    {
      line: 6,
      code: "mid = (left + right) // 2",
      explanation:
        "We calculate the middle position between left and right.",
      visual: "MID → index 2 → value 30",
    },
    {
      line: 8,
      code: "if arr[mid] == target:",
      explanation:
        "Now we compare the middle value with our target value.",
      visual: "30 == 40 → FALSE",
    },
    {
      line: 11,
      code: "elif arr[mid] < target:",
      explanation:
        "30 is smaller than 40, so the target must be somewhere on the right side.",
      visual: "30 < 40 → Search RIGHT",
    },
    {
      line: 12,
      code: "left = mid + 1",
      explanation:
        "We move left forward. The elements before index 3 can now be ignored.",
      visual: "New search area: indexes 3 → 4",
    },
    {
      line: 5,
      code: "while left <= right:",
      explanation:
        "There is still a valid search area, so we continue.",
      visual: "Search area: indexes 3 → 4",
    },
    {
      line: 6,
      code: "mid = (left + right) // 2",
      explanation:
        "We calculate the middle of the new search area.",
      visual: "MID → index 3 → value 40",
    },
    {
      line: 8,
      code: "if arr[mid] == target:",
      explanation:
        "The middle value is now 40. Our target is also 40.",
      visual: "40 == 40 → TRUE 🎯",
    },
    {
      line: 9,
      code: "return mid",
      explanation:
        "The target has been found. We return its index, which is 3.",
      visual: "TARGET FOUND → index 3 🎉",
    },
  ];

  const array = [10, 20, 30, 40, 50];

  const nextStep = () => {
    if (currentStep < steps.length - 1) {
      setCurrentStep(currentStep + 1);
    }
  };

  const previousStep = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1);
    }
  };

  const reset = () => {
    setCurrentStep(0);
  };

  const step = steps[currentStep];

  return (
    <div className="min-h-screen bg-slate-950 text-white p-6">

      {/* HEADER */}
      <div className="max-w-7xl mx-auto mb-6">

        <h1 className="text-3xl font-bold">
          Binary Search
        </h1>

        <p className="text-slate-400 mt-2">
          Learn how the algorithm works step by step.
        </p>

      </div>

      {/* PROGRESS */}
      <div className="max-w-7xl mx-auto mb-6">

        <div className="flex justify-between text-sm text-slate-400 mb-2">
          <span>
            Step {currentStep + 1} of {steps.length}
          </span>

          <span>
            {Math.round(
              ((currentStep + 1) / steps.length) * 100
            )}
            %
          </span>
        </div>

        <div className="w-full bg-slate-800 rounded-full h-2">

          <div
            className="bg-blue-500 h-2 rounded-full transition-all"
            style={{
              width: `${((currentStep + 1) / steps.length) * 100}%`,
            }}
          />

        </div>

      </div>

      {/* MAIN GRID */}
      <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-6">

        {/* CODE */}
        <div className="bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden">

          <div className="p-4 border-b border-slate-800">

            <h2 className="font-bold">
              💻 Code
            </h2>

          </div>

          <div className="p-5 font-mono text-sm">

            {steps.map((item, index) => (

              <div
                key={index}
                className={`flex gap-4 px-3 py-2 rounded-lg mb-1 ${
                  index === currentStep
                    ? "bg-blue-500/20 border border-blue-500/50"
                    : ""
                }`}
              >

                <span className="text-slate-500 w-6">
                  {item.line}
                </span>

                <span
                  className={
                    index === currentStep
                      ? "text-blue-300"
                      : "text-slate-300"
                  }
                >
                  {item.code}
                </span>

              </div>

            ))}

          </div>

        </div>

        {/* EXPLANATION */}
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6">

          <h2 className="text-xl font-bold mb-5">
            🧑‍🏫 What is happening?
          </h2>

          <div className="bg-blue-500/10 border border-blue-500/30 rounded-xl p-5">

            <div className="text-blue-400 text-sm mb-2">
              CURRENT LINE
            </div>

            <code className="text-white">
              {step.code}
            </code>

          </div>

          <div className="mt-5">

            <h3 className="font-semibold text-slate-300 mb-2">
              Simple Explanation
            </h3>

            <p className="text-slate-400 leading-7">
              {step.explanation}
            </p>

          </div>

          <div className="mt-5 bg-slate-800 rounded-xl p-5">

            <h3 className="font-semibold mb-3">
              👀 Visual Result
            </h3>

            <p className="text-blue-300">
              {step.visual}
            </p>

          </div>

        </div>

      </div>

      {/* ARRAY VISUALIZATION */}
      <div className="max-w-7xl mx-auto mt-6 bg-slate-900 border border-slate-800 rounded-2xl p-6">

        <h2 className="text-xl font-bold mb-6">
          📊 Array Visualization
        </h2>

        <div className="flex justify-center gap-3 flex-wrap">

          {array.map((value, index) => {

            const isTarget = value === 40;

            const isMiddle =
              (currentStep >= 4 && currentStep <= 6 && index === 2) ||
              (currentStep >= 9 && index === 3);

            const isActive =
              currentStep >= 7 && index >= 3;

            return (
              <div
                key={index}
                className="text-center"
              >

                <div
                  className={`w-20 h-20 flex items-center justify-center rounded-xl border-2 text-xl font-bold transition-all ${
                    isTarget && currentStep >= 10
                      ? "border-green-400 bg-green-500/20 text-green-300 scale-110"
                      : isMiddle
                      ? "border-yellow-400 bg-yellow-500/20 text-yellow-300 scale-110"
                      : isActive
                      ? "border-blue-400 bg-blue-500/20 text-blue-300"
                      : "border-slate-700 bg-slate-800 text-slate-300"
                  }`}
                >
                  {value}
                </div>

                <div className="text-xs text-slate-500 mt-2">
                  index {index}
                </div>

              </div>
            );
          })}

        </div>

      </div>

      {/* VARIABLES */}
      <div className="max-w-7xl mx-auto mt-6 grid md:grid-cols-4 gap-4">

        <div className="bg-slate-900 border border-slate-800 rounded-xl p-5">

          <p className="text-slate-500 text-sm">
            LEFT
          </p>

          <p className="text-2xl font-bold text-blue-400">
            {currentStep >= 7 ? "3" : "0"}
          </p>

        </div>

        <div className="bg-slate-900 border border-slate-800 rounded-xl p-5">

          <p className="text-slate-500 text-sm">
            RIGHT
          </p>

          <p className="text-2xl font-bold text-purple-400">
            4
          </p>

        </div>

        <div className="bg-slate-900 border border-slate-800 rounded-xl p-5">

          <p className="text-slate-500 text-sm">
            MID
          </p>

          <p className="text-2xl font-bold text-yellow-400">
            {currentStep >= 9 ? "3" : currentStep >= 4 ? "2" : "-"}
          </p>

        </div>

        <div className="bg-slate-900 border border-slate-800 rounded-xl p-5">

          <p className="text-slate-500 text-sm">
            TARGET
          </p>

          <p className="text-2xl font-bold text-green-400">
            40
          </p>

        </div>

      </div>

      {/* CONTROLS */}
      <div className="max-w-7xl mx-auto mt-6 flex justify-center gap-3">

        <button
          onClick={previousStep}
          disabled={currentStep === 0}
          className="px-5 py-3 rounded-xl bg-slate-800 hover:bg-slate-700 disabled:opacity-40"
        >
          ← Previous
        </button>

        <button
          onClick={reset}
          className="px-5 py-3 rounded-xl bg-slate-800 hover:bg-slate-700"
        >
          ↻ Reset
        </button>

        <button
          onClick={nextStep}
          disabled={currentStep === steps.length - 1}
          className="px-6 py-3 rounded-xl bg-blue-600 hover:bg-blue-500 disabled:opacity-40"
        >
          Next Step →
        </button>

      </div>

      {/* COMPLEXITY */}
      <div className="max-w-7xl mx-auto mt-6 bg-slate-900 border border-slate-800 rounded-2xl p-6">

        <h2 className="text-xl font-bold mb-4">
          📚 What you should remember
        </h2>

        <div className="grid md:grid-cols-3 gap-4">

          <div>
            <p className="text-slate-500 text-sm">
              Algorithm
            </p>

            <p className="font-semibold">
              Binary Search
            </p>
          </div>

          <div>
            <p className="text-slate-500 text-sm">
              Time Complexity
            </p>

            <p className="font-semibold text-green-400">
              O(log n)
            </p>
          </div>

          <div>
            <p className="text-slate-500 text-sm">
              Space Complexity
            </p>

            <p className="font-semibold text-green-400">
              O(1)
            </p>
          </div>

        </div>

      </div>

    </div>
  );
}

export default Problem;