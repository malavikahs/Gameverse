
import api from "./api";

const gameService = {
  // Get all games
  getAllGames: async () => {
    return await api.get("/games");
  },

  // Get game by ID
  getGameById: async (id) => {
    return await api.get(`/games/${id}`);
  },

  // Search games
  searchGames: async (keyword) => {
    return await api.get(
      `/games/search?keyword=${encodeURIComponent(keyword)}`
    );
  },

  // Get games by category
  getGamesByCategory: async (category) => {
    return await api.get(
      `/games/category/${encodeURIComponent(category)}`
    );
  },

  // Get featured games
  getFeaturedGames: async () => {
    return await api.get("/games/featured");
  },

  // Get games by platform
  getGamesByPlatform: async (platform) => {
    return await api.get(
      `/games/platform/${encodeURIComponent(platform)}`
    );
  },

  // Get games by genre
  getGamesByGenre: async (genre) => {
    return await api.get(
      `/games/genre/${encodeURIComponent(genre)}`
    );
  },

  // Get latest games
  getLatestGames: async () => {
    return await api.get("/games/latest");
  },

  // Get popular games
  getPopularGames: async () => {
    return await api.get("/games/popular");
  },

  // Get paginated games
  getPaginatedGames: async (page = 0, size = 12) => {
    return await api.get(
      `/games?page=${page}&size=${size}`
    );
  },

  // Admin: Add new game
  addGame: async (gameData) => {
    return await api.post("/admin/games", gameData);
  },

  // Admin: Update game
  updateGame: async (id, gameData) => {
    return await api.put(`/admin/games/${id}`, gameData);
  },

  // Admin: Delete game
  deleteGame: async (id) => {
    return await api.delete(`/admin/games/${id}`);
  },

  // Admin: Get all games
  getAdminGames: async () => {
    return await api.get("/admin/games");
  }
};

export default gameService;
