import 'dotenv/config';
import { Sequelize } from 'sequelize';
import pg from 'pg';

const { Client } = pg;

const dbName = process.env.DB_NAME || 'saep_saude';
const dbUser = process.env.DB_USER || 'postgres';
const dbPass = String(process.env.DB_PASS || '');
const dbHost = process.env.DB_HOST || 'localhost';
const dbPort = process.env.DB_PORT || 5432;

// 1. Conecta no banco padrão 'postgres' e cria o 'saep_saude' se não existir
async function criarBancoSeNaoExistir() {
  const client = new Client({
    user: dbUser,
    password: dbPass,
    host: dbHost,
    port: dbPort,
    database: 'postgres', // conecta no banco padrão que sempre existe
  });

  try {
    await client.connect();
    const res = await client.query(`SELECT 1 FROM pg_database WHERE datname = $1`, [dbName]);
    
    if (res.rowCount === 0) {
      console.log(`🟡 Banco de dados "${dbName}" não encontrado. Criando automaticamente...`);
      await client.query(`CREATE DATABASE "${dbName}"`);
      console.log(`✅ Banco de dados "${dbName}" criado com sucesso!`);
    }
  } catch (err) {
    console.error('⚠️ Erro ao verificar/criar banco no PostgreSQL:', err.message);
  } finally {
    await client.end();
  }
}

// Garante a criação do banco antes do Sequelize tentar conectar
await criarBancoSeNaoExistir();

// 2. Instância do Sequelize conectando no banco do seu projeto
const sequelize = new Sequelize(dbName, dbUser, dbPass, {
  host: dbHost,
  port: dbPort,
  dialect: 'postgres',
  logging: false,
});

try {
  await sequelize.authenticate();
  console.log('✅ Conexão estabelecida com sucesso no PostgreSQL!');
} catch (error) {
  console.error('❌ Erro de conexão no Sequelize:', error);
}

export default sequelize;
