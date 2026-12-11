
import { useState, useEffect } from "react";
import { Heart } from "lucide-react";
import "./WishlistButton.css";

export default function WishlistButton({ game, onToggle }) {
  const [isWishlisted, setIsWishlisted] = useState(false);

  useEffect(() => {
    const savedWishlist = JSON.parse(
      localStorage.getItem("gameverseWishlist") || "[]"
    );

    setIsWishlisted(
      savedWishlist.some((item) => item.id === game.id)
    );
  }, [game.id]);

  const handleWishlist = () => {
    const savedWishlist = JSON.parse(
      localStorage.getItem("gameverseWishlist") || "[]"
    );

    let updatedWishlist;

    if (isWishlisted) {
      updatedWishlist = savedWishlist.filter(
        (item) => item.id !== game.id
      );
    } else {
      updatedWishlist = [...savedWishlist, game];
    }

    localStorage.setItem(
      "gameverseWishlist",
      JSON.stringify(updatedWishlist)
    );

    setIsWishlisted(!isWishlisted);

    if (onToggle) {
      onToggle(!isWishlisted, game);
    }
  };

  return (
    <button
      className={`wishlist-button ${isWishlisted ? "wishlisted" : ""}`}
      onClick={handleWishlist}
      aria-label={isWishlisted ? "Remove from wishlist" : "Add to wishlist"}
      title={isWishlisted ? "Remove from wishlist" : "Add to wishlist"}
    >
      <Heart
        size={20}
        fill={isWishlisted ? "currentColor" : "none"}
      />
    </button>
  );
}
