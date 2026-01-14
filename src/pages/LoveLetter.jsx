import { useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";

export default function LoveLetter() {
  const navigate = useNavigate();

  /* 💌 YOUR LETTER (UNCHANGED) */
  const fullText = `
My dear Gotu Dora 🐱💙,

From the moment you entered my life, everything became brighter ✨.
We laughed, fought, cried, and still chose each other every single time 💕.

You are my GOTU, my peace, my comfort, and my forever dream ♾️.
Even our fights remind me how deeply I love you.
I always want to be the reason behind your smiles and happiness 😊.
Beta I want you to be happy in your life and forget that past
and look at the beautiful future ahead with me or without me.

Thank you for being my rock, my confidant, and my best friend.
No matter what happens, my heart will always run back to you.
I promise to love you today, tomorrow, and forever ❤️.

— Prince Panchal
  `;

  /* ✍️ Typing Effect */
  const [displayText, setDisplayText] = useState("");
  const [index, setIndex] = useState(0);
  const [typingDone, setTypingDone] = useState(false);

  useEffect(() => {
    if (index < fullText.length) {
      const t = setTimeout(() => {
        setDisplayText((prev) => prev + fullText[index]);
        setIndex(index + 1);
      }, 35);
      return () => clearTimeout(t);
    } else {
      setTypingDone(true);
    }
  }, [index, fullText]);

  /* ⭐🌸💕 Falling Stars, Flowers & Hearts */
  const [effects, setEffects] = useState([]);

  useEffect(() => {
    const items = Array.from({ length: 35 }, (_, i) => ({
      id: i,
      left: Math.random() * 100,
      duration: 6 + Math.random() * 6,
      delay: Math.random() * 5,
      size: 18 + Math.random() * 14,
      icon: ["⭐", "🌸", "💕"][Math.floor(Math.random() * 3)],
    }));
    setEffects(items);
  }, []);

  /* 💫 Sparkles after typing ends */
  const [sparkles, setSparkles] = useState([]);

  useEffect(() => {
    if (typingDone) {
      const sparkleItems = Array.from({ length: 22 }, (_, i) => ({
        id: i,
        left: 20 + Math.random() * 60,
        top: 30 + Math.random() * 40,
        delay: Math.random() * 1.5,
        icon: ["✨", "💫", "⭐"][Math.floor(Math.random() * 3)],
      }));
      setSparkles(sparkleItems);

      setTimeout(() => setSparkles([]), 2500);
    }
  }, [typingDone]);

  return (
    <>
      {/* ⭐🌸💕 Falling Effects */}
      <div className="effects">
        {effects.map((item) => (
          <span
            key={item.id}
            className="effect-item"
            style={{
              left: `${item.left}%`,
              fontSize: `${item.size}px`,
              animationDuration: `${item.duration}s`,
              animationDelay: `${item.delay}s`,
            }}
          >
            {item.icon}
          </span>
        ))}
      </div>

      {/* 💫 Sparkles on typing finish */}
      {typingDone && (
        <div className="sparkles">
          {sparkles.map((s) => (
            <span
              key={s.id}
              className="sparkle"
              style={{
                left: `${s.left}%`,
                top: `${s.top}%`,
                animationDelay: `${s.delay}s`,
              }}
            >
              {s.icon}
            </span>
          ))}
        </div>
      )}

      <div className="page letter">
        <h2>💌 My Love Letter</h2>

        <p style={{ whiteSpace: "pre-line", fontSize: "18px" }}>
          {displayText}
        </p>

        <button onClick={() => navigate("/")}>🏠 Home</button>
      </div>
    </>
  );
}
