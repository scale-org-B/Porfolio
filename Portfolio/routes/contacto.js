const express = require('express');
const router = express.Router();
const Contacto = require('../models/Contacto');

router.get('/', async (req, res) => {
  try {
    const contactos = await Contacto.findAll();
    res.json(contactos);
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
});

router.get('/:id', async (req, res) => {
  try {
    const c = await Contacto.findByPk(req.params.id);
    if (!c) return res.status(404).json({ error: 'Contacto no encontrado' });
    res.json(c);
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
});

router.post('/', async (req, res) => {
  try {
    const c = await Contacto.create(req.body);
    res.json(c);
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
});

router.put('/:id', async (req, res) => {
  try {
    const [updated] = await Contacto.update(req.body, { where: { id: req.params.id } });
    if (!updated) return res.status(404).json({ error: 'Contacto no encontrado' });
    const c = await Contacto.findByPk(req.params.id);
    res.json(c);
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
});

router.delete('/:id', async (req, res) => {
  try {
    const del = await Contacto.destroy({ where: { id: req.params.id } });
    if (!del) return res.status(404).json({ error: 'Contacto no encontrado' });
    res.json({ mensaje: 'Contacto eliminado' });
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
});

module.exports = router;