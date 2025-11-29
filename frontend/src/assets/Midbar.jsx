import React, { useEffect, useState } from "react";
import Card from "./Card.jsx";

const Midbar = () => {
  const [cards, setCards] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchCards = async () => {
      try {
        const res = await fetch("http://localhost:1000");
        const data = await res.json();
        setCards(data);
      } catch {
        setError("Failed to load cards");
      } finally {
        setLoading(false);
      }
    };
    fetchCards();
  }, []);

  if (loading) return <p className="text-center mt-20 text-lg animate-pulse">Loading projects...</p>;
  if (error) return <p className="text-center text-red-500 mt-20">{error}</p>;

  return (
    <main className="min-h-screen bg-white w-full px-6 sm:px-12 lg:px-20 pt-13 pb-20 overflow-hidden">

      {/* Title */}
      <h2 className="text-5xl font-bold text-center mb-3 tracking-tight">
        Projects
      </h2>

      {/* Underline */}
      <div className="h-1 w-24 bg-blue-600 mx-auto mb-12 rounded-full animate-grow"></div>
      <p className="text-center text-gray-600 max-w-2xl mx-auto text-lg mb-14">
        A curated collection of projects showcasing practical problem-solving,
        creative thinking, and modern web development skills.
      </p>

      {/* Cards Grid */}
      <div className="grid gap-12 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {cards.map((card, index) => (
          <div
            key={card._id}
            className="project-item opacity-0 translate-y-8"
            style={{ animationDelay: `${index * 0.12}s` }}
          >
            <div className="transition-all duration-300 hover:scale-[1.05]">
              {/* <Card>
                <h3 className="font-semibold text-lg">{card.title}</h3>
                <p className="text-sm text-gray-600 mt-2">{card.description}</p>
              </Card> */}
              <Card
                title={card.title}
                description={card.description}
              />
            </div>
          </div>
        ))}
      </div>

      {/* Animations */}
      <style>
        {`
          @keyframes fadeUp {
            0% { opacity: 0; transform: translateY(20px); }
            100% { opacity: 1; transform: translateY(0); }
          }
          .project-item {
            animation: fadeUp .7s ease-out forwards;
          }

          @keyframes grow {
            0% { transform: scaleX(0); opacity: 0; }
            100% { transform: scaleX(1); opacity: 1; }
          }
          .animate-grow {
            animation: grow .6s ease-out;
          }
        `}
      </style>

    </main>
  );
};

export default Midbar;
