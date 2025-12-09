const { DataTypes } = require('sequelize');
const banco = require('../Database/database');

const Aluno = banco.define('Aluno', {
    id: {
        type: DataTypes.INTEGER,
        autoIncrement: true,
        allowNull: false,
        primaryKey: true
    },
    nome: {
        type: DataTypes.STRING,
        allowNull: false
    },
    idade: {
        type: DataTypes.INTEGER,
        allowNull: false
    },
    status: {
        type: DataTypes.ENUM('ativo', 'inativo', 'transferido'),
        defaultValue: 'ativo',
        allowNull: false
    },
    sala_id: {
        type: DataTypes.INTEGER,
        allowNull: true,
        references: {
            model: 'Sala',
            key: 'id'
        },
        onUpdate: 'CASCADE',
        onDelete: 'SET NULL'
    }
},
{
    tableName: 'Aluno',
    timestamps: true,
    underscored: true
});

Aluno.sync({ force: false })
    .then(() => {
        console.log('Tabela Aluno criada com sucesso!');
    })
    .catch((error) => {
        console.error('Erro ao criar a tabela Aluno:', error);
    });

module.exports = Aluno;
