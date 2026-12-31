const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const ProyectoHerramienta = sequelize.define(
  'ProyectoHerramienta',
  {
    id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
  },
  { timestamps: false, tableName: 'proyecto_herramientas' }
);

ProyectoHerramienta.associate = (models) => {
  models.Proyecto.belongsToMany(models.Herramienta, {
    through: ProyectoHerramienta,
    foreignKey: 'proyectoId',
    otherKey: 'herramientaId',
  });
  models.Herramienta.belongsToMany(models.Proyecto, {
    through: ProyectoHerramienta,
    foreignKey: 'herramientaId',
    otherKey: 'proyectoId',
  });
};

module.exports = ProyectoHerramienta;