import { Routes, Route } from "react-router-dom";
import MainLayout from "./layouts/MainLayout";

import Home from "./pages/Home";
import Editor from "./pages/Editor";
import DSA from "./pages/DSA";
import History from "./pages/History";
import Interview from "./pages/Interview";
import Quiz from "./pages/Quiz";
import Settings from "./pages/Settings";
import Problem from "./pages/Problem";
import AICodeGeneratorPage from "./pages/AICodeGeneratorPage";

function App() {
  return (
    <MainLayout>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/editor" element={<Editor />} />
        <Route path="/dsa" element={<DSA />} />
        <Route path="/history" element={<History />} />
        <Route path="/interview" element={<Interview />} />
        <Route path="/quiz" element={<Quiz />} />
        <Route path="/settings" element={<Settings />} />
        <Route path="/problem" element={<Problem />}/>
        <Route path="/ai-code-generator" element={<AICodeGeneratorPage />} />
      </Routes>
    </MainLayout>
  );
}

export default App;