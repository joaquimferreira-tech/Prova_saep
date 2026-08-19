import express from 'express'; //
import { criarUsuario, listarUsuarios, buscarUsuarioPorId } from '../controllers/usuarioController.js'; //

const router = express.Router(); //

// Definição dos endpoints
router.post('/usuarios', criarUsuario); //
router.get('/usuarios', listarUsuarios); //
router.get('/usuarios/:id', buscarUsuarioPorId); //

export default router;