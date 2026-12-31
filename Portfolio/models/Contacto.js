const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const Contacto = sequelize.define(
  'Contacto',
  {
    id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
    nombre: { type: DataTypes.STRING },
    correo: { type: DataTypes.STRING },
    asunto: { type: DataTypes.STRING },
    mensaje: { type: DataTypes.TEXT },
    fecha: { type: DataTypes.DATE },
  },
  { timestamps: false, tableName: 'contactos' }
);

Contacto.associate = (models) => {
  Contacto.belongsTo(models.Usuario, { foreignKey: 'usuarioId', allowNull: true });
};

module.exports = Contacto;