import { DataTypes } from 'sequelize';
import sequelize from '../db.js';
import Usuario from './Usuario.js';
import Atividade from './Atividade.js';

const Curtida = sequelize.define('Curtida', {
    id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true }
});

Usuario.hasMany(Curtida, { foreignKey: 'usuario_id' });
Atividade.hasMany(Curtida, { foreignKey: 'atividade_id' });
Curtida.belongsTo(Usuario, { foreignKey: 'usuario_id' });
Curtida.belongsTo(Atividade, { foreignKey: 'atividade_id' });

export default Curtida;