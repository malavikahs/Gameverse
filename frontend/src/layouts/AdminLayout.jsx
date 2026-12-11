
import { useState } from "react";
import { Outlet, NavLink, useNavigate } from "react-router-dom";
import {
  LayoutDashboard,
  Gamepad2,
  Users,
  ShoppingBag,
  MessageSquare,
  BarChart3,
  Settings,
  LogOut,
  Menu,
  X,
  ShieldCheck
} from "lucide-react";

import useAuth from "../hooks/useAuth";
import "./AdminLayout.css";

export default function AdminLayout() {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const menuItems = [
    {
      name: "Dashboard",
      path: "/admin/dashboard",
      icon: LayoutDashboard
    },
    {
      name: "Manage Games",
      path: "/admin/games",
      icon: Gamepad2
    },
    {
      name: "Manage Users",
      path: "/admin/users",
      icon: Users
    },
    {
      name: "Orders",
      path: "/admin/orders",
      icon: ShoppingBag
    },
    {
      name: "Reviews",
      path: "/admin/reviews",
      icon: MessageSquare
    },
    {
      name: "Analytics",
      path: "/admin/analytics",
      icon: BarChart3
    },
    {
      name: "Settings",
      path: "/admin/settings",
      icon: Settings
    }
  ];

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <div className="admin-layout">

      {sidebarOpen && (
        <div
          className="admin-overlay"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Admin Sidebar */}
      <aside
        className={`admin-sidebar ${
          sidebarOpen ? "admin-sidebar-open" : ""
        }`}
      >
        <div className="admin-logo">
          <h2>GAME<span>VERSE</span></h2>

          <button
            className="admin-close"
            onClick={() => setSidebarOpen(false)}
          >
            <X />
          </button>
        </div>

        <div className="admin-profile">
          <div className="admin-avatar">
            <ShieldCheck size={25} />
          </div>

          <div>
            <h4>{user?.username || user?.name || "Administrator"}</h4>
            <p>Administrator</p>
          </div>
        </div>

        <p className="admin-menu-title">ADMIN MENU</p>

        <nav className="admin-navigation">
          {menuItems.map((item) => {
            const Icon = item.icon;

            return (
              <NavLink
                key={item.path}
                to={item.path}
                end={item.path === "/admin/dashboard"}
                className={({ isActive }) =>
                  `admin-nav-link ${isActive ? "active" : ""}`
                }
                onClick={() => setSidebarOpen(false)}
              >
                <Icon size={20} />
                <span>{item.name}</span>
              </NavLink>
            );
          })}
        </nav>

        <button
          className="admin-logout"
          onClick={handleLogout}
        >
          <LogOut size={20} />
          <span>Logout</span>
        </button>
      </aside>

      {/* Admin Main Content */}
      <main className="admin-main">

        <header className="admin-header">
          <button
            className="admin-menu-toggle"
            onClick={() => setSidebarOpen(true)}
          >
            <Menu size={24} />
          </button>

          <div>
            <h3>Admin Panel</h3>
            <p>Manage your GameVerse platform</p>
          </div>

          <div className="admin-header-right">
            <span>Admin</span>
            <ShieldCheck size={25} />
          </div>
        </header>

        <section className="admin-content">
          <Outlet />
        </section>

      </main>
    </div>
  );
}
