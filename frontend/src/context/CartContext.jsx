
import {
  createContext,
  useContext,
  useState,
  useEffect
} from "react";

const CartContext = createContext(null);

export function CartProvider({ children }) {

  const [cartItems, setCartItems] = useState(() => {
    try {
      return JSON.parse(
        localStorage.getItem("gameverseCart")
      ) || [];
    } catch {
      return [];
    }
  });

  // Save cart in localStorage
  useEffect(() => {
    localStorage.setItem(
      "gameverseCart",
      JSON.stringify(cartItems)
    );
  }, [cartItems]);

  // Add game to cart
  const addToCart = (game) => {
    setCartItems((previousItems) => {
      const existingGame = previousItems.find(
        (item) => item.id === game.id
      );

      if (existingGame) {
        return previousItems.map((item) =>
          item.id === game.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }

      return [
        ...previousItems,
        { ...game, quantity: 1 }
      ];
    });
  };

  // Remove game from cart
  const removeFromCart = (gameId) => {
    setCartItems((previousItems) =>
      previousItems.filter((item) => item.id !== gameId)
    );
  };

  // Increase quantity
  const increaseQuantity = (gameId) => {
    setCartItems((previousItems) =>
      previousItems.map((item) =>
        item.id === gameId
          ? { ...item, quantity: item.quantity + 1 }
          : item
      )
    );
  };

  // Decrease quantity
  const decreaseQuantity = (gameId) => {
    setCartItems((previousItems) =>
      previousItems
        .map((item) =>
          item.id === gameId
            ? { ...item, quantity: item.quantity - 1 }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  // Clear cart
  const clearCart = () => {
    setCartItems([]);
  };

  // Total quantity
  const cartCount = cartItems.reduce(
    (total, item) => total + item.quantity,
    0
  );

  // Total price
  const cartTotal = cartItems.reduce(
    (total, item) =>
      total + Number(item.price || 0) * item.quantity,
    0
  );

  const value = {
    cartItems,
    cartCount,
    cartTotal,
    addToCart,
    removeFromCart,
    increaseQuantity,
    decreaseQuantity,
    clearCart
  };

  return (
    <CartContext.Provider value={value}>
      {children}
    </CartContext.Provider>
  );
}

// Custom hook
export function useCart() {
  const context = useContext(CartContext);

  if (!context) {
    throw new Error(
      "useCart must be used inside CartProvider"
    );
  }

  return context;
}
