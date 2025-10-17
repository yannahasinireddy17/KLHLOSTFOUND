import express from "express";
const router = express.Router();

// GET all items
router.get("/", async (req, res) => {
  try {
    const db = await req.dbPromise;
    const items = await db.all("SELECT * FROM items ORDER BY created_at DESC");
    res.json(items);
  } catch (err) {
    console.error("Error fetching items:", err);
    res.status(500).json({ error: "Failed to fetch items" });
  }
});

// POST new item
router.post("/", async (req, res) => {
  try {
    const { type, name, item, description, location, email } = req.body;
    const db = await req.dbPromise;

    if (!type || !name || !item || !description || !location || !email) {
      return res.status(400).json({ error: "All fields are required" });
    }

    await db.run(
      `INSERT INTO items (type, name, item, description, location, email)
       VALUES (?, ?, ?, ?, ?, ?)`,
      [type, name, item, description, location, email]
    );

    res.status(201).json({ message: "Item added successfully!" });
  } catch (err) {
    console.error("Error adding item:", err);
    res.status(500).json({ error: "Failed to add item" });
  }
});

export default router;
