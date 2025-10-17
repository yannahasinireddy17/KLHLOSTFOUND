import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import sqlite3 from "sqlite3";
import { open } from "sqlite";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5001;

// Middleware
app.use(cors());
app.use(express.json());

// Database connection
const dbPromise = open({
  filename: process.env.DATABASE_PATH || "./lostfound.db",
  driver: sqlite3.Database
});

// Initialize database
(async () => {
  const db = await dbPromise;
  await db.exec(`
    CREATE TABLE IF NOT EXISTS items (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      type TEXT,
      name TEXT,
      item TEXT,
      description TEXT,
      location TEXT,
      email TEXT,
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    )
  `);
  console.log("✅ SQLite database initialized successfully");
})();

// Routes
app.get("/api/items", async (req, res) => {
  try {
    const db = await dbPromise;
    const items = await db.all("SELECT * FROM items ORDER BY created_at DESC");
    res.json(items);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Database error" });
  }
});

app.post("/api/items", async (req, res) => {
  try {
    const { type, name, item, description, location, email } = req.body;
    if (!type || !name || !item || !description || !location || !email)
      return res.status(400).json({ error: "All fields are required" });

    const db = await dbPromise;
    await db.run(
      "INSERT INTO items (type, name, item, description, location, email) VALUES (?, ?, ?, ?, ?, ?)",
      [type, name, item, description, location, email]
    );

    res.status(201).json({ message: "Item submitted successfully" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Database insert error" });
  }
});

// Default route
app.get("/", (req, res) => {
  res.send("✅ Lost & Found backend is running successfully!");
});

// Start server
app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
});
