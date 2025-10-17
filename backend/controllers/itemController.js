// backend/controllers/itemController.js
const db = require('../database');

// Get all items
const getItems = (req, res) => {
  db.all('SELECT * FROM items', [], (err, rows) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(rows);
  });
};

// Add new item
const addItem = (req, res) => {
  const { name, description, location, postedBy } = req.body;
  const sql = 'INSERT INTO items (name, description, location, postedBy) VALUES (?, ?, ?, ?)';
  db.run(sql, [name, description, location, postedBy], function (err) {
    if (err) return res.status(400).json({ error: err.message });
    res.status(201).json({ id: this.lastID, name, description, location, postedBy });
  });
};

// Claim item
const claimItem = (req, res) => {
  const { id } = req.params;
  const sql = 'UPDATE items SET claimed = 1 WHERE id = ?';
  db.run(sql, [id], function (err) {
    if (err) return res.status(400).json({ error: err.message });
    if (this.changes === 0) return res.status(404).json({ message: 'Item not found' });
    res.json({ id: id, claimed: true });
  });
};

module.exports = { getItems, addItem, claimItem };
