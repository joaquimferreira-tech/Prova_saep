import { DataTypes } from 'sequelize';
import sequelize from '../db.js';
import Usuario from './Usuario.js';

const Atividade = sequelize.define('Atividade', {
    id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true
    },
    tipo: {
        type: DataTypes.ENUM('corrida', 'caminhada', 'trilha'),
        allowNull: false
    },
    distancia: {
        type: DataTypes.FLOAT, // Em metros, será convertido no front-end
        allowNull: false
    },
    duracao: {
        type: DataTypes.INTEGER, // Em minutos
        allowNull: false
    },
    calorias: {
        type: DataTypes.INTEGER,
        allowNull: false
    }
}, {
    timestamps: true, // Cria automaticamente createdAt (data_criacao)
});

// Relacionamentos
Usuario.hasMany(Atividade, { foreignKey: 'usuario_id' });
Atividade.belongsTo(Usuario, { foreignKey: 'usuario_id' });

export default Atividade;