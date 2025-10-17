// controllers/authController.js
const db = require('../db');

const googleLogin = (req, res) => {
  const { name, email } = req.body;

  db.get('SELECT * FROM users WHERE email = ?', [email], (err, row) => {
    if (err) return res.status(500).json({ message: 'Server error' });

    if (!row) {
      db.run('INSERT INTO users (name, email) VALUES (?, ?)', [name, email], (err) => {
        if (err) return res.status(500).json({ message: 'Server error' });
        res.json({ message: 'Google login successful' });
      });
    } else {
      res.json({ message: 'Google login successful' });
    }
  });
};

module.exports = { googleLogin };
