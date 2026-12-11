
import { useState } from "react";

export default function AdminLogin() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = (e) => {
    e.preventDefault();

    // Temporary demo login only
    if (
      email === "admin@gameverse.com" &&
      password === "Admin@123"
    ) {
      alert("Admin login successful!");
      window.location.href = "/admin/dashboard";
    } else {
      alert("Invalid email or password!");
    }
  };

  return (
    <div style={styles.container}>
      <div style={styles.loginBox}>
        <h1 style={styles.logo}>🎮 GAMEVERSE</h1>
        <h2>Admin Login</h2>
        <p>Welcome back! Sign in to manage your store.</p>

        <form onSubmit={handleLogin}>
          <label>Email Address</label>
          <input
            type="email"
            placeholder="Enter admin email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            style={styles.input}
          />

          <label>Password</label>
          <input
            type="password"
            placeholder="Enter password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            style={styles.input}
          />

          <button type="submit" style={styles.button}>
            Login as Admin
          </button>
        </form>
      </div>
    </div>
  );
}

const styles = {
  container: {
    minHeight: "100vh",
    background: "linear-gradient(135deg, #080b16, #17102e)",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    color: "white",
    fontFamily: "Arial",
    padding: "20px"
  },
  loginBox: {
    width: "100%",
    maxWidth: "400px",
    background: "#111827",
    padding: "35px",
    borderRadius: "15px",
    boxShadow: "0 0 25px rgba(0,229,255,0.2)"
  },
  logo: {
    color: "#00e5ff",
    textAlign: "center"
  },
  input: {
    width: "100%",
    boxSizing: "border-box",
    padding: "13px",
    margin: "10px 0 20px",
    background: "#1f2937",
    color: "white",
    border: "1px solid #374151",
    borderRadius: "7px"
  },
  button: {
    width: "100%",
    padding: "14px",
    background: "#00e5ff",
    color: "#080b16",
    border: "none",
    borderRadius: "7px",
    fontWeight: "bold",
    cursor: "pointer"
  }
};
