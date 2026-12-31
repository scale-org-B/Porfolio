const express = require('express');
const router = express.Router();
const Herramienta = require('../models/Herramienta');

router.get('/', async (req, res) => {
  try {
    const hs = await Herramienta.findAll();
    res.json(hs);
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
});

router.get('/:id', async (req, res) => {
  try {
    const h = await Herramienta.findByPk(req.params.id);
    if (!h) return res.status(404).json({ error: 'Herramienta no encontrada' });
    res.json(h);
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
});

router.post('/', async (req, res) => {
  try {
    const h = await Herramienta.create(req.body);
    res.json(h);
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
});

router.put('/:id', async (req, res) => {
  try {
    const [updated] = await Herramienta.update(req.body, { where: { id: req.params.id } });
    if (!updated) return res.status(404).json({ error: 'Herramienta no encontrada' });
    const h = await Herramienta.findByPk(req.params.id);
    res.json(h);
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
});

router.delete('/:id', async (req, res) => {
  try {
    const del = await Herramienta.destroy({ where: { id: req.params.id } });
    if (!del) return res.status(404).json({ error: 'Herramienta no encontrada' });
    res.json({ mensaje: 'Herramienta eliminada' });
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
});

module.exports = router;