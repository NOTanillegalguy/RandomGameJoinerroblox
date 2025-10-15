import express from "express";
import fetch from "node-fetch";

const app = express();
const PORT = process.env.PORT || 3000;

app.get("/random", async (req, res) => {
  try {
    // Fetch random popular games from Roblox API
    const response = await fetch(
      "https://games.roblox.com/v1/games/list?sortOrder=Asc&limit=100"
    );
    const data = await response.json();

    if (!data || !data.data || data.data.length === 0) {
      return res.status(500).json({ error: "No games found" });
    }

    // Pick a random game
    const randomGame = data.data[Math.floor(Math.random() * data.data.length)];

    // Send back the placeId
    res.json({ placeId: randomGame.rootPlaceId, name: randomGame.name });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Server error" });
  }
});

app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
