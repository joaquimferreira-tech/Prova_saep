import express from 'express';
import cors from 'cors';
import sequelize from './db.js';
import Usuario from './models/Usuario.js';
import Atividade from './models/Atividade.js';
import Comentario from './models/Comentario.js';
import Curtida from './models/Curtida.js';
import atividadeRoutes from './routes/atividadeRoutes.js';

const app = express();

app.use(cors()); // Libera o acesso para o index.html local
app.use(express.json());
app.use('/api', atividadeRoutes);

async function iniciarServidor() {
    try {
        await sequelize.authenticate();
        console.log('✅ Conexão estabelecida com sucesso no PostgreSQL!');

        await sequelize.sync(); // Sincroniza tabelas

        // Garante que o Usuário com ID 1 exista no banco
        await Usuario.findOrCreate({
            where: { id: 1 },
            defaults: {
                nome: "Usuário Teste",
                email: "teste@email.com",
                senha: "123"
            }
        });

        console.log('Tabelas sincronizadas e Usuário Teste verificado!');

        app.listen(3001, () => {
            console.log('🚀 Servidor rodando na porta 3001');
        });
    } catch (error) {
        console.error('Erro ao conectar ao banco:', error);
    }
}

iniciarServidor();