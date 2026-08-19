import Usuario from "../models/Usuario.js";

//criar Usuario
export const criarUsuario = async(req, res) =>{
    try{
        const{name, email, senha, foto_perfil} = req.body;
        const novoUsuario = await Usuario.create({nome, email, senha, foto_perfil});
        res.status(201).json(novoUsuario);

    }catch(error){
        res.status(500).json({ error: error.massagem});
    }
};
// listar todos os usuarios
export const listarUsuarios = async (req, res) => {
  try {
    const usuarios = await Usuario.findAll(); //
    res.status(200).json(usuarios); //
  } catch (error) {
    res.status(500).json({ error: error.message }); //
  }
};

// Buscar Um Usuário por ID (Read One)
export const buscarUsuarioPorId = async (req, res) => {
  try {
    const { id } = req.params; //
    const usuario = await Usuario.findByPk(id); //
    if (!usuario) {
      return res.status(404).json({ error: 'Usuário não encontrado' }); //
    }
    res.status(200).json(usuario); //
  } catch (error) {
    res.status(500).json({ error: error.message }); //
  }
};