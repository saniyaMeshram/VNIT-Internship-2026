function Hero() {
  return (
    <div className="bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 rounded-3xl p-10 shadow-2xl">
      <h1 className="text-5xl font-bold text-white">
        Welcome Back 👋
      </h1>

      <p className="text-blue-100 text-lg mt-4">
        Learn Programming with AI, Visualize Algorithms,
        Practice Coding Interviews, Generate Video Lessons,
        and Improve Your Coding Skills.
      </p>

      <button className="mt-8 px-6 py-3 bg-white text-blue-700 rounded-xl font-bold hover:scale-105 transition">
        🚀 Start Learning
      </button>
    </div>
  );
}

export default Hero;