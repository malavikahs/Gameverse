
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import ManageGames from "./ManageGames";
import AddGame from "./AddGame";

export default function AdminDashboard() {
  const [activeMenu, setActiveMenu] = useState("Dashboard");
  const navigate = useNavigate();

  const menuItems = [
    "Dashboard",
    "Manage Games",
    "Add Game",
    "Categories",
    "Orders",
    "Reviews",
    "Users",
    "Reports"
  ];

  const stats = [
    { title: "Total Games", value: "300+", icon: "🎮" },
    { title: "Total Orders", value: "1,250", icon: "📦" },
    { title: "Total Users", value: "850", icon: "👥" },
    { title: "Total Revenue", value: "₹8,50,000", icon: "💰" }
  ];

  return (
    <div style={styles.container}>
      <aside style={styles.sidebar}>
        <h2 style={styles.logo}>🎮 GAMEVERSE</h2>
        <p style={styles.adminText}>ADMIN PANEL</p>

        {menuItems.map((item) => (
          <button
            key={item}
            onClick={() => setActiveMenu(item)}
            style={{
              ...styles.menuButton,
              background: activeMenu === item ? "#00bcd4" : "transparent",
              color: activeMenu === item ? "#080b16" : "white"
            }}
          >
            {item === "Dashboard" && "📊 "}
            {item === "Manage Games" && "🎮 "}
            {item === "Add Game" && "➕ "}
            {item === "Categories" && "📂 "}
            {item === "Orders" && "📦 "}
            {item === "Reviews" && "⭐ "}
            {item === "Users" && "👥 "}
            {item === "Reports" && "📈 "}
            {item}
          </button>
        ))}

        <button
          style={styles.logout}
          onClick={() => navigate("/")}
        >
          🚪 Logout
        </button>
      </aside>

      <main style={styles.main}>
        <header style={styles.header}>
          <div>
            <h1>{activeMenu}</h1>
            <p>Welcome to GameVerse administration.</p>
          </div>
          <div style={styles.profile}>👤 Administrator</div>
        </header>

        {activeMenu === "Dashboard" && (
          <>
            <h2 style={styles.sectionTitle}>Dashboard Overview</h2>

            <div style={styles.statsGrid}>
              {stats.map((stat) => (
                <div style={styles.statCard} key={stat.title}>
                  <h2>{stat.icon}</h2>
                  <p>{stat.title}</p>
                  <h2 style={styles.statValue}>{stat.value}</h2>
                </div>
              ))}
            </div>

            <div style={styles.panel}>
              <h2>Recent Activity</h2>
              <p>🎮 Welcome to GameVerse Admin Dashboard.</p>
              <p>📦 Manage your gaming store orders.</p>
              <p>⭐ Monitor customer reviews.</p>
              <p>👥 View registered users.</p>
            </div>
          </>
        )}

        {activeMenu === "Manage Games" && <ManageGames />}

        {activeMenu === "Add Game" && <AddGame />}

        {!["Dashboard", "Manage Games", "Add Game"].includes(activeMenu) && (
          <div style={styles.panel}>
            <h2>{activeMenu}</h2>
            <p>This section will be developed next.</p>
          </div>
        )}
      </main>
    </div>
  );
}

const styles = {
  container: {
    display: "flex",
    minHeight: "100vh",
    background: "#080b16",
    color: "white",
    fontFamily: "Arial, sans-serif"
  },
  sidebar: {
    width: "250px",
    minHeight: "100vh",
    background: "#111827",
    padding: "25px 15px",
    display: "flex",
    flexDirection: "column",
    gap: "8px",
    boxSizing: "border-box"
  },
  logo: {
    color: "#00e5ff",
    textAlign: "center",
    fontSize: "23px"
  },
  adminText: {
    textAlign: "center",
    color: "#9ca3af",
    letterSpacing: "3px",
    marginBottom: "30px"
  },
  menuButton: {
    padding: "14px",
    border: "none",
    borderRadius: "7px",
    textAlign: "left",
    cursor: "pointer",
    fontSize: "14px"
  },
  logout: {
    marginTop: "auto",
    padding: "13px",
    background: "#ef4444",
    color: "white",
    border: "none",
    borderRadius: "7px",
    cursor: "pointer"
  },
  main: {
    flex: 1,
    minWidth: 0,
    padding: "30px"
  },
  header: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    flexWrap: "wrap",
    gap: "15px",
    borderBottom: "1px solid #374151",
    paddingBottom: "20px"
  },
  profile: {
    background: "#1f2937",
    padding: "12px 18px",
    borderRadius: "8px"
  },
  sectionTitle: {
    marginTop: "30px"
  },
  statsGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))",
    gap: "20px",
    marginTop: "20px"
  },
  statCard: {
    background: "#111827",
    padding: "22px",
    borderRadius: "12px",
    border: "1px solid #263548"
  },
  statValue: {
    color: "#00e5ff"
  },
  panel: {
    background: "#111827",
    padding: "25px",
    marginTop: "30px",
    borderRadius: "12px",
    border: "1px solid #263548",
    lineHeight: "2"
  }
};
