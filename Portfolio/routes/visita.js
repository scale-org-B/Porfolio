const express = require('express');
const router = express.Router();
const Visita = require('../models/Visita');

router.post('/', async (req, res) => {
  try {
    await Visita.create({
      ip: req.ip || req.connection.remoteAddress,
      userAgent: req.get('User-Agent'),
      fecha: new Date(),
    });
    res.status(204).send();
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
});

router.get('/stats', async (req, res) => {
  try {
    const total = await Visita.count();
    const hoy = await Visita.count({ where: { fecha: { $gte: new Date(new Date().setHours(0, 0, 0, 0)) } } });
    res.json({ total, hoy });
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
});

module.exports = router;