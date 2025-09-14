
// routes/auth.js
const express = require('express');
const bcrypt = require('bcrypt');
const db = require('../db');
const router = express.Router();

// Registro de usuario
router.post('/register', (req, res) => {
  const { username, password } = req.body;
  if (!username || !password) {
    return res.status(400).json({ error: 'Usuario y contraseña requeridos' });
  }
  const hashedPassword = bcrypt.hashSync(password, 10);
  const query = 'INSERT INTO users (username, password) VALUES (?, ?)';
  db.run(query, [username, hashedPassword], function (err) {
    if (err) {
      return res.status(400).json({ error: 'Usuario ya existe o error en el registro' });
    }
    res.json({ message: 'Usuario registrado exitosamente' });
  });
});

// Login de usuario
router.post('/login', (req, res) => {
  const { username, password } = req.body;
  if (!username || !password) {
    return res.status(400).json({ error: 'Usuario y contraseña requeridos' });
  }
  const query = 'SELECT * FROM users WHERE username = ?';
  db.get(query, [username], (err, row) => {
    if (err || !row) {
      return res.status(401).json({ error: 'Autenticación fallida' });
    }
    const validPassword = bcrypt.compareSync(password, row.password);
    if (!validPassword) {
      return res.status(401).json({ error: 'Autenticación fallida' });
    }
    res.json({ message: 'Autenticación satisfactoria' });
  });
});

module.exports = router;
