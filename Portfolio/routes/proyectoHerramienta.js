const express = require('express');
const router = express.Router();
const ProyectoHerramienta = require('../models/ProyectoHerramienta');

router.get('/', async (req, res) => {
  try {
    const list = await ProyectoHerramienta.findAll({
      include: [
        { association: 'proyecto' },
        { association: 'herramienta' },
      ],
    });
    res.json(list);
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
});

// Get tools by proyecto id
router.get('/proyecto/:proyectoId', async (req, res) => {
  try {
    const list = await ProyectoHerramienta.findAll({
      where: { proyectoId: req.params.proyectoId },
      include: [{ association: 'herramienta' }],
    });
    res.json(list);
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
});

router.post('/', async (req, res) => {
  try {
    const ph = await ProyectoHerramienta.create(req.body);
    res.json(ph);
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
});

router.delete('/:id', async (req, res) => {
  try {
    const del = await ProyectoHerramienta.destroy({ where: { id: req.params.id } });
    if (!del) return res.status(404).json({ error: 'Registro no encontrado' });
    res.json({ mensaje: 'Eliminado' });
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
});

module.exports = router;