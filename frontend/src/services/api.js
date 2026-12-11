
const BASE_URL = "http://localhost:8080/api";

// Get saved JWT token
const getToken = () => localStorage.getItem("token");

// Common API request function
const apiRequest = async (endpoint, options = {}) => {
  const token = getToken();

  const headers = {
    ...(options.body instanceof FormData
      ? {}
      : { "Content-Type": "application/json" }),
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
    ...options.headers
  };

  const response = await fetch(`${BASE_URL}${endpoint}`, {
    ...options,
    headers
  });

  if (response.status === 204) {
    return null;
  }

  const contentType = response.headers.get("content-type") || "";

  const data = contentType.includes("application/json")
    ? await response.json()
    : await response.text();

  if (!response.ok) {
    const message =
      typeof data === "object" && data !== null
        ? data.message || data.error
        : data;

    throw new Error(message || `API Error: ${response.status}`);
  }

  return data;
};

// HTTP methods
const api = {
  get: (endpoint) =>
    apiRequest(endpoint, { method: "GET" }),

  post: (endpoint, body) =>
    apiRequest(endpoint, {
      method: "POST",
      body: body instanceof FormData ? body : JSON.stringify(body)
    }),

  put: (endpoint, body) =>
    apiRequest(endpoint, {
      method: "PUT",
      body: body instanceof FormData ? body : JSON.stringify(body)
    }),

  patch: (endpoint, body) =>
    apiRequest(endpoint, {
      method: "PATCH",
      body: body instanceof FormData ? body : JSON.stringify(body)
    }),

  delete: (endpoint) =>
    apiRequest(endpoint, { method: "DELETE" })
};

// Authentication APIs
export const authAPI = {
  login: (data) => api.post("/auth/login", data),
  register: (data) => api.post("/auth/register", data),
  getProfile: () => api.get("/auth/profile")
};

// Game APIs
export const gameAPI = {
  getAll: () => api.get("/games"),
  getById: (id) => api.get(`/games/${id}`),
  search: (keyword) =>
    api.get(`/games/search?keyword=${encodeURIComponent(keyword)}`),
  getByCategory: (category) =>
    api.get(`/games/category/${encodeURIComponent(category)}`),
  getFeatured: () => api.get("/games/featured")
};

// Category APIs
export const categoryAPI = {
  getAll: () => api.get("/categories"),
  getById: (id) => api.get(`/categories/${id}`)
};

// Cart APIs
export const cartAPI = {
  getCart: () => api.get("/cart"),
  addItem: (gameId, quantity = 1) =>
    api.post("/cart", { gameId, quantity }),
  updateItem: (itemId, quantity) =>
    api.put(`/cart/${itemId}`, { quantity }),
  removeItem: (itemId) =>
    api.delete(`/cart/${itemId}`),
  clearCart: () => api.delete("/cart")
};

// Wishlist APIs
export const wishlistAPI = {
  getWishlist: () => api.get("/wishlist"),
  add: (gameId) => api.post("/wishlist", { gameId }),
  remove: (gameId) => api.delete(`/wishlist/${gameId}`)
};

// Order APIs
export const orderAPI = {
  getAll: () => api.get("/orders"),
  getById: (id) => api.get(`/orders/${id}`),
  create: (data) => api.post("/orders", data),
  cancel: (id) => api.put(`/orders/${id}/cancel`, {})
};

// Review APIs
export const reviewAPI = {
  getByGame: (gameId) => api.get(`/reviews/game/${gameId}`),
  add: (data) => api.post("/reviews", data),
  update: (id, data) => api.put(`/reviews/${id}`, data),
  delete: (id) => api.delete(`/reviews/${id}`)
};

// Admin APIs
export const adminAPI = {
  getDashboard: () => api.get("/admin/dashboard"),

  getUsers: () => api.get("/admin/users"),
  updateUserStatus: (id, enabled) =>
    api.put(`/admin/users/${id}/status`, { enabled }),
  deleteUser: (id) => api.delete(`/admin/users/${id}`),

  getGames: () => api.get("/admin/games"),
  getGame: (id) => api.get(`/admin/games/${id}`),
  addGame: (data) => api.post("/admin/games", data),
  updateGame: (id, data) => api.put(`/admin/games/${id}`, data),
  deleteGame: (id) => api.delete(`/admin/games/${id}`),

  getCategories: () => api.get("/admin/categories"),
  addCategory: (data) => api.post("/admin/categories", data),
  updateCategory: (id, data) =>
    api.put(`/admin/categories/${id}`, data),
  deleteCategory: (id) =>
    api.delete(`/admin/categories/${id}`),

  getOrders: () => api.get("/admin/orders"),
  updateOrderStatus: (id, status) =>
    api.put(`/admin/orders/${id}/status`, { status }),
  deleteOrder: (id) => api.delete(`/admin/orders/${id}`),

  getReviews: () => api.get("/admin/reviews"),
  updateReviewStatus: (id, status) =>
    api.put(`/admin/reviews/${id}/status`, { status }),
  deleteReview: (id) => api.delete(`/admin/reviews/${id}`)
};

export default api;
