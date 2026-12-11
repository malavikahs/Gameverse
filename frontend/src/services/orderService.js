
import api from "./api";

const orderService = {
  // Place a new order
  createOrder: async (orderData) => {
    return await api.post("/orders", orderData);
  },

  // Get all orders of logged-in user
  getMyOrders: async () => {
    return await api.get("/orders");
  },

  // Get order by ID
  getOrderById: async (orderId) => {
    return await api.get(`/orders/${orderId}`);
  },

  // Cancel an order
  cancelOrder: async (orderId) => {
    return await api.put(`/orders/${orderId}/cancel`, {});
  },

  // Get order status
  getOrderStatus: async (orderId) => {
    return await api.get(`/orders/${orderId}/status`);
  },

  // Admin: Get all orders
  getAllOrders: async () => {
    return await api.get("/admin/orders");
  },

  // Admin: Update order status
  updateOrderStatus: async (orderId, status) => {
    return await api.put(
      `/admin/orders/${orderId}/status`,
      { status }
    );
  },

  // Admin: Delete order
  deleteOrder: async (orderId) => {
    return await api.delete(`/admin/orders/${orderId}`);
  }
};

export default orderService;
