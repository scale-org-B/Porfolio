const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const sequelize = require('./config/database');
const {
  Proyecto,
  Contacto,
  Herramienta,
  Visita,
  ProyectoHerramienta,
  Usuario,
} = require('./models');

const app = express();
const PORT = process.env.PORT || 8081;

app.use(cors());
app.use(express.json());

async function initDB() {
  try {
    await sequelize.authenticate();
    console.log('DB connection established');
  } catch (err) {
    console.error('DB connection error:', err.message);
  }
}

app.use('/api/autenticacion', require('./routes/auth'));
app.use('/api/proyectos', require('./routes/proyecto'));
app.use('/api/usuarios', require('./routes/usuario'));
app.use('/api/contactos', require('./routes/contacto'));
app.use('/api/herramientas', require('./routes/herramienta'));
app.use('/api/proyecto-herramientas', require('./routes/proyectoHerramienta'));
app.use('/api/visitas', require('./routes/visita'));

app.get('/health', (req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

app.use((err, req, res) => {
  console.error(err.stack);
  res.status(500).json({ error: 'Internal Server Error' });
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});

initDB();

module.exports = app;