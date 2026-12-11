
import { NavLink } from "react-router-dom";
import {
  LayoutDashboard,
  Gamepad2,
  ShoppingBag,
  Trophy,
  Library,
  Heart,
  Users,
  Settings,
  X
} from "lucide-react";
import "./Sidebar.css";

export default function Sidebar({ isOpen = true, onClose }) {
  const menuItems = [
    { name: "Dashboard", path: "/dashboard", icon: LayoutDashboard },
    { name: "Explore Games", path: "/games", icon: Gamepad2 },
    { name: "Store", path: "/store", icon: ShoppingBag },
    { name: "Leaderboard", path: "/leaderboard", icon: Trophy },
    { name: "My Library", path: "/library", icon: Library },
    { name: "Wishlist", path: "/wishlist", icon: Heart },
    { name: "Community", path: "/community", icon: Users },
    { name: "Settings", path: "/settings", icon: Settings }
  ];

  return (
    <>
      {isOpen && (
        <div className="sidebar-overlay" onClick={onClose}></div>
      )}

      <aside className={`game-sidebar ${isOpen ? "sidebar-open" : ""}`}>
        <div className="sidebar-header">
          <h2>GAME<span>VERSE</span></h2>

          <button className="sidebar-close" onClick={onClose}>
            <X size={22} />
          </button>
        </div>

        <div className="sidebar-profile">
          <div className="profile-avatar">G</div>
          <div>
            <h4>Gamer Profile</h4>
            <p>Welcome back!</p>
          </div>
        </div>

        <p className="sidebar-heading">MAIN MENU</p>

        <nav className="sidebar-nav">
          {menuItems.map((item) => {
            const Icon = item.icon;

            return (
              <NavLink
                key={item.path}
                to={item.path}
                onClick={onClose}
                className={({ isActive }) =>
                  `sidebar-link ${isActive ? "active" : ""}`
                }
              >
                <Icon size={20} />
                <span>{item.name}</span>
              </NavLink>
            );
          })}
        </nav>

        <div className="sidebar-bottom">
          <div className="sidebar-promo">
            <Gamepad2 size={28} />
            <h4>Level Up!</h4>
            <p>Discover new games and start your adventure.</p>
            <NavLink to="/games" onClick={onClose}>
              Explore Now
            </NavLink>
          </div>

          <p className="sidebar-version">GAMEVERSE v1.0</p>
        </div>
      </aside>
    </>
  );
}
