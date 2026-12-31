const express = require('express');
const router = express.Router();
const Proyecto = require('../models/Proyecto');

router.get('/', async (req, res) => {
  try {
    const proyectos = await Proyecto.findAll();
    res.json(proyectos);
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
});

router.get('/:id', async (req, res) => {
  try {
    const p = await Proyecto.findByPk(req.params.id);
    if (!p) return res.status(404).json({ error: 'Proyecto no encontrado' });
    res.json(p);
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
});

router.post('/', async (req, res) => {
  try {
    const p = await Proyecto.create(req.body);
    res.json(p);
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
});

router.put('/:id', async (req, res) => {
  try {
    const [updated] = await Proyecto.update(req.body, { where: { id: req.params.id } });
    if (!updated) return res.status(404).json({ error: 'Proyecto no encontrado' });
    const p = await Proyecto.findByPk(req.params.id);
    res.json(p);
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
});

router.delete('/:id', async (req, res) => {
  try {
    const del = await Proyecto.destroy({ where: { id: req.params.id } });
    if (!del) return res.status(404).json({ error: 'Proyecto no encontrado' });
    res.json({ mensaje: 'Proyecto eliminado' });
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
});

module.exports = router;