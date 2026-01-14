import { useEffect, useState } from "react";

export default function Countdown() {
  const targetDate = new Date("2026-01-15T00:00:00");
  const [timeLeft, setTimeLeft] = useState("");

  useEffect(() => {
    const timer = setInterval(() => {
      const now = new Date();
      const diff = targetDate - now;

      if (diff <= 0) {
        window.location.reload();
      } else {
        const hrs = Math.floor(diff / (1000 * 60 * 60));
        const mins = Math.floor((diff / (1000 * 60)) % 60);
        const secs = Math.floor((diff / 1000) % 60);

        setTimeLeft(`${hrs}h ${mins}m ${secs}s`);
      }
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  return (
    <div className="page">
      <h1>🎁 Surprise Locked 🎁</h1>
      <p>Your birthday surprise unlocks in</p>
      <h2>{timeLeft}</h2>
      <p>⏰ 15 January, 12:00 AM</p>
      <h1>💖 From Prince Panchal</h1>
    </div>
  );
}
