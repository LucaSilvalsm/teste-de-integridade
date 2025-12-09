const express = require('express');
const router = express.Router();
const AlunoController = require('../Controller/AlunoController');

// 🔹 ROTAS DE FILTRO POR SALA (precisam vir ANTES das rotas com :id)
router.get('/sala/:sala_id', AlunoController.listarPorSala);                 // GET /alunos/sala/3
router.get('/sala/:sala_id/detalhes', AlunoController.listarDetalhesSala);   // GET /alunos/sala/3/detalhes

// 🔹 ROTAS PRINCIPAIS DE ALUNO (REST)
router.get('/', AlunoController.listar);                         // GET /alunos
router.get('/:id', AlunoController.buscarPorId);                 // GET /alunos/2
router.post('/criar', AlunoController.criar);       
router.post('/criarEmMassa', AlunoController.criarEmMassa);             // POST /alunos/criar
router.put('/:id', AlunoController.atualizar);                   // PUT /alunos/2
router.delete('/:id', AlunoController.deletar);                  // DELETE /alunos/2

module.exports = router;
