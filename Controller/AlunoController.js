const Aluno = require('../Model/Aluno');
const Sala = require('../Model/Sala');

module.exports = {
    
    // LISTAR TODOS OS ALUNOS
    async listar(req, res) {
        try {
            const alunos = await Aluno.findAll({
                include: [{ model: Sala, attributes: ['id', 'identificador'] }]
            });

            return res.status(200).json(alunos);

        } catch (erro) {
            return res.status(500).json({ erro: "Erro ao listar alunos", detalhe: erro.message });
        }
    },

    // BUSCAR ALUNO POR ID
    async buscarPorId(req, res) {
        try {
            const aluno = await Aluno.findByPk(req.params.id);

            if (!aluno) {
                return res.status(404).json({ mensagem: "Aluno não encontrado." });
            }

            return res.status(200).json(aluno);

        } catch (erro) {
            return res.status(500).json({ erro: "Erro ao buscar aluno", detalhe: erro.message });
        }
    },

    // CRIAR NOVO ALUNO
    async criar(req, res) {
        try {
            const { nome, idade, status, sala_id } = req.body;

            const novoAluno = await Aluno.create({
                nome,
                idade,
                status,
                sala_id
            });

            return res.status(201).json(novoAluno);

        } catch (erro) {
            return res.status(500).json({ erro: "Erro ao criar aluno", detalhe: erro.message });
        }
    },
      async criarEmMassa(req, res) {
        try {
            const alunos = req.body; // array

            const resultado = await Aluno.bulkCreate(alunos);

            res.status(201).json({
                mensagem: "Alunos cadastrados com sucesso",
                quantidade: resultado.length,
                alunos: resultado
            });

        } catch (error) {
            res.status(500).json({
                erro: "Erro ao criar alunos em massa",
                detalhe: error.message
            });
        }
    },
    // ATUALIZAR ALUNO
    async atualizar(req, res) {
        try {
            const { id } = req.params;

            const aluno = await Aluno.findByPk(id);

            if (!aluno) {
                return res.status(404).json({ mensagem: "Aluno não encontrado." });
            }

            await aluno.update(req.body);

            return res.status(200).json({ mensagem: "Aluno atualizado com sucesso!", aluno });

        } catch (erro) {
            return res.status(500).json({ erro: "Erro ao atualizar aluno", detalhe: erro.message });
        }
    },

    // DELETAR ALUNO
    async deletar(req, res) {
        try {
            const { id } = req.params;

            const aluno = await Aluno.findByPk(id);

            if (!aluno) {
                return res.status(404).json({ mensagem: "Aluno não encontrado." });
            }

            await aluno.destroy();

            return res.status(200).json({ mensagem: "Aluno removido com sucesso!" });

        } catch (erro) {
            return res.status(500).json({ erro: "Erro ao deletar aluno", detalhe: erro.message });
        }
    },

    
    async listarPorSala(req, res) {
        try {
            const { sala_id } = req.params;

            const alunos = await Aluno.findAll({
                where: { sala_id }
            });

            return res.status(200).json({
                total: alunos.length,
                alunos
            });

        } catch (erro) {
            return res.status(500).json({ erro: "Erro ao listar alunos por sala", detalhe: erro.message });
        }
    },

    // LISTAR APENAS ALUNOS ATIVOS DA SALA — Exemplo: "28 nos detalhes"
    async listarDetalhesSala(req, res) {
        try {
            const { sala_id } = req.params;

            const alunos = await Aluno.findAll({
                where: {
                    sala_id,
                    status: 'ativo'
                }
            });

            return res.status(200).json({
                total: alunos.length,
                alunos
            });

        } catch (erro) {
            return res.status(500).json({ erro: "Erro ao gerar detalhes", detalhe: erro.message });
        }
    }
};
