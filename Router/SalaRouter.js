const express = require('express');
const router = express.Router();
const SalaController = require('../Controller/SalaController');

router.get('/', SalaController.listar);
router.get('/ativas', SalaController.listarAtivas);
router.get('/:id', SalaController.buscarPorId);
router.post('/criar', SalaController.criar);
router.put('/:id', SalaController.atualizar);
router.delete('/:id', SalaController.deletar);

router.get('/:id/alunos', SalaController.listarAlunos);
router.get('/:id/alunos/ativos', SalaController.listarAlunosAtivos);

module.exports = router;
