
import { useEffect, useState } from "react";
import {
  Search,
  RefreshCw,
  Users,
  Eye,
  Trash2,
  ShieldCheck,
  ShieldBan,
  X,
  UserCheck
} from "lucide-react";
import "./ManageUsers.css";

const API_URL = "http://localhost:8080/api/admin/users";

export default function ManageUsers() {
  const [users, setUsers] = useState([]);
  const [search, setSearch] = useState("");
  const [roleFilter, setRoleFilter] = useState("All");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [selectedUser, setSelectedUser] = useState(null);

  const token = localStorage.getItem("token");

  const getHeaders = () => ({
    "Content-Type": "application/json",
    Authorization: `Bearer ${token}`
  });

  // Fetch all users
  const fetchUsers = async () => {
    setLoading(true);
    setError("");

    try {
      const response = await fetch(API_URL, {
        headers: getHeaders()
      });

      if (!response.ok) {
        throw new Error("Failed to load users.");
      }

      const data = await response.json();
      setUsers(Array.isArray(data) ? data : []);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  // Activate or block a user
  const updateUserStatus = async (id, enabled) => {
    const action = enabled ? "activate" : "block";

    if (!window.confirm(`Are you sure you want to ${action} this user?`)) {
      return;
    }

    setError("");
    setSuccess("");

    try {
      const response = await fetch(`${API_URL}/${id}/status`, {
        method: "PUT",
        headers: getHeaders(),
        body: JSON.stringify({ enabled })
      });

      if (!response.ok) {
        throw new Error(`Unable to ${action} user.`);
      }

      setUsers((previous) =>
        previous.map((user) =>
          user.id === id ? { ...user, enabled } : user
        )
      );

      setSelectedUser((previous) =>
        previous?.id === id ? { ...previous, enabled } : previous
      );

      setSuccess(`User ${action}d successfully!`);
    } catch (err) {
      setError(err.message);
    }
  };

  // Delete user
  const deleteUser = async (id) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this user?"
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
        throw new Error("Unable to delete user.");
      }

      setUsers((previous) =>
        previous.filter((user) => user.id !== id)
      );

      if (selectedUser?.id === id) {
        setSelectedUser(null);
      }

      setSuccess("User deleted successfully!");
    } catch (err) {
      setError(err.message);
    }
  };

  // Search and filter
  const filteredUsers = users.filter((user) => {
    const searchText = search.toLowerCase();

    const matchesSearch =
      (user.name || "").toLowerCase().includes(searchText) ||
      (user.email || "").toLowerCase().includes(searchText);

    const matchesRole =
      roleFilter === "All" || user.role === roleFilter;

    return matchesSearch && matchesRole;
  });

  const adminCount = users.filter(
    (user) => user.role === "ADMIN"
  ).length;

  const activeCount = users.filter(
    (user) => user.enabled !== false
  ).length;

  const blockedCount = users.filter(
    (user) => user.enabled === false
  ).length;

  const formatDate = (date) => {
    if (!date) return "N/A";

    const parsedDate = new Date(date);

    return Number.isNaN(parsedDate.getTime())
      ? "N/A"
      : parsedDate.toLocaleDateString("en-IN");
  };

  return (
    <div className="manage-users-page">

      {/* Header */}
      <div className="users-header">
        <div>
          <h1>Manage Users</h1>
          <p>Manage GameVerse registered accounts and permissions.</p>
        </div>

        <button
          type="button"
          className="users-refresh-btn"
          onClick={fetchUsers}
        >
          <RefreshCw size={18} />
          Refresh
        </button>
      </div>

      {/* Messages */}
      {error && <div className="users-error">{error}</div>}
      {success && <div className="users-success">{success}</div>}

      {/* Statistics */}
      <div className="users-stats-grid">

        <div className="user-stat-card">
          <Users size={25} />
          <div>
            <p>Total Users</p>
            <h2>{users.length}</h2>
          </div>
        </div>

        <div className="user-stat-card">
          <UserCheck size={25} />
          <div>
            <p>Active Users</p>
            <h2>{activeCount}</h2>
          </div>
        </div>

        <div className="user-stat-card">
          <ShieldBan size={25} />
          <div>
            <p>Blocked Users</p>
            <h2>{blockedCount}</h2>
          </div>
        </div>

        <div className="user-stat-card">
          <ShieldCheck size={25} />
          <div>
            <p>Admin Accounts</p>
            <h2>{adminCount}</h2>
          </div>
        </div>

      </div>

      {/* Users Table */}
      <div className="users-table-card">

        <div className="users-toolbar">
          <div>
            <h2>Registered Users</h2>
            <span>{filteredUsers.length} users found</span>
          </div>

          <div className="users-filters">

            <div className="users-search">
              <Search size={18} />

              <input
                type="text"
                placeholder="Search by name or email..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>

            <select
              value={roleFilter}
              onChange={(e) => setRoleFilter(e.target.value)}
            >
              <option value="All">All Roles</option>
              <option value="USER">User</option>
              <option value="ADMIN">Admin</option>
            </select>

          </div>
        </div>

        {loading ? (
          <div className="users-loading">
            Loading users...
          </div>
        ) : filteredUsers.length === 0 ? (
          <div className="users-empty">
            <Users size={45} />
            <h3>No users found</h3>
            <p>Registered users will appear here.</p>
          </div>
        ) : (

          <div className="users-table-wrapper">
            <table className="users-table">

              <thead>
                <tr>
                  <th>User</th>
                  <th>Email</th>
                  <th>Role</th>
                  <th>Joined Date</th>
                  <th>Status</th>
                  <th>Actions</th>
                </tr>
              </thead>

              <tbody>
                {filteredUsers.map((user) => (
                  <tr key={user.id}>

                    <td>
                      <div className="user-info">
                        <div className="user-avatar">
                          {(user.name || "U").charAt(0).toUpperCase()}
                        </div>

                        <div>
                          <strong>{user.name || "Unknown User"}</strong>
                          <small>ID: #{user.id}</small>
                        </div>
                      </div>
                    </td>

                    <td>{user.email || "N/A"}</td>

                    <td>
                      <span
                        className={`user-role ${String(
                          user.role || "USER"
                        ).toLowerCase()}`}
                      >
                        {user.role || "USER"}
                      </span>
                    </td>

                    <td>{formatDate(user.createdAt)}</td>

                    <td>
                      <span
                        className={`user-status ${
                          user.enabled === false ? "blocked" : "active"
                        }`}
                      >
                        {user.enabled === false ? "Blocked" : "Active"}
                      </span>
                    </td>

                    <td>
                      <div className="user-actions">

                        <button
                          type="button"
                          className="user-view-btn"
                          title="View user"
                          onClick={() => setSelectedUser(user)}
                        >
                          <Eye size={17} />
                        </button>

                        {user.enabled === false ? (
                          <button
                            type="button"
                            className="user-activate-btn"
                            title="Activate user"
                            onClick={() =>
                              updateUserStatus(user.id, true)
                            }
                          >
                            <ShieldCheck size={17} />
                          </button>
                        ) : (
                          <button
                            type="button"
                            className="user-block-btn"
                            title="Block user"
                            onClick={() =>
                              updateUserStatus(user.id, false)
                            }
                            disabled={user.role === "ADMIN"}
                          >
                            <ShieldBan size={17} />
                          </button>
                        )}

                        <button
                          type="button"
                          className="user-delete-btn"
                          title="Delete user"
                          onClick={() => deleteUser(user.id)}
                          disabled={user.role === "ADMIN"}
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

      {/* User Details Modal */}
      {selectedUser && (
        <div
          className="user-modal-overlay"
          onClick={() => setSelectedUser(null)}
        >
          <div
            className="user-modal"
            onClick={(e) => e.stopPropagation()}
          >

            <div className="user-modal-header">
              <div>
                <h2>User Details</h2>
                <p>Account ID: #{selectedUser.id}</p>
              </div>

              <button
                type="button"
                onClick={() => setSelectedUser(null)}
              >
                <X size={22} />
              </button>
            </div>

            <div className="user-modal-content">
              <p>
                <strong>Name:</strong> {selectedUser.name || "N/A"}
              </p>

              <p>
                <strong>Email:</strong> {selectedUser.email || "N/A"}
              </p>

              <p>
                <strong>Role:</strong> {selectedUser.role || "USER"}
              </p>

              <p>
                <strong>Joined:</strong> {formatDate(selectedUser.createdAt)}
              </p>

              <p>
                <strong>Status:</strong>{" "}
                {selectedUser.enabled === false ? "Blocked" : "Active"}
              </p>
            </div>

            <button
              type="button"
              className="user-modal-close"
              onClick={() => setSelectedUser(null)}
            >
              Close
            </button>

          </div>
        </div>
      )}

    </div>
  );
}
