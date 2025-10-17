// backend/database.js
const sqlite3 = require('sqlite3').verbose();
const path = require('path');

// Connect to SQLite database (creates file if not exists)
const db = new sqlite3.Database(path.join(__dirname, 'lostfound.db'), (err) => {
  if (err) {
    console.error('Database connection error:', err.message);
  } else {
    console.log('Connected to SQLite database.');
  }
});

// Create items table if it doesn't exist
db.serialize(() => {
  db.run(`CREATE TABLE IF NOT EXISTS items (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    description TEXT,
    location TEXT,
    dateLost TEXT DEFAULT (datetime('now')),
    claimed INTEGER DEFAULT 0,
    postedBy TEXT
  )`);
});

module.exports = db;
