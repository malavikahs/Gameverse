
import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import {
  ChevronLeft,
  ChevronRight,
  Play,
  Star
} from "lucide-react";

import "./GameSlider.css";

const sliderGames = [
  {
    id: 1,
    title: "Cyberpunk 2077",
    subtitle: "WELCOME TO NIGHT CITY",
    description:
      "Explore a futuristic open world filled with action, adventure and endless possibilities.",
    rating: "4.9",
    genre: "Action RPG",
    price: 1499,
    image:
      "https://images.unsplash.com/photo-1542751371-adc38448a05e"
  },
  {
    id: 2,
    title: "Ultimate Racing",
    subtitle: "FEEL THE SPEED",
    description:
      "Experience high-speed racing, powerful cars and exciting racing challenges.",
    rating: "4.8",
    genre: "Racing",
    price: 999,
    image:
      "https://images.unsplash.com/photo-1511512578047-dfb367046420"
  },
  {
    id: 3,
    title: "Battle Arena",
    subtitle: "ENTER THE BATTLE",
    description:
      "Fight your enemies, build your strategy and become the ultimate champion.",
    rating: "4.7",
    genre: "Action",
    price: 1299,
    image:
      "https://images.unsplash.com/photo-1493711662062-fa541adb3fc8"
  }
];

const GameSlider = () => {

  const [currentIndex, setCurrentIndex] = useState(0);

  const currentGame = sliderGames[currentIndex];

  const nextSlide = () => {
    setCurrentIndex((prev) =>
      (prev + 1) % sliderGames.length
    );
  };

  const previousSlide = () => {
    setCurrentIndex((prev) =>
      (prev - 1 + sliderGames.length) % sliderGames.length
    );
  };

  useEffect(() => {
    const interval = setInterval(() => {
      nextSlide();
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  return (
    <section className="game-slider">

      <div
        className="slider-background"
        style={{
          backgroundImage: `url(${currentGame.image})`
        }}
      >

        <div className="slider-overlay"></div>

        <div className="slider-content">

          <span className="slider-subtitle">
            {currentGame.subtitle}
          </span>

          <h1>{currentGame.title}</h1>

          <p>{currentGame.description}</p>

          <div className="slider-details">

            <span className="slider-rating">
              <Star size={18} fill="#ffc107" color="#ffc107" />
              {currentGame.rating}
            </span>

            <span>{currentGame.genre}</span>

            <span>₹{currentGame.price}</span>

          </div>

          <div className="slider-buttons">

            <Link
              to={`/games/${currentGame.id}`}
              className="slider-explore-btn"
            >
              <Play size={18} fill="currentColor" />
              Explore Game
            </Link>

            <Link
              to="/games"
              className="slider-all-btn"
            >
              Browse All Games
            </Link>

          </div>

        </div>

        <button
          className="slider-arrow slider-prev"
          onClick={previousSlide}
          aria-label="Previous slide"
        >
          <ChevronLeft size={28} />
        </button>

        <button
          className="slider-arrow slider-next"
          onClick={nextSlide}
          aria-label="Next slide"
        >
          <ChevronRight size={28} />
        </button>

        <div className="slider-dots">

          {sliderGames.map((game, index) => (
            <button
              key={game.id}
              className={
                currentIndex === index
                  ? "slider-dot active"
                  : "slider-dot"
              }
              onClick={() => setCurrentIndex(index)}
              aria-label={`Go to slide ${index + 1}`}
            />
          ))}

        </div>

      </div>

    </section>
  );
};

export default GameSlider;
