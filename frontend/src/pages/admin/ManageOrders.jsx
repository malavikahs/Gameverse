
import { useEffect, useState } from "react";
import {
  Search,
  RefreshCw,
  ShoppingBag,
  Eye,
  Trash2,
  X
} from "lucide-react";
import "./ManageOrders.css";

const API_URL = "http://localhost:8080/api/admin/orders";

export default function ManageOrders() {
  const [orders, setOrders] = useState([]);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [selectedOrder, setSelectedOrder] = useState(null);

  const token = localStorage.getItem("token");

  const getHeaders = () => ({
    "Content-Type": "application/json",
    Authorization: `Bearer ${token}`
  });

  const fetchOrders = async () => {
    setLoading(true);
    setError("");

    try {
      const response = await fetch(API_URL, {
        headers: getHeaders()
      });

      if (!response.ok) {
        throw new Error("Failed to load orders.");
      }

      const data = await response.json();
      setOrders(Array.isArray(data) ? data : []);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchOrders();
  }, []);

  const updateOrderStatus = async (id, status) => {
    setError("");
    setSuccess("");

    try {
      const response = await fetch(`${API_URL}/${id}/status`, {
        method: "PUT",
        headers: getHeaders(),
        body: JSON.stringify({ status })
      });

      if (!response.ok) {
        throw new Error("Failed to update order status.");
      }

      setOrders((previous) =>
        previous.map((order) =>
          order.id === id ? { ...order, status } : order
        )
      );

      setSelectedOrder((previous) =>
        previous?.id === id ? { ...previous, status } : previous
      );

      setSuccess("Order status updated successfully!");
    } catch (err) {
      setError(err.message);
    }
  };

  const deleteOrder = async (id) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this order?"
    );

    if (!confirmed) return;

    setError("");
    setSuccess("");

    try {
      const response = await fetch(`${API_URL}/${id}`, {
        method: "DELETE",
        headers: getHeaders()
      });

      if (!response.ok) {
        throw new Error("Failed to delete order.");
      }

      setOrders((previous) =>
        previous.filter((order) => order.id !== id)
      );

      if (selectedOrder?.id === id) {
        setSelectedOrder(null);
      }

      setSuccess("Order deleted successfully!");
    } catch (err) {
      setError(err.message);
    }
  };

  const filteredOrders = orders.filter((order) => {
    const searchValue = search.toLowerCase();

    const matchesSearch =
      String(order.id).includes(searchValue) ||
      (order.customerName || "").toLowerCase().includes(searchValue) ||
      (order.customerEmail || "").toLowerCase().includes(searchValue);

    const matchesStatus =
      statusFilter === "All" || order.status === statusFilter;

    return matchesSearch && matchesStatus;
  });

  const totalRevenue = orders
    .filter((order) => order.status === "Completed")
    .reduce(
      (total, order) => total + Number(order.totalAmount || 0),
      0
    );

  const formatDate = (date) => {
    if (!date) return "N/A";

    const parsedDate = new Date(date);

    return Number.isNaN(parsedDate.getTime())
      ? "N/A"
      : parsedDate.toLocaleDateString("en-IN");
  };

  return (
    <div className="manage-orders-page">

      <div className="orders-header">
        <div>
          <h1>Manage Orders</h1>
          <p>View and manage customer orders in GameVerse.</p>
        </div>

        <button
          className="orders-refresh-btn"
          onClick={fetchOrders}
          type="button"
        >
          <RefreshCw size={18} />
          Refresh
        </button>
      </div>

      {error && <div className="orders-error">{error}</div>}
      {success && <div className="orders-success">{success}</div>}

      {/* Statistics */}
      <div className="orders-stats-grid">

        <div className="order-stat-card">
          <ShoppingBag size={25} />
          <div>
            <p>Total Orders</p>
            <h2>{orders.length}</h2>
          </div>
        </div>

        <div className="order-stat-card">
          <ShoppingBag size={25} />
          <div>
            <p>Pending Orders</p>
            <h2>
              {orders.filter((o) => o.status === "Pending").length}
            </h2>
          </div>
        </div>

        <div className="order-stat-card">
          <ShoppingBag size={25} />
          <div>
            <p>Completed Orders</p>
            <h2>
              {orders.filter((o) => o.status === "Completed").length}
            </h2>
          </div>
        </div>

        <div className="order-stat-card">
          <ShoppingBag size={25} />
          <div>
            <p>Completed Revenue</p>
            <h2>₹{totalRevenue.toLocaleString("en-IN")}</h2>
          </div>
        </div>

      </div>

      {/* Orders Table */}
      <div className="orders-table-card">

        <div className="orders-toolbar">
          <div>
            <h2>Customer Orders</h2>
            <span>{filteredOrders.length} orders found</span>
          </div>

          <div className="orders-filters">

            <div className="orders-search">
              <Search size={18} />
              <input
                type="text"
                placeholder="Search order or customer..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>

            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
            >
              <option value="All">All Status</option>
              <option value="Pending">Pending</option>
              <option value="Processing">Processing</option>
              <option value="Completed">Completed</option>
              <option value="Cancelled">Cancelled</option>
              <option value="Shipped">Shipped</option>
            </select>

          </div>
        </div>

        {loading ? (
          <div className="orders-loading">Loading orders...</div>
        ) : filteredOrders.length === 0 ? (
          <div className="orders-empty">
            <ShoppingBag size={45} />
            <h3>No orders found</h3>
            <p>Customer orders will appear here.</p>
          </div>
        ) : (

          <div className="orders-table-wrapper">
            <table className="orders-table">

              <thead>
                <tr>
                  <th>Order ID</th>
                  <th>Customer</th>
                  <th>Order Date</th>
                  <th>Amount</th>
                  <th>Status</th>
                  <th>Actions</th>
                </tr>
              </thead>

              <tbody>
                {filteredOrders.map((order) => (
                  <tr key={order.id}>

                    <td>#{order.id}</td>

                    <td>
                      <div className="order-customer">
                        <strong>{order.customerName || "Customer"}</strong>
                        <small>{order.customerEmail || "No email"}</small>
                      </div>
                    </td>

                    <td>{formatDate(order.orderDate)}</td>

                    <td className="order-amount">
                      ₹{Number(order.totalAmount || 0).toLocaleString("en-IN")}
                    </td>

                    <td>
                      <span
                        className={`order-status ${String(order.status || "Pending").toLowerCase()}`}
                      >
                        {order.status || "Pending"}
                      </span>
                    </td>

                    <td>
                      <div className="order-actions">

                        <button
                          type="button"
                          className="order-view-btn"
                          title="View order"
                          onClick={() => setSelectedOrder(order)}
                        >
                          <Eye size={17} />
                        </button>

                        <button
                          type="button"
                          className="order-delete-btn"
                          title="Delete order"
                          onClick={() => deleteOrder(order.id)}
                        >
                          <Trash2 size={17} />
                        </button>

                      </div>
                    </td>

                  </tr>
                ))}
              </tbody>

            </table>
          </div>
        )}

      </div>

      {/* Order Details Modal */}
      {selectedOrder && (
        <div
          className="order-modal-overlay"
          onClick={() => setSelectedOrder(null)}
        >
          <div
            className="order-modal"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="order-modal-header">
              <div>
                <h2>Order #{selectedOrder.id}</h2>
                <p>Customer order details</p>
              </div>

              <button
                type="button"
                onClick={() => setSelectedOrder(null)}
              >
                <X size={22} />
              </button>
            </div>

            <div className="order-details">
              <p>
                <strong>Customer:</strong>{" "}
                {selectedOrder.customerName || "N/A"}
              </p>

              <p>
                <strong>Email:</strong>{" "}
                {selectedOrder.customerEmail || "N/A"}
              </p>

              <p>
                <strong>Order Date:</strong>{" "}
                {formatDate(selectedOrder.orderDate)}
              </p>

              <p>
                <strong>Total Amount:</strong>{" "}
                ₹{Number(selectedOrder.totalAmount || 0).toLocaleString("en-IN")}
              </p>

              <div className="order-status-control">
                <label>Update Order Status</label>

                <select
                  value={selectedOrder.status || "Pending"}
                  onChange={(e) =>
                    updateOrderStatus(selectedOrder.id, e.target.value)
                  }
                >
                  <option value="Pending">Pending</option>
                  <option value="Processing">Processing</option>
                  <option value="Shipped">Shipped</option>
                  <option value="Completed">Completed</option>
                  <option value="Cancelled">Cancelled</option>
                </select>
              </div>
            </div>

            <button
              type="button"
              className="order-modal-close"
              onClick={() => setSelectedOrder(null)}
            >
              Close
            </button>
          </div>
        </div>
      )}

    </div>
  );
}
