const express = require('express');
const router = express.Router();
const Usuario = require('../models/Usuario');

// GET all usuarios
router.get('/', async (req, res) => {
  try {
    const usuarios = await Usuario.findAll({ attributes: { exclude: ['password'] } });
    res.json(usuarios);
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
});

// GET one usuario
router.get('/:id', async (req, res) => {
  try {
    const u = await Usuario.findByPk(req.params.id, { attributes: { exclude: ['password'] } });
    if (!u) return res.status(404).json({ error: 'Usuario no encontrado' });
    res.json(u);
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
});

// POST create usuario
router.post('/', async (req, res) => {
  try {
    const { nombre, correo, password, biografia, foto } = req.body;
    const hashed = await bcrypt.hash(password, 10);
    const u = await Usuario.create({ nombre, correo, password: hashed, biografia, foto });
    // return without password
    const { password: _, ...result } = u.toJSON();
    res.json(result);
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
});

// PUT update usuario
router.put('/:id', async (req, res) => {
  try {
    const { nombre, correo, password, biografia, foto } = req.body;
    const hashed = password ? await bcrypt.hash(password, 10) : undefined;
    await Usuario.update(
      { nombre, correo, password: hashed || (await Usuario.findByPk(req.params.id)).password, biografia, foto },
      { where: { id: req.params.id } }
    );
    const u = await Usuario.findByPk(req.params.id, { attributes: { exclude: ['password'] } });
    res.json(u);
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
});

// DELETE usuario
router.delete('/:id', async (req, res) => {
  try {
    await Usuario.destroy({ where: { id: req.params.id } });
    res.json({ mensaje: 'Usuario eliminado' });
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
});

module.exports = router;