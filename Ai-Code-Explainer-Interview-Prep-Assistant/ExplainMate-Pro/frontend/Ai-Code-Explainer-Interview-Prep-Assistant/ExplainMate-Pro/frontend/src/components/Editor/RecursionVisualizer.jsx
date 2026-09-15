import { useState } from "react";


function RecursionVisualizer() {
  const [disks, setDisks] = useState(3);
  const [moves, setMoves] = useState([]);
  const [currentMove, setCurrentMove] = useState(0);
  const [running, setRunning] = useState(false);

  const generateMoves = (
    n,
    source,
    auxiliary,
    destination,
    result = []
  ) => {
    if (n === 1) {
      result.push({
        disk: 1,
        from: source,
        to: destination,
      });

      return result;
    }

    generateMoves(
      n - 1,
      source,
      destination,
      auxiliary,
      result
    );

    result.push({
      disk: n,
      from: source,
      to: destination,
    });

    generateMoves(
      n - 1,
      auxiliary,
      source,
      destination,
      result
    );

    return result;
  };

  const startVisualization = () => {
    const generatedMoves = generateMoves(
      disks,
      "A",
      "B",
      "C"
    );

    setMoves(generatedMoves);
    setCurrentMove(0);
    setRunning(true);
  };

  const nextMove = () => {
    if (currentMove < moves.length) {
      setCurrentMove((prev) => prev + 1);
    }
  };

  const reset = () => {
    setMoves([]);
    setCurrentMove(0);
    setRunning(false);
  };

  const getRodState = () => {
    const state = {
      A: [],
      B: [],
      C: [],
    };

    // Initially all disks are on A
    for (let i = disks; i >= 1; i--) {
      state.A.push(i);
    }

    // Apply moves up to currentMove
    for (let i = 0; i < currentMove; i++) {
      const move = moves[i];

      const index = state[move.from].indexOf(move.disk);

      if (index !== -1) {
        state[move.from].splice(index, 1);
      }

      state[move.to].push(move.disk);
    }

    return state;
  };

  const rodState = getRodState();

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 mt-6">

      {/* HEADER */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-6">

        <div>
          <h2 className="text-2xl font-bold text-white">
            🧠 Recursion Visualizer
          </h2>

          <p className="text-slate-400 text-sm mt-1">
            Watch the Tower of Hanoi recursion step by step.
          </p>
        </div>

        <div className="flex items-center gap-3">

          <label className="text-slate-300">
            Disks
          </label>

          <select
            value={disks}
            onChange={(e) => {
              setDisks(Number(e.target.value));
              setMoves([]);
              setCurrentMove(0);
              setRunning(false);
            }}
            className="bg-slate-800 border border-slate-700 text-white rounded-lg px-3 py-2"
          >
            <option value={1}>1</option>
            <option value={2}>2</option>
            <option value={3}>3</option>
            <option value={4}>4</option>
          </select>

        </div>

      </div>

      {/* CONTROLS */}
      <div className="flex flex-wrap gap-3 mb-6">

        <button
          onClick={startVisualization}
          className="bg-pink-600 hover:bg-pink-700 px-5 py-2.5 rounded-lg font-semibold transition"
        >
          ▶ Start
        </button>

        <button
          onClick={nextMove}
          disabled={
            !running ||
            currentMove >= moves.length
          }
          className="bg-blue-600 hover:bg-blue-700 disabled:opacity-40 disabled:cursor-not-allowed px-5 py-2.5 rounded-lg font-semibold transition"
        >
          Next Move →
        </button>

        <button
          onClick={reset}
          className="bg-slate-700 hover:bg-slate-600 px-5 py-2.5 rounded-lg font-semibold transition"
        >
          ↻ Reset
        </button>

      </div>

      {/* VISUALIZATION */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5 bg-slate-950 rounded-2xl p-6 min-h-[330px]">

        {["A", "B", "C"].map((rod) => (

          <div
            key={rod}
            className="flex flex-col items-center"
          >

            <div className="relative w-full h-[240px]">

              {/* POLE */}
              <div className="absolute bottom-4 left-1/2 -translate-x-1/2 w-2 h-[190px] bg-slate-500 rounded-t-lg" />

              {/* BASE */}
              <div className="absolute bottom-4 left-1/2 -translate-x-1/2 w-44 h-3 bg-slate-500 rounded-full" />

              {/* DISKS */}
              {rodState[rod].map((disk, index) => (

                <div
                  key={`${rod}-${disk}`}
                  className="absolute h-8 rounded-lg bg-gradient-to-r from-pink-500 to-purple-500 border border-pink-300/30 flex items-center justify-center text-white font-bold shadow-lg transition-all duration-500"
                  style={{
                    width: `${45 + disk * 25}px`,
                    left: "50%",
                    transform: "translateX(-50%)",
                    bottom: `${18 + index * 32}px`,
                  }}
                >
                  Disk {disk}
                </div>

              ))}

            </div>

            <div className="text-white font-bold text-lg">
              Rod {rod}
            </div>

          </div>

        ))}

      </div>

      {/* CURRENT MOVE */}
      <div className="mt-6 bg-slate-800 border border-slate-700 rounded-xl p-5">

        <p className="text-slate-400 text-sm mb-2">
          Current Step
        </p>

        {currentMove === 0 && (
          <p className="text-white">
            Click <b>Start</b> to begin the recursion visualization.
          </p>
        )}

        {currentMove > 0 &&
          currentMove <= moves.length && (
            <p className="text-green-400 font-semibold">
              Step {currentMove}: Move disk{" "}
              {moves[currentMove - 1].disk} from{" "}
              {moves[currentMove - 1].from} to{" "}
              {moves[currentMove - 1].to}
            </p>
          )}

        {currentMove === moves.length &&
          moves.length > 0 && (
            <p className="text-green-400 font-semibold mt-2">
              🎉 Recursion completed!
            </p>
          )}

      </div>

      {/* PROGRESS */}
      {moves.length > 0 && (
        <div className="mt-5">

          <div className="flex justify-between text-sm mb-2">

            <span className="text-slate-400">
              Progress
            </span>

            <span className="text-white">
              {currentMove} / {moves.length}
            </span>

          </div>

          <div className="w-full bg-slate-700 rounded-full h-2 overflow-hidden">

            <div
              className="bg-gradient-to-r from-pink-500 to-purple-500 h-full transition-all duration-300"
              style={{
                width: `${
                  (currentMove / moves.length) * 100
                }%`,
              }}
            />

          </div>

        </div>
      )}

    </div>
  );
}

export default RecursionVisualizer;