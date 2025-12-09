const { Sequelize } = require('sequelize');

const conectar = new Sequelize('TCC', 'postgres', '102030', {
    host: 'localhost',
    dialect: 'postgres',
    port: 5432,
    logging: false // opcional, remove logs do Sequelize
});

module.exports = conectar;
