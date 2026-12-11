
import { CURRENCY } from "./constants";

// Format price in Indian Rupees
export const formatPrice = (price) => {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: CURRENCY.CODE,
    maximumFractionDigits: 2
  }).format(Number(price) || 0);
};

// Format date
export const formatDate = (date) => {
  if (!date) return "N/A";

  const parsedDate = new Date(date);

  if (Number.isNaN(parsedDate.getTime())) {
    return "N/A";
  }

  return parsedDate.toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric"
  });
};

// Format date and time
export const formatDateTime = (date) => {
  if (!date) return "N/A";

  const parsedDate = new Date(date);

  if (Number.isNaN(parsedDate.getTime())) {
    return "N/A";
  }

  return parsedDate.toLocaleString("en-IN");
};

// Generate user initials
export const getInitials = (name) => {
  if (!name) return "U";

  return name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((word) => word.charAt(0).toUpperCase())
    .join("");
};

// Truncate long text
export const truncateText = (text, maxLength = 100) => {
  if (!text) return "";

  return text.length > maxLength
    ? `${text.substring(0, maxLength)}...`
    : text;
};

// Calculate discount percentage
export const calculateDiscount = (originalPrice, price) => {
  const original = Number(originalPrice);
  const current = Number(price);

  if (
    !Number.isFinite(original) ||
    !Number.isFinite(current) ||
    original <= 0 ||
    current < 0 ||
    current >= original
  ) {
    return 0;
  }

  return Math.round(((original - current) / original) * 100);
};

// Calculate average rating
export const calculateAverageRating = (reviews = []) => {
  if (!Array.isArray(reviews) || reviews.length === 0) {
    return 0;
  }

  const total = reviews.reduce(
    (sum, review) => sum + (Number(review.rating) || 0),
    0
  );

  return Number((total / reviews.length).toFixed(1));
};

// Generate star rating
export const getStarRating = (rating) => {
  const value = Math.max(0, Math.min(5, Number(rating) || 0));
  const fullStars = Math.floor(value);
  const hasHalfStar = value - fullStars >= 0.5;

  return {
    fullStars,
    halfStar: hasHalfStar,
    emptyStars: 5 - fullStars - (hasHalfStar ? 1 : 0)
  };
};

// Search games by title, genre, or platform
export const searchGames = (games = [], keyword = "") => {
  if (!Array.isArray(games)) return [];

  const searchText = keyword.trim().toLowerCase();

  if (!searchText) return games;

  return games.filter((game) =>
    [
      game.title,
      game.genre,
      game.platform,
      game.developer
    ].some((value) =>
      String(value || "").toLowerCase().includes(searchText)
    )
  );
};

// Filter games by genre
export const filterGamesByGenre = (games = [], genre) => {
  if (!Array.isArray(games)) return [];

  if (!genre || genre === "All") return games;

  return games.filter(
    (game) =>
      String(game.genre || "").toLowerCase() ===
      genre.toLowerCase()
  );
};

// Filter games by platform
export const filterGamesByPlatform = (games = [], platform) => {
  if (!Array.isArray(games)) return [];

  if (!platform || platform === "All") return games;

  return games.filter(
    (game) =>
      String(game.platform || "").toLowerCase() ===
      platform.toLowerCase()
  );
};

// Sort games by price
export const sortGamesByPrice = (games = [], order = "asc") => {
  if (!Array.isArray(games)) return [];

  return [...games].sort((a, b) => {
    const priceA = Number(a.price) || 0;
    const priceB = Number(b.price) || 0;

    return order === "desc"
      ? priceB - priceA
      : priceA - priceB;
  });
};

// Sort games by rating
export const sortGamesByRating = (games = []) => {
  if (!Array.isArray(games)) return [];

  return [...games].sort(
    (a, b) =>
      (Number(b.rating) || 0) - (Number(a.rating) || 0)
  );
};

// Sort games by newest release year
export const sortGamesByNewest = (games = []) => {
  if (!Array.isArray(games)) return [];

  return [...games].sort(
    (a, b) =>
      (Number(b.releaseYear) || 0) -
      (Number(a.releaseYear) || 0)
  );
};

// Validate email
export const isValidEmail = (email) => {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(
    String(email || "").trim()
  );
};

// Validate password
export const isValidPassword = (password) => {
  return typeof password === "string" && password.length >= 8;
};

// Validate Indian mobile number
export const isValidPhone = (phone) => {
  return /^[6-9]\d{9}$/.test(String(phone || "").trim());
};

// Generate random ID
export const generateId = () => {
  return globalThis.crypto?.randomUUID?.() ||
    `${Date.now()}-${Math.random().toString(36).slice(2, 9)}`;
};

// Get order status CSS class
export const getOrderStatusClass = (status) => {
  const statusMap = {
    Pending: "pending",
    Confirmed: "confirmed",
    Processing: "processing",
    Shipped: "shipped",
    Completed: "completed",
    Cancelled: "cancelled",
    Refunded: "refunded"
  };

  return statusMap[status] || "unknown";
};

// Calculate cart total
export const calculateCartTotal = (cartItems = []) => {
  if (!Array.isArray(cartItems)) return 0;

  return cartItems.reduce((total, item) => {
    const price = Number(item.price) || 0;
    const quantity = Math.max(0, Number(item.quantity) || 0);

    return total + price * quantity;
  }, 0);
};

// Calculate cart item count
export const calculateCartCount = (cartItems = []) => {
  if (!Array.isArray(cartItems)) return 0;

  return cartItems.reduce(
    (total, item) =>
      total + Math.max(0, Number(item.quantity) || 0),
    0
  );
};

// Capitalize first letter
export const capitalize = (text) => {
  if (!text) return "";

  return text.charAt(0).toUpperCase() + text.slice(1);
};

// Remove extra spaces
export const cleanText = (text) => {
  return String(text || "").trim().replace(/\s+/g, " ");
};
