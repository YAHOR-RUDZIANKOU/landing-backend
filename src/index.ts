import express from "express";
import { pool } from "./db/index.js";

const app = express();
const PORT = 4000;

app.use(express.json());

app.get("/doors", async (req, res) => {
  try {
    const result = await pool.query("SELECT * FROM doors");
    res.json(result.rows);
  } catch (error) {
    res.status(500).json({
      message: "Failed to get doors",
    });
  }
});

app.get("/doors/:slug", async (req, res) => {
  try {
    const { rows } = await pool.query("SELECT * FROM doors WHERE slug = $1", [req.params.slug]);
    const door = rows[0];

    if (!door) {
      res.status(404).json({ message: "Door not found" });
      return;
    }

    res.json(door);
  } catch (error) {
    console.error("Failed to get door", error);
    res.status(500).json({ message: "Failed to get door" });
  }
});

app.listen(PORT, () => {
  console.log(`Server started on port ${PORT}`);
});
