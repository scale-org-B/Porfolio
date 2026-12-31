const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const Herramienta = sequelize.define(
  'Herramienta',
  {
    id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
    nombre: { type: DataTypes.STRING },
    descripcion: { type: DataTypes.TEXT },
    icono: { type: DataTypes.STRING },
  },
  { timestamps: false, tableName: 'herramientas' }
);

module.exports = Herramienta;