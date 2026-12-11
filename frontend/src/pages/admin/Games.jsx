
import { useEffect, useState } from "react";
import gameService from "../../services/gameService";

export default function Games() {
  const [games, setGames] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchGames = async () => {
      try {
        const response = await gameService.getAllGames();
    setGames(response);
      } catch (err) {
        setError("Unable to load games. Please check your backend.");
      } finally {
        setLoading(false);
      }
    };

    fetchGames();
  }, []);

  if (loading) {
    return <h2>Loading games...</h2>;
  }

  if (error) {
    return <h2>{error}</h2>;
  }

  return (
    <div style={{ padding: "30px" }}>
      <h1>GameVerse - All Games</h1>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
          gap: "20px"
        }}
      >
        {games.map((game) => (
          <div
            key={game.id}
            style={{
              border: "1px solid #ddd",
              borderRadius: "10px",
              padding: "15px"
            }}
          >
            <img
              src={game.image}
              alt={game.title}
              style={{
                width: "100%",
                height: "180px",
                objectFit: "cover"
              }}
            />

            <h2>{game.title}</h2>
            <p>Price: ₹{game.price}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
