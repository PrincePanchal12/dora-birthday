import { Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import Memories from "./pages/Memories";
import LoveLetter from "./pages/LoveLetter";
import Forever from "./pages/Forever";
import Countdown from "./pages/Countdown";

const unlockTime = new Date("2026-01-15T00:00:00");

export default function App() {
  const now = new Date();

  if (now < unlockTime) {
    return <Countdown />;
  }

  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/memories" element={<Memories />} />
      <Route path="/letter" element={<LoveLetter />} />
      <Route path="/forever" element={<Forever />} />
    </Routes>
  );
}
