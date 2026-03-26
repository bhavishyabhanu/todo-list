const express = require('express');
const mysql = require('mysql2');

const app = express();
app.use(express.json());

const PORT = 3000;

// 🔌 MySQL connection
const db = mysql.createConnection({
  host: 'localhost',
  user: 'root',
  password: 'Bhavishya@2005',
  database: 'testdb'
});

db.connect((err) => {
  if (err) {
    console.log('DB connection failed:', err);
  } else {
    console.log('Connected to MySQL ✅');
  }
});

// ✅ GET API
app.get('/users', (req, res) => {
  db.query('SELECT * FROM users', (err, results) => {
    if (err) {
      console.log("GET ERROR:", err);
      return res.status(500).json({ error: err.message });
    }
    res.json(results);
  });
});

// ✅ POST API
app.post('/users2', (req, res) => {
  const { name, email, age } = req.body;

  console.log("BODY:", req.body); // 👈 correct logging

  // 🛑 Basic validation
  if (!name || !email) {
    return res.status(400).json({
      message: "Name and email are required"
    });
  }

  const sql = 'INSERT INTO users (name, email, age) VALUES (?, ?, ?)';

  db.query(sql, [name, email, age], (err, result) => {
    console.log("ERROR:", err);
    console.log("RESULT:", result);

    if (err) {
      return res.status(500).json({ error: err.message });
    }

    res.status(201).json({
      message: 'User added successfully',
      ghvjhv: result.insertId
    });
  });
});

// 🚀 START SERVER (IMPORTANT)
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});