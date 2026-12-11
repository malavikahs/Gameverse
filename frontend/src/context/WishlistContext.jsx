
import {
  createContext,
  useContext,
  useState,
  useEffect
} from "react";

const WishlistContext = createContext(null);

export function WishlistProvider({ children }) {

  const [wishlist, setWishlist] = useState(() => {
    try {
      return JSON.parse(
        localStorage.getItem("gameverseWishlist")
      ) || [];
    } catch {
      return [];
    }
  });

  // Save wishlist in localStorage
  useEffect(() => {
    localStorage.setItem(
      "gameverseWishlist",
      JSON.stringify(wishlist)
    );
  }, [wishlist]);

  // Add game to wishlist
  const addToWishlist = (game) => {
    setWishlist((previousWishlist) => {
      const alreadyExists = previousWishlist.some(
        (item) => item.id === game.id
      );

      if (alreadyExists) {
        return previousWishlist;
      }

      return [...previousWishlist, game];
    });
  };

  // Remove game from wishlist
  const removeFromWishlist = (gameId) => {
    setWishlist((previousWishlist) =>
      previousWishlist.filter(
        (item) => item.id !== gameId
      )
    );
  };

  // Toggle wishlist
  const toggleWishlist = (game) => {
    const exists = wishlist.some(
      (item) => item.id === game.id
    );

    if (exists) {
      removeFromWishlist(game.id);
    } else {
      addToWishlist(game);
    }
  };

  // Check whether game is wishlisted
  const isWishlisted = (gameId) => {
    return wishlist.some(
      (item) => item.id === gameId
    );
  };

  // Clear wishlist
  const clearWishlist = () => {
    setWishlist([]);
  };

  // Wishlist count
  const wishlistCount = wishlist.length;

  const value = {
    wishlist,
    wishlistCount,
    addToWishlist,
    removeFromWishlist,
    toggleWishlist,
    isWishlisted,
    clearWishlist
  };

  return (
    <WishlistContext.Provider value={value}>
      {children}
    </WishlistContext.Provider>
  );
}

// Custom hook
export function useWishlist() {
  const context = useContext(WishlistContext);

  if (!context) {
    throw new Error(
      "useWishlist must be used inside WishlistProvider"
    );
  }

  return context;
}
