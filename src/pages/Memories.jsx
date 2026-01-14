import { useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";

export default function Memories() {
  const navigate = useNavigate();
  const [flipped, setFlipped] = useState(null);

  /* 🌸 Falling Petals State */
  const [petals, setPetals] = useState([]);

  useEffect(() => {
    const petalsArray = Array.from({ length: 25 }, (_, i) => ({
      id: i,
      left: Math.random() * 100,
      duration: 6 + Math.random() * 6,
      delay: Math.random() * 5,
      size: 18 + Math.random() * 14,
    }));
    setPetals(petalsArray);
  }, []);

  /* 💖 YOUR MEMORIES DATA */
  const memories = [
    {
      img: "/memories/m1.jpeg",
      message: "Our first memory together 💖",
    },
    {
      img: "/memories/m2.jpeg",
      message: "That day when your smile stole my heart 😍",
    },
    {
      img: "/memories/m3.jpeg",
      message:
        "The surprise you gave me on my Birthday, best birthday of my life. Thank you for being so sweet and caring 💕",
    },
    {
      img: "/memories/m4.jpeg",
      message: "My favorite moment with my Gotu 🐱",
    },
    {
      img: "/memories/m5.jpeg",
      message: "No matter what, you are always mine ♾️",
    },
    {
      img: "/memories/m6.jpeg",
      message: "What ego, what self respect — anything for you gotuuu 😄",
    },
    {
      img: "/memories/m7.jpeg",
      message: "In love with your dreams and actions baddyyyyyyyyyy 💫",
    },
    {
      img: "/memories/m8.jpeg",
      message: "You make my world beautiful 🌍💖",
    },
    {
      img: "/memories/m9.jpeg",
      message: "Forever with you 🥰",
    },
    {
      img: "/memories/m10.jpeg",
      message: "This love story is my favorite 📖💞",
    },
  ];

  return (
    <>
      {/* 🌸 Falling Petals */}
      <div className="petals">
        {petals.map((petal) => (
          <span
            key={petal.id}
            className="petal"
            style={{
              left: `${petal.left}%`,
              fontSize: `${petal.size}px`,
              animationDuration: `${petal.duration}s`,
              animationDelay: `${petal.delay}s`,
            }}
          >
            🌸
          </span>
        ))}
      </div>

      <div className="page">
        <h2>📖 Our Book of Memories 💕</h2>
        <p>
          Each page holds a piece of my heart 💖 <br />
          <small>(Click on the image to read the message)</small>
        </p>

        <div className="memory-book">
          {memories.map((item, index) => (
            <div
              key={index}
              className={`memory-page ${
                flipped === index ? "flipped" : ""
              }`}
              onClick={() =>
                setFlipped(flipped === index ? null : index)
              }
            >
              {/* FRONT */}
              <div className="page-front">
                <img src={item.img} alt={`memory ${index + 1}`} />
                <p>Page {index + 1} 💞</p>
              </div>

              {/* BACK */}
              <div className="page-back">
                <p>{item.message}</p>
              </div>
            </div>
          ))}
        </div>

        <button onClick={() => navigate("/")}>🏠 Home</button>
      </div>
    </>
  );
}
