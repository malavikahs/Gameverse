
import api from "./api";

const userService = {
  // Get logged-in user's profile
  getMyProfile: async () => {
    return await api.get("/auth/profile");
  },

  // Update logged-in user's profile
  updateMyProfile: async (userData) => {
    return await api.put("/users/profile", userData);
  },

  // Change password
  changePassword: async (passwordData) => {
    return await api.put("/users/change-password", passwordData);
  },

  // Get user by ID
  getUserById: async (id) => {
    return await api.get(`/users/${id}`);
  },

  // Admin: Get all users
  getAllUsers: async () => {
    return await api.get("/admin/users");
  },

  // Admin: Get user details
  getAdminUserById: async (id) => {
    return await api.get(`/admin/users/${id}`);
  },

  // Admin: Activate or block user
  updateUserStatus: async (id, enabled) => {
    return await api.put(`/admin/users/${id}/status`, {
      enabled
    });
  },

  // Admin: Delete user
  deleteUser: async (id) => {
    return await api.delete(`/admin/users/${id}`);
  },

  // Admin: Update user role
  updateUserRole: async (id, role) => {
    return await api.put(`/admin/users/${id}/role`, {
      role
    });
  },

  // Search users
  searchUsers: async (keyword) => {
    return await api.get(
      `/admin/users/search?keyword=${encodeURIComponent(keyword)}`
    );
  }
};

export default userService;
