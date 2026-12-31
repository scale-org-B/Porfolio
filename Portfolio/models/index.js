const Usuario = require('./Usuario');
const Proyecto = require('./Proyecto');
const Contacto = require('./Contacto');
const Herramienta = require('./Herramienta');
const Visita = require('./Visita');
const ProyectoHerramienta = require('./ProyectoHerramienta');

function associate() {
  Usuario.hasMany(Proyecto, { foreignKey: 'usuarioId' });
  Proyecto.belongsTo(Usuario, { foreignKey: 'usuarioId' });
  Usuario.hasMany(Contacto, { foreignKey: 'usuarioId' });
  Contacto.belongsTo(Usuario, { foreignKey: 'usuarioId', allowNull: true });

  Proyecto.belongsToMany(Herramienta, { through: ProyectoHerramienta, foreignKey: 'proyectoId' });
  Herramienta.belongsToMany(Proyecto, { through: ProyectoHerramienta, foreignKey: 'herramientaId' });
}

module.exports = {
  Usuario,
  Proyecto,
  Contacto,
  Herramienta,
  Visita,
  ProyectoHerramienta,
  associate,
};
