const Sala = require('../Model/Sala');
const Aluno = require('../Model/Aluno');

module.exports = {

    // LISTAR TODAS AS SALAS
    async listar(req, res) {
        try {
            const salas = await Sala.findAll();

            return res.status(200).json(salas);

        } catch (erro) {
            return res.status(500).json({ erro: "Erro ao listar salas", detalhe: erro.message });
        }
    },

    // LISTAR SOMENTE SALAS ATIVAS
    async listarAtivas(req, res) {
        try {
            const salas = await Sala.findAll({
                where: { ativo: true }
            });

            return res.status(200).json(salas);

        } catch (erro) {
            return res.status(500).json({ erro: "Erro ao listar salas ativas", detalhe: erro.message });
        }
    },

    // BUSCAR SALA POR ID
    async buscarPorId(req, res) {
        try {
            const sala = await Sala.findByPk(req.params.id);

            if (!sala) {
                return res.status(404).json({ mensagem: "Sala não encontrada." });
            }

            return res.status(200).json(sala);

        } catch (erro) {
            return res.status(500).json({ erro: "Erro ao buscar sala", detalhe: erro.message });
        }
    },

    // CRIAR NOVA SALA
    async criar(req, res) {
        try {
            const { identificador, capacidade, ativo } = req.body;

            const novaSala = await Sala.create({
                identificador,
                capacidade,
                ativo
            });

            return res.status(201).json(novaSala);

        } catch (erro) {
            return res.status(500).json({ erro: "Erro ao criar sala", detalhe: erro.message });
        }
    },

    // ATUALIZAR SALA
    async atualizar(req, res) {
        try {
            const { id } = req.params;

            const sala = await Sala.findByPk(id);

            if (!sala) {
                return res.status(404).json({ mensagem: "Sala não encontrada." });
            }

            await sala.update(req.body);

            return res.status(200).json({ mensagem: "Sala atualizada com sucesso!", sala });

        } catch (erro) {
            return res.status(500).json({ erro: "Erro ao atualizar sala", detalhe: erro.message });
        }
    },

    // DELETAR SALA
    async deletar(req, res) {
        try {
            const { id } = req.params;

            const sala = await Sala.findByPk(id);

            if (!sala) {
                return res.status(404).json({ mensagem: "Sala não encontrada." });
            }

            await sala.destroy();

            return res.status(200).json({ mensagem: "Sala removida com sucesso!" });

        } catch (erro) {
            return res.status(500).json({ erro: "Erro ao deletar sala", detalhe: erro.message });
        }
    },

    // LISTAR ALUNOS DA SALA — CONTAGEM TOTAL (ex: 30 alunos)
    async listarAlunos(req, res) {
        try {
            const { id } = req.params;

            const sala = await Sala.findByPk(id);

            if (!sala) {
                return res.status(404).json({ mensagem: "Sala não encontrada." });
            }

            const alunos = await Aluno.findAll({
                where: { sala_id: id }
            });

            return res.status(200).json({
                sala: sala.identificador,
                total_alunos: alunos.length,
                alunos
            });

        } catch (erro) {
            return res.status(500).json({ erro: "Erro ao listar alunos da sala", detalhe: erro.message });
        }
    },

    // LISTAR ALUNOS ATIVOS — CONTAGEM DETALHADA (ex: 28 alunos)
    async listarAlunosAtivos(req, res) {
        try {
            const { id } = req.params;

            const sala = await Sala.findByPk(id);

            if (!sala) {
                return res.status(404).json({ mensagem: "Sala não encontrada." });
            }

            const alunos = await Aluno.findAll({
                where: {
                    sala_id: id,
                    status: 'ativo'
                }
            });

            return res.status(200).json({
                sala: sala.identificador,
                total_ativos: alunos.length,
                alunos
            });

        } catch (erro) {
            return res.status(500).json({ erro: "Erro ao listar alunos ativos", detalhe: erro.message });
        }
    }

};
