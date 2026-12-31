const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const Usuario = sequelize.define(
  'Usuario',
  {
    id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
    nombre: { type: DataTypes.STRING },
    correo: { type: DataTypes.STRING, unique: true },
    password: { type: DataTypes.STRING },
    biografia: { type: DataTypes.TEXT },
    foto: { type: DataTypes.STRING },
    fechaCreacion: { type: DataTypes.DATE, defaultValue: DataTypes.NOW },
  },
  { timestamps: false, tableName: 'usuarios' }
);

module.exports = Usuario;
