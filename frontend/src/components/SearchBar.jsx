
import React from "react";
import ReviewCard from "../components/ReviewCard";

const reviews = [
  {
    id: 1,
    username: "Rahul Kumar",
    rating: 5,
    title: "Amazing Game",
    comment: "Excellent graphics and gameplay.",
    date: "December 10, 2026",
    verifiedPurchase: true,
    likes: 25
  },
  {
    id: 2,
    username: "Priya Sharma",
    rating: 4,
    title: "Great Experience",
    comment: "Very enjoyable game.",
    date: "December 8, 2026",
    verifiedPurchase: true,
    likes: 12
  }
];

function GameDetails() {

  return (
    <div className="reviews-section">

      <h2>Player Reviews & Ratings</h2>

      {reviews.map((review) => (
        <ReviewCard
          key={review.id}
          review={review}
          onHelpful={(id, value) => {
            console.log("Review:", id, "Helpful:", value);
          }}
        />
      ))}

    </div>
  );
}

export default GameDetails;
