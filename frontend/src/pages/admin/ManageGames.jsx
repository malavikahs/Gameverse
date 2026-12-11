
import { useEffect, useState } from "react";
import gameService from "../../services/gameService";

export default function ManageGames() {
  const [games, setGames] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const loadGames = async () => {
    try {
      setLoading(true);
      const response = await gameService.getAllGames();
      setGames(Array.isArray(response) ? response : []);
      setError("");
    } catch (err) {
      setError("Unable to load games. Check whether the backend is running.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadGames();
  }, []);

  const filteredGames = games.filter((game) =>
    (game.title || "").toLowerCase().includes(search.toLowerCase())
  );

  const deleteGame = (id) => {
    alert("Delete API is not connected yet. Game ID: " + id);
  };

  return (
    <div style={styles.container}>
      <div style={styles.header}>
        <div>
          <h1>Manage Games 🎮</h1>
          <p>View and manage your GameVerse store games.</p>
        </div>
        <button
          style={styles.refreshButton}
          onClick={loadGames}
        >
          Refresh
        </button>
      </div>

      <input
        type="text"
        placeholder="Search games by title..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        style={styles.search}
      />

      <h3>Total Games: {games.length}</h3>

      {loading && <p>Loading games...</p>}
      {error && <p style={{ color: "#ff6464" }}>{error}</p>}

      {!loading && !error && (
        <div style={styles.grid}>
          {filteredGames.map((game) => (
            <div key={game.id} style={styles.card}>
              <img
                src={game.image}
                alt={game.title}
                style={styles.image}
              />

              <h3>{game.title}</h3>
              <p>Price: ₹{game.price}</p>

              <div style={styles.actions}>
                <button
                  style={styles.editButton}
                  onClick={() =>
                    alert("Edit feature will be connected next.")
                  }
                >
                  Edit
                </button>

                <button
                  style={styles.deleteButton}
                  onClick={() => deleteGame(game.id)}
                >
                  Delete
                </button>
              </div>
            </div>
          ))}

          {filteredGames.length === 0 && (
            <p>No games found.</p>
          )}
        </div>
      )}
    </div>
  );
}

const styles = {
  container: {
    minHeight: "100vh",
    background: "#080b16",
    color: "white",
    padding: "30px",
    fontFamily: "Arial, sans-serif"
  },
  header: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    flexWrap: "wrap",
    gap: "15px"
  },
  refreshButton: {
    padding: "12px 20px",
    background: "#00bcd4",
    border: "none",
    borderRadius: "7px",
    cursor: "pointer"
  },
  search: {
    width: "100%",
    maxWidth: "400px",
    padding: "13px",
    marginTop: "20px",
    background: "#1f2937",
    color: "white",
    border: "1px solid #374151",
    borderRadius: "7px",
    boxSizing: "border-box"
  },
  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
    gap: "20px",
    marginTop: "25px"
  },
  card: {
    background: "#111827",
    padding: "15px",
    borderRadius: "12px",
    border: "1px solid #263548"
  },
  image: {
    width: "100%",
    height: "160px",
    objectFit: "cover",
    borderRadius: "8px"
  },
  actions: {
    display: "flex",
    gap: "10px",
    marginTop: "15px"
  },
  editButton: {
    flex: 1,
    padding: "10px",
    background: "#2563eb",
    color: "white",
    border: "none",
    borderRadius: "6px",
    cursor: "pointer"
  },
  deleteButton: {
    flex: 1,
    padding: "10px",
    background: "#dc2626",
    color: "white",
    border: "none",
    borderRadius: "6px",
    cursor: "pointer"
  }
};
