import { DataTypes } from 'sequelize';
import sequelize from '../db.js';
import Usuario from './Usuario.js';
import Atividade from './Atividade.js';

const Comentario = sequelize.define('Comentario', {
    id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
    texto: { type: DataTypes.STRING, allowNull: false }
});

Usuario.hasMany(Comentario, { foreignKey: 'usuario_id' });
Atividade.hasMany(Comentario, { foreignKey: 'atividade_id' });
Comentario.belongsTo(Usuario, { foreignKey: 'usuario_id' });
Comentario.belongsTo(Atividade, { foreignKey: 'atividade_id' });

export default Comentario;