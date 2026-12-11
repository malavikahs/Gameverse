
import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { Save, ArrowLeft } from "lucide-react";
import "./EditGame.css";

export default function EditGame() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const [game, setGame] = useState({
    title: "",
    description: "",
    genre: "",
    platform: "",
    price: "",
    originalPrice: "",
    image: "",
    rating: "",
    releaseYear: "",
    developer: ""
  });

  const token = localStorage.getItem("token");

  useEffect(() => {
    const fetchGame = async () => {
      try {
        const response = await fetch(
          `http://localhost:8080/api/admin/games/${id}`,
          {
            headers: {
              Authorization: `Bearer ${token}`
            }
          }
        );

        if (!response.ok) {
          throw new Error("Unable to load game details.");
        }

        const data = await response.json();

        setGame({
          title: data.title || "",
          description: data.description || "",
          genre: data.genre || "",
          platform: data.platform || "",
          price: data.price ?? "",
          originalPrice: data.originalPrice ?? "",
          image: data.image || "",
          rating: data.rating ?? "",
          releaseYear: data.releaseYear ?? "",
          developer: data.developer || ""
        });
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchGame();
  }, [id, token]);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setGame((previous) => ({
      ...previous,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    setError("");
    setSuccess("");

    try {
      const updatedGame = {
        ...game,
        price: Number(game.price),
        originalPrice: Number(game.originalPrice),
        rating: Number(game.rating),
        releaseYear: Number(game.releaseYear)
      };

      const response = await fetch(
        `http://localhost:8080/api/admin/games/${id}`,
        {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`
          },
          body: JSON.stringify(updatedGame)
        }
      );

      if (!response.ok) {
        throw new Error("Failed to update game.");
      }

      setSuccess("Game updated successfully!");

      setTimeout(() => {
        navigate("/admin/games");
      }, 1000);
    } catch (err) {
      setError(err.message);
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return <div className="edit-game-loading">Loading game details...</div>;
  }

  return (
    <div className="edit-game-page">
      <div className="edit-game-header">
        <div>
          <h1>Edit Game</h1>
          <p>Update game information in GameVerse.</p>
        </div>

        <button
          className="edit-back-btn"
          onClick={() => navigate("/admin/games")}
          type="button"
        >
          <ArrowLeft size={18} />
          Back
        </button>
      </div>

      {error && <div className="edit-error">{error}</div>}
      {success && <div className="edit-success">{success}</div>}

      <form className="edit-game-form" onSubmit={handleSubmit}>
        <div className="edit-form-grid">
          <div className="edit-form-group">
            <label>Game Title</label>
            <input
              name="title"
              value={game.title}
              onChange={handleChange}
              placeholder="Enter game title"
              required
            />
          </div>

          <div className="edit-form-group">
            <label>Genre</label>
            <input
              name="genre"
              value={game.genre}
              onChange={handleChange}
              placeholder="Action, Adventure, Racing"
              required
            />
          </div>

          <div className="edit-form-group">
            <label>Platform</label>
            <input
              name="platform"
              value={game.platform}
              onChange={handleChange}
              placeholder="PC, PlayStation, Xbox"
              required
            />
          </div>

          <div className="edit-form-group">
            <label>Developer</label>
            <input
              name="developer"
              value={game.developer}
              onChange={handleChange}
              placeholder="Developer name"
            />
          </div>

          <div className="edit-form-group">
            <label>Price</label>
            <input
              type="number"
              min="0"
              step="0.01"
              name="price"
              value={game.price}
              onChange={handleChange}
              required
            />
          </div>

          <div className="edit-form-group">
            <label>Original Price</label>
            <input
              type="number"
              min="0"
              step="0.01"
              name="originalPrice"
              value={game.originalPrice}
              onChange={handleChange}
            />
          </div>

          <div className="edit-form-group">
            <label>Rating</label>
            <input
              type="number"
              min="0"
              max="10"
              step="0.1"
              name="rating"
              value={game.rating}
              onChange={handleChange}
            />
          </div>

          <div className="edit-form-group">
            <label>Release Year</label>
            <input
              type="number"
              min="1970"
              max="2100"
              name="releaseYear"
              value={game.releaseYear}
              onChange={handleChange}
            />
          </div>

          <div className="edit-form-group full-width">
            <label>Game Image URL</label>
            <input
              name="image"
              value={game.image}
              onChange={handleChange}
              placeholder="Enter image URL"
            />
          </div>

          <div className="edit-form-group full-width">
            <label>Description</label>
            <textarea
              name="description"
              value={game.description}
              onChange={handleChange}
              rows="5"
              placeholder="Enter game description"
            />
          </div>
        </div>

        <div className="edit-form-actions">
          <button
            type="button"
            className="edit-cancel-btn"
            onClick={() => navigate("/admin/games")}
          >
            Cancel
          </button>

          <button
            type="submit"
            className="edit-save-btn"
            disabled={saving}
          >
            <Save size={18} />
            {saving ? "Updating..." : "Update Game"}
          </button>
        </div>
      </form>
    </div>
  );
}
