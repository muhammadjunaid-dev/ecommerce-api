const express = require('express');
const bcrypt = require('bcryptjs');
const { pool } = require('./db');

const app = express();
app.use(express.json());

// POST /users -> register a new user
app.post('/users', async (req, res) => {
  const { name, email, password } = req.body;

  if (!name || !email || !password) {
    return res.status(400).json({ error: 'name, email and password are required' });
  }

  try {
    const passwordHash = await bcrypt.hash(password, 10);

    const result = await pool.query(
      'INSERT INTO users (name, email, password_hash) VALUES ($1, $2, $3) RETURNING id, name, email',
      [name, email, passwordHash]
    );

    res.status(201).json(result.rows[0]);
  } catch (err) {
    // 23505 = unique violation in PostgreSQL (email already used)
    if (err.code === '23505') {
      return res.status(409).json({ error: 'email already registered' });
    }
    res.status(500).json({ error: 'server error' });
  }
});

module.exports = app;
