
import { authAPI } from "./api";

const authService = {
  // Register new user
  register: async (userData) => {
    try {
      const response = await authAPI.register(userData);

      // Save token if backend returns one
      if (response?.token) {
        localStorage.setItem("token", response.token);
      }

      if (response?.user) {
        localStorage.setItem(
          "user",
          JSON.stringify(response.user)
        );
      }

      return response;
    } catch (error) {
      throw new Error(error.message || "Registration failed");
    }
  },

  // Login user
  login: async (email, password) => {
    try {
      const response = await authAPI.login({
        email,
        password
      });

      if (!response?.token) {
        throw new Error("Login response does not contain a token");
      }

      localStorage.setItem("token", response.token);

      if (response.user) {
        localStorage.setItem(
          "user",
          JSON.stringify(response.user)
        );
      }

      return response;
    } catch (error) {
      throw new Error(error.message || "Login failed");
    }
  },

  // Logout user
  logout: () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
  },

  // Get saved user
  getCurrentUser: () => {
    const user = localStorage.getItem("user");

    try {
      return user ? JSON.parse(user) : null;
    } catch {
      return null;
    }
  },

  // Get saved token
  getToken: () => {
    return localStorage.getItem("token");
  },

  // Check login status
  isAuthenticated: () => {
    return Boolean(localStorage.getItem("token"));
  },

  // Get profile from backend
  getProfile: async () => {
    try {
      const response = await authAPI.getProfile();

      if (response?.user) {
        localStorage.setItem(
          "user",
          JSON.stringify(response.user)
        );
        return response.user;
      }

      localStorage.setItem("user", JSON.stringify(response));
      return response;
    } catch (error) {
      throw new Error(error.message || "Unable to get profile");
    }
  }
};

export default authService;
