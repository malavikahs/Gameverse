
import React, { useState } from "react";

import {
  Star,
  ThumbsUp,
  ThumbsDown,
  User,
  CheckCircle
} from "lucide-react";

import "./ReviewCard.css";

const ReviewCard = ({ review, onHelpful }) => {

  const [helpful, setHelpful] = useState(false);
  const [notHelpful, setNotHelpful] = useState(false);

  if (!review) return null;

  const {
    id,
    username,
    rating,
    title,
    comment,
    date,
    verifiedPurchase,
    likes = 0
  } = review;

  const handleHelpful = () => {
    setHelpful(!helpful);
    setNotHelpful(false);

    if (!helpful) {
      onHelpful?.(id, true);
    }
  };

  const handleNotHelpful = () => {
    setNotHelpful(!notHelpful);
    setHelpful(false);

    if (!notHelpful) {
      onHelpful?.(id, false);
    }
  };

  return (
    <div className="review-card">

      {/* User Information */}
      <div className="review-header">

        <div className="review-user">

          <div className="review-avatar">
            <User size={22} />
          </div>

          <div>
            <h4>{username || "Game Player"}</h4>

            <span className="review-date">
              {date || "Recently"}
            </span>
          </div>

        </div>

        {verifiedPurchase && (
          <span className="verified-badge">
            <CheckCircle size={14} />
            Verified Purchase
          </span>
        )}

      </div>

      {/* Rating */}
      <div className="review-rating">

        {[1, 2, 3, 4, 5].map((star) => (
          <Star
            key={star}
            size={17}
            fill={star <= rating ? "#ffc107" : "none"}
            color={star <= rating ? "#ffc107" : "#777"}
          />
        ))}

        <span>{rating}/5</span>

      </div>

      {/* Review Content */}
      <h3 className="review-title">
        {title || "Great Gaming Experience"}
      </h3>

      <p className="review-comment">
        {comment || "No review description available."}
      </p>

      {/* Helpful Actions */}
      <div className="review-actions">

        <span className="review-likes">
          {likes + (helpful ? 1 : 0)} people found this helpful
        </span>

        <div className="review-buttons">

          <button
            className={helpful ? "helpful active" : "helpful"}
            onClick={handleHelpful}
          >
            <ThumbsUp size={16} />
            Helpful
          </button>

          <button
            className={notHelpful ? "not-helpful active" : "not-helpful"}
            onClick={handleNotHelpful}
          >
            <ThumbsDown size={16} />
            Not Helpful
          </button>

        </div>

      </div>

    </div>
  );
};

export default ReviewCard;
