const { DataTypes } = require('sequelize');
const banco = require('../Database/database');

const Sala = banco.define('Sala', {
    id: {
        type: DataTypes.INTEGER,
        autoIncrement: true,   // CORRIGIDO
        allowNull: false,
        primaryKey: true
    },
    identificador: {
        type: DataTypes.STRING,
        allowNull: false,
        unique: true
    },
    capacidade: {
        type: DataTypes.INTEGER,
        allowNull: true
    },
    ativo: {
        type: DataTypes.BOOLEAN,
        defaultValue: true
    }
}, {
    tableName: 'Sala',  // CORRETO
    timestamps: true,   // createdAt / updatedAt automáticos
    underscored: true   // usa created_at ao invés de createdAt
});


Sala.sync({ force: false })
    .then(() => {
        console.log('Tabela Aluno criada com sucesso!');
    })
    .catch((error) => {
        console.error('Erro ao criar a tabela Aluno:', error);
    });

module.exports = Sala;
