import { useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";

export default function Forever() {
  const navigate = useNavigate();
  const [hearts, setHearts] = useState([]);

  useEffect(() => {
    const heartItems = Array.from({ length: 25 }, (_, i) => ({
      id: i,
      left: Math.random() * 100,
      delay: Math.random() * 4,
      size: 20 + Math.random() * 18,
    }));
    setHearts(heartItems);
  }, []);

  return (
    <>
      {/* 💖 Floating Hearts */}
      <div className="forever-hearts">
        {hearts.map((h) => (
          <span
            key={h.id}
            className="forever-heart"
            style={{
              left: `${h.left}%`,
              fontSize: `${h.size}px`,
              animationDelay: `${h.delay}s`,
            }}
          >
            💖
          </span>
        ))}
      </div>

      <div className="page forever-page">
        <h2 className="forever-title">I Love You More Gotu</h2>

        <div className="infinity">♾️</div>

        <p className="forever-text">
          Not for a moment.<br />
          Not for a phase.<br />
          Not because it’s easy.
        </p>

        <p className="forever-text highlight">
          But because my heart chose you.<br />
          And it will keep choosing you.
        </p>

        <p className="forever-sign">
          — Forever Yours,<br />
          <span>Prince Panchal ❤️</span>
        </p>

        <button onClick={() => navigate("/")}>🏠 Go Back Home</button>
      </div>
    </>
  );
}
