const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const Proyecto = sequelize.define(
  'Proyecto',
  {
    id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
    titulo: { type: DataTypes.STRING },
    descripcion: { type: DataTypes.TEXT },
    enlace: { type: DataTypes.STRING },
    fecha: { type: DataTypes.DATEONLY },
    imagen: { type: DataTypes.STRING },
  },
  { timestamps: false, tableName: 'proyectos' }
);

Proyecto.associate = (models) => {
  Proyecto.belongsTo(models.Usuario, { foreignKey: 'usuarioId' });
};

module.exports = Proyecto;
