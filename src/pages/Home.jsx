import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Home() {
  const navigate = useNavigate();
  const [hearts, setHearts] = useState([]);

  /* 💖 Floating hearts */
  useEffect(() => {
    const items = Array.from({ length: 18 }, (_, i) => ({
      id: i,
      left: Math.random() * 100,
      delay: Math.random() * 4,
      size: 18 + Math.random() * 14,
    }));
    setHearts(items);
  }, []);

  return (
    <>
      {/* 💕 Floating Hearts */}
      <div className="home-hearts">
        {hearts.map((h) => (
          <span
            key={h.id}
            className="home-heart"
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

      <div className="page home-bg home-page">
        {/* 🐱 Doraemon Sticker */}
        <div className="home-doraemon"></div>

        <h1 className="home-title">
          Happy Birthday <br />
          <span> Dora 🐱💙</span>
        </h1>

        <p className="home-subtitle">
          A little surprise made with all my love 💕
        </p>

        {/* 🎂 Cake */}
        <div className="home-cake-emoji">🎂🎀</div>


        {/* 🎀 Buttons */}
        <div className="home-buttons">
          <button onClick={() => navigate("/memories")}>📖 Memories</button>
          <button onClick={() => navigate("/letter")}>💌 Sweet Message</button>
          <button onClick={() => navigate("/forever")}>♾️ Last One</button>
        </div>

        <p className="home-footer">
          From your Prince Panchal ❤️
        </p>
      </div>
    </>
  );
}
