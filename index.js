const express = require('express');
const app = express();

// Middleware para JSON
app.use(express.json());

// Conexão com o banco
const conectar = require('./Database/database');

// Models
const Sala = require('./Model/Sala');
const Aluno = require('./Model/Aluno');

// Associações
Sala.hasMany(Aluno, { foreignKey: 'sala_id' });
Aluno.belongsTo(Sala, { foreignKey: 'sala_id' });

// Rotas
const AlunoRouter = require('./Router/AlunoRouter');
const SalaRouter = require('./Router/SalaRouter');

app.use('/alunos', AlunoRouter);
app.use('/salas', SalaRouter);

// Sincronizar BD
conectar.sync()
    .then(() => {
        console.log('Banco de dados sincronizado');
    })
    .catch((error) => {
        console.error('Erro ao sincronizar o banco:', error);
    });

// Iniciar servidor
app.listen(8000, () => {
    console.log('Servidor rodando na porta 8000');
});
