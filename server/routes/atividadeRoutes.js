import express from 'express';
import Atividade from '../models/Atividade.js';
import Comentario from '../models/Comentario.js';
import Curtida from '../models/Curtida.js';
import Usuario from '../models/Usuario.js';

const router = express.Router();

// 1. Listar atividades no Feed com dados do Usuário, Comentários e Curtidas
router.get('/atividades', async (req, res) => {
    try {
        const atividades = await Atividade.findAll({
            include: [
                { model: Usuario, attributes: ['id', 'nome', 'email'] },
                { model: Comentario, include: [{ model: Usuario, attributes: ['nome'] }] },
                { model: Curtida }
            ],
            order: [['createdAt', 'DESC']]
        });
        res.json(atividades);
    } catch (error) {
        res.status(500).json({ message: "Erro ao buscar atividades" });
    }
});

// 2. Registrar nova atividade
router.post('/atividades', async (req, res) => {
    try {
        const { tipo, distancia, duracao, calorias, usuario_id } = req.body;
        if (!tipo || !distancia || !duracao || !usuario_id) {
            return res.status(400).json({ message: "Preencha todos os campos obrigatórios." });
        }
        const novaAtividade = await Atividade.create({ tipo, distancia, duracao, calorias, usuario_id });
        res.status(201).json(novaAtividade);
    } catch (error) {
        res.status(500).json({ message: "Erro ao salvar a atividade." });
    }
});

// 3. Curtir atividade (Bloqueia curtida duplicada)
router.post('/atividades/:id/curtir', async (req, res) => {
    try {
        const atividade_id = req.params.id;
        const { usuario_id } = req.body;

        const jaCurtiu = await Curtida.findOne({ where: { atividade_id, usuario_id } });
        if (jaCurtiu) {
            return res.status(400).json({ message: "Você já curtiu esta atividade." });
        }

        await Curtida.create({ atividade_id, usuario_id });
        res.status(201).json({ message: "Atividade curtida com sucesso!" });
    } catch (error) {
        res.status(500).json({ message: "Erro ao curtir atividade." });
    }
});

// 4. Adicionar comentário
router.post('/atividades/:id/comentarios', async (req, res) => {
    try {
        const atividade_id = req.params.id;
        const { texto, usuario_id } = req.body;

        if (!texto) {
            return res.status(400).json({ message: "Comentário não pode estar vazio." });
        }

        const novoComentario = await Comentario.create({ texto, atividade_id, usuario_id });
        res.status(201).json(novoComentario);
    } catch (error) {
        res.status(500).json({ message: "Erro ao adicionar comentário." });
    }
});

// A LINHA ABAIXO É OBRIGATÓRIA:
export default router;