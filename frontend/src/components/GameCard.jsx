
import React from "react";
import { Link } from "react-router-dom";
import {
  Star,
  Heart,
  ShoppingCart,
  Gamepad2
} from "lucide-react";
import "./GameCard.css";

const GameCard = ({ game, onAddToCart, onToggleWishlist }) => {

  if (!game) return null;

  const {
    id,
    title,
    image,
    genre,
    rating,
    price,
    originalPrice,
    discount,
    platform
  } = game;

  return (
    <div className="game-card">

      {/* Game Image */}
      <div className="game-image">

        <img
          src={image || "https://placehold.co/400x300?text=Game"}
          alt={title}
        />

        {discount > 0 && (
          <span className="game-discount">
            {discount}% OFF
          </span>
        )}

        {/* Wishlist */}
        <button
          className="wishlist-btn"
          onClick={() => onToggleWishlist?.(game)}
          aria-label="Add to wishlist"
        >
          <Heart size={20} />
        </button>

      </div>

      {/* Game Information */}
      <div className="game-info">

        <span className="game-genre">
          {genre || "Gaming"}
        </span>

        <h3>{title || "Untitled Game"}</h3>

        <div className="game-rating">
          <Star size={16} fill="#ffc107" color="#ffc107" />
          <span>{rating ?? "N/A"}</span>
        </div>

        <p className="game-platform">
          <Gamepad2 size={16} />
          {platform || "PC"}
        </p>

        {/* Price */}
        <div className="game-price">

          <strong>
            ₹{price ?? 0}
          </strong>

          {originalPrice > price && (
            <del>₹{originalPrice}</del>
          )}

        </div>

        {/* Buttons */}
        <div className="game-actions">

          <Link
            to={`/games/${id}`}
            className="view-game-btn"
          >
            View Details
          </Link>

          <button
            className="cart-btn"
            onClick={() => onAddToCart?.(game)}
            aria-label="Add to cart"
          >
            <ShoppingCart size={18} />
          </button>

        </div>

      </div>

    </div>
  );
};

export default GameCard;
