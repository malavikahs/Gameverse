
// ===================================
// GAMEVERSE APPLICATION CONSTANTS
// ===================================

// Application information
export const APP_NAME = "GameVerse";
export const APP_VERSION = "1.0.0";
export const APP_DESCRIPTION =
  "Your Ultimate Gaming Marketplace";

// Backend API
export const API_BASE_URL = "http://localhost:8080/api";

// Local storage keys
export const STORAGE_KEYS = {
  TOKEN: "token",
  USER: "user",
  CART: "gameverseCart",
  WISHLIST: "gameverseWishlist"
};

// User roles
export const USER_ROLES = {
  ADMIN: "ADMIN",
  USER: "USER"
};

// User account status
export const USER_STATUS = {
  ACTIVE: true,
  BLOCKED: false
};

// Game categories
export const GAME_CATEGORIES = [
  "Action",
  "Adventure",
  "RPG",
  "Sports",
  "Racing",
  "Strategy",
  "Simulation",
  "Horror",
  "Puzzle",
  "Fighting",
  "Shooter",
  "Open World"
];

// Gaming platforms
export const GAME_PLATFORMS = [
  "PC",
  "PlayStation 5",
  "PlayStation 4",
  "Xbox Series X",
  "Xbox One",
  "Nintendo Switch"
];

// Game ratings
export const GAME_RATINGS = [
  1, 2, 3, 4, 5
];

// Order statuses
export const ORDER_STATUS = {
  PENDING: "Pending",
  CONFIRMED: "Confirmed",
  PROCESSING: "Processing",
  SHIPPED: "Shipped",
  COMPLETED: "Completed",
  CANCELLED: "Cancelled",
  REFUNDED: "Refunded"
};

// Payment methods
export const PAYMENT_METHODS = {
  COD: "COD",
  UPI: "UPI",
  CARD: "CARD",
  NET_BANKING: "NET_BANKING"
};

// Payment status
export const PAYMENT_STATUS = {
  PENDING: "Pending",
  SUCCESS: "Success",
  FAILED: "Failed",
  REFUNDED: "Refunded"
};

// Review status
export const REVIEW_STATUS = {
  PENDING: "Pending",
  APPROVED: "Approved",
  REJECTED: "Rejected"
};

// Navigation links
export const NAVIGATION_LINKS = [
  {
    title: "Home",
    path: "/"
  },
  {
    title: "Games",
    path: "/games"
  },
  {
    title: "Store",
    path: "/store"
  },
  {
    title: "Wishlist",
    path: "/wishlist"
  },
  {
    title: "Cart",
    path: "/cart"
  },
  {
    title: "Leaderboard",
    path: "/leaderboard"
  }
];

// Admin navigation links
export const ADMIN_NAVIGATION_LINKS = [
  {
    title: "Dashboard",
    path: "/admin/dashboard"
  },
  {
    title: "Manage Games",
    path: "/admin/games"
  },
  {
    title: "Manage Categories",
    path: "/admin/categories"
  },
  {
    title: "Manage Users",
    path: "/admin/users"
  },
  {
    title: "Manage Orders",
    path: "/admin/orders"
  },
  {
    title: "Manage Reviews",
    path: "/admin/reviews"
  }
];

// Pagination
export const PAGINATION = {
  DEFAULT_PAGE: 0,
  DEFAULT_SIZE: 12,
  MAX_SIZE: 100
};

// Currency
export const CURRENCY = {
  CODE: "INR",
  SYMBOL: "₹"
};

// Sorting options
export const SORT_OPTIONS = [
  { label: "Newest First", value: "newest" },
  { label: "Oldest First", value: "oldest" },
  { label: "Price: Low to High", value: "price_asc" },
  { label: "Price: High to Low", value: "price_desc" },
  { label: "Highest Rated", value: "rating_desc" }
];

// Default images
export const DEFAULT_IMAGES = {
  GAME: "/images/default-game.jpg",
  USER: "/images/default-avatar.png",
  BANNER: "/images/default-banner.jpg"
};

// Application messages
export const MESSAGES = {
  LOGIN_SUCCESS: "Login successful!",
  LOGOUT_SUCCESS: "Logout successful!",
  REGISTER_SUCCESS: "Registration successful!",
  GAME_ADDED: "Game added successfully!",
  GAME_UPDATED: "Game updated successfully!",
  GAME_DELETED: "Game deleted successfully!",
  ORDER_PLACED: "Order placed successfully!",
  SOMETHING_WRONG: "Something went wrong. Please try again."
};
