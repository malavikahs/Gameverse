
import { useState } from "react";

export default function AddGame() {
  const [game, setGame] = useState({
    title: "",
    description: "",
    price: "",
    category: "",
    platform: "",
    image: "",
    stock: "",
    releaseDate: ""
  });

  const [message, setMessage] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;

    setGame({
      ...game,
      [name]: value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    // Temporary frontend demo only
    const savedGames = JSON.parse(
      localStorage.getItem("gameverseGames") || "[]"
    );

    const newGame = {
      ...game,
      id: Date.now(),
      price: Number(game.price),
      stock: Number(game.stock)
    };

    localStorage.setItem(
      "gameverseGames",
      JSON.stringify([...savedGames, newGame])
    );

    setMessage("Game saved successfully!");

    setGame({
      title: "",
      description: "",
      price: "",
      category: "",
      platform: "",
      image: "",
      stock: "",
      releaseDate: ""
    });
  };

  const handleReset = () => {
    setGame({
      title: "",
      description: "",
      price: "",
      category: "",
      platform: "",
      image: "",
      stock: "",
      releaseDate: ""
    });

    setMessage("");
  };

  return (
    <div style={styles.container}>
      <h1>➕ Add New Game</h1>
      <p>Add a new game to your GameVerse store.</p>

      <form onSubmit={handleSubmit} style={styles.form}>

        <label>Game Title</label>
        <input
          name="title"
          value={game.title}
          onChange={handleChange}
          placeholder="Enter game title"
          required
          style={styles.input}
        />

        <label>Description</label>
        <textarea
          name="description"
          value={game.description}
          onChange={handleChange}
          placeholder="Enter game description"
          required
          style={styles.textarea}
        />

        <label>Price (₹)</label>
        <input
          type="number"
          name="price"
          value={game.price}
          onChange={handleChange}
          placeholder="Enter price"
          min="0"
          required
          style={styles.input}
        />

        <label>Category</label>
        <select
          name="category"
          value={game.category}
          onChange={handleChange}
          required
          style={styles.input}
        >
          <option value="">Select Category</option>
          <option value="Action">Action</option>
          <option value="Adventure">Adventure</option>
          <option value="Racing">Racing</option>
          <option value="Sports">Sports</option>
          <option value="Shooting">Shooting</option>
          <option value="Strategy">Strategy</option>
          <option value="Puzzle">Puzzle</option>
          <option value="Role Playing">Role Playing</option>
        </select>

        <label>Platform</label>
        <select
          name="platform"
          value={game.platform}
          onChange={handleChange}
          required
          style={styles.input}
        >
          <option value="">Select Platform</option>
          <option value="PC">PC</option>
          <option value="PlayStation">PlayStation</option>
          <option value="Xbox">Xbox</option>
          <option value="Nintendo Switch">Nintendo Switch</option>
        </select>

        <label>Game Image URL</label>
        <input
          type="url"
          name="image"
          value={game.image}
          onChange={handleChange}
          placeholder="https://example.com/game.jpg"
          style={styles.input}
        />

        <label>Stock Quantity</label>
        <input
          type="number"
          name="stock"
          value={game.stock}
          onChange={handleChange}
          placeholder="Enter stock quantity"
          min="0"
          required
          style={styles.input}
        />

        <label>Release Date</label>
        <input
          type="date"
          name="releaseDate"
          value={game.releaseDate}
          onChange={handleChange}
          style={styles.input}
        />

        <div style={styles.buttons}>
          <button type="submit" style={styles.saveButton}>
            Save Game
          </button>

          <button
            type="button"
            onClick={handleReset}
            style={styles.resetButton}
          >
            Reset
          </button>
        </div>

        {message && (
          <p style={{ color: "#00e5ff" }}>{message}</p>
        )}
      </form>
    </div>
  );
}

const styles = {
  container: {
    background: "#080b16",
    color: "white",
    minHeight: "100vh",
    padding: "30px",
    fontFamily: "Arial, sans-serif"
  },
  form: {
    maxWidth: "650px",
    background: "#111827",
    padding: "25px",
    borderRadius: "12px",
    display: "flex",
    flexDirection: "column",
    gap: "12px"
  },
  input: {
    padding: "13px",
    background: "#1f2937",
    color: "white",
    border: "1px solid #374151",
    borderRadius: "7px"
  },
  textarea: {
    padding: "13px",
    minHeight: "100px",
    background: "#1f2937",
    color: "white",
    border: "1px solid #374151",
    borderRadius: "7px",
    resize: "vertical"
  },
  buttons: {
    display: "flex",
    gap: "12px",
    marginTop: "15px"
  },
  saveButton: {
    flex: 1,
    padding: "13px",
    background: "#00bcd4",
    color: "#080b16",
    border: "none",
    borderRadius: "7px",
    fontWeight: "bold",
    cursor: "pointer"
  },
  resetButton: {
    flex: 1,
    padding: "13px",
    background: "#374151",
    color: "white",
    border: "none",
    borderRadius: "7px",
    cursor: "pointer"
  }
};
