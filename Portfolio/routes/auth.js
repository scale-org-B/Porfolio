const express = require('express');
const router = express.Router();
const Usuario = require('../models/Usuario');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');

router.post('/login', async (req, res) => {
  const { correo, password } = req.body;
  try {
    const usuario = await Usuario.findOne({ where: { correo } });
    if (!usuario) return res.status(401).json({ error: 'Usuario no encontrado' });
    const match = await bcrypt.compare(password, usuario.password);
    if (!match) return res.status(401).json({ error: 'Password incorrecto' });
    const token = jwt.sign({ correo }, process.env.JWT_SECRET || 'secret', { expiresIn: '24h' });
    return res.json({ token, correo: usuario.correo, role: 'ADMIN' });
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
});

module.exports = router;
