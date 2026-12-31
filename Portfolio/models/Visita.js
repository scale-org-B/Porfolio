const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const Visita = sequelize.define(
  'Visita',
  {
    id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
    fecha: { type: DataTypes.DATE },
    ip: { type: DataTypes.STRING },
    userAgent: { type: DataTypes.TEXT },
  },
  { timestamps: false, tableName: 'visitas' }
);

module.exports = Visita;