require('dotenv').config();
const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const { Pool } = require('pg');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

// Configuração do banco de dados PostgreSQL
const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
  ssl: process.env.NODE_ENV === 'production' ? { rejectUnauthorized: false } : false
});

// Middleware
app.use(cors());
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));
app.use(express.static('public'));
app.use('/css', express.static('css'));
app.use('/js', express.static('js'));

// Criar tabela se não existir
const initDB = async () => {
  try {
    await pool.query(`
      CREATE TABLE IF NOT EXISTS usuarios (
        id SERIAL PRIMARY KEY,
        nome VARCHAR(100) NOT NULL,
        email VARCHAR(100) UNIQUE NOT NULL,
        telefone VARCHAR(20),
        mensagem TEXT,
        data_cadastro TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      )
    `);
    console.log('✅ Tabela de usuários criada/verificada com sucesso!');
  } catch (error) {
    console.error('❌ Erro ao criar tabela:', error);
  }
};

// Inicializar banco de dados
initDB();

// Rota principal - servir HTML
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

// API: Criar novo usuário
app.post('/api/usuarios', async (req, res) => {
  const { nome, email, telefone, mensagem } = req.body;

  // Validação básica
  if (!nome || !email) {
    return res.status(400).json({
      success: false,
      error: 'Nome e email são obrigatórios'
    });
  }

  try {
    const result = await pool.query(
      'INSERT INTO usuarios (nome, email, telefone, mensagem) VALUES ($1, $2, $3, $4) RETURNING *',
      [nome, email, telefone, mensagem]
    );

    res.status(201).json({
      success: true,
      message: 'Usuário cadastrado com sucesso!',
      data: result.rows[0]
    });
  } catch (error) {
    console.error('Erro ao inserir usuário:', error);

    if (error.code === '23505') { // Código de erro para duplicação de chave única
      return res.status(400).json({
        success: false,
        error: 'Este email já está cadastrado'
      });
    }

    res.status(500).json({
      success: false,
      error: 'Erro ao cadastrar usuário'
    });
  }
});

// API: Listar todos os usuários
app.get('/api/usuarios', async (req, res) => {
  try {
    const result = await pool.query(
      'SELECT id, nome, email, telefone, mensagem, data_cadastro FROM usuarios ORDER BY data_cadastro DESC'
    );

    res.json({
      success: true,
      count: result.rows.length,
      data: result.rows
    });
  } catch (error) {
    console.error('Erro ao buscar usuários:', error);
    res.status(500).json({
      success: false,
      error: 'Erro ao buscar usuários'
    });
  }
});

// API: Buscar usuário por ID
app.get('/api/usuarios/:id', async (req, res) => {
  const { id } = req.params;

  try {
    const result = await pool.query(
      'SELECT id, nome, email, telefone, mensagem, data_cadastro FROM usuarios WHERE id = $1',
      [id]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({
        success: false,
        error: 'Usuário não encontrado'
      });
    }

    res.json({
      success: true,
      data: result.rows[0]
    });
  } catch (error) {
    console.error('Erro ao buscar usuário:', error);
    res.status(500).json({
      success: false,
      error: 'Erro ao buscar usuário'
    });
  }
});

// API: Atualizar usuário
app.put('/api/usuarios/:id', async (req, res) => {
  const { id } = req.params;
  const { nome, email, telefone, mensagem } = req.body;

  try {
    const result = await pool.query(
      'UPDATE usuarios SET nome = $1, email = $2, telefone = $3, mensagem = $4 WHERE id = $5 RETURNING *',
      [nome, email, telefone, mensagem, id]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({
        success: false,
        error: 'Usuário não encontrado'
      });
    }

    res.json({
      success: true,
      message: 'Usuário atualizado com sucesso!',
      data: result.rows[0]
    });
  } catch (error) {
    console.error('Erro ao atualizar usuário:', error);
    res.status(500).json({
      success: false,
      error: 'Erro ao atualizar usuário'
    });
  }
});

// API: Deletar usuário
app.delete('/api/usuarios/:id', async (req, res) => {
  const { id } = req.params;

  try {
    const result = await pool.query(
      'DELETE FROM usuarios WHERE id = $1 RETURNING *',
      [id]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({
        success: false,
        error: 'Usuário não encontrado'
      });
    }

    res.json({
      success: true,
      message: 'Usuário deletado com sucesso!',
      data: result.rows[0]
    });
  } catch (error) {
    console.error('Erro ao deletar usuário:', error);
    res.status(500).json({
      success: false,
      error: 'Erro ao deletar usuário'
    });
  }
});

// API: Testar conexão com banco
app.get('/api/health', async (req, res) => {
  try {
    await pool.query('SELECT NOW()');
    res.json({
      success: true,
      message: 'Conexão com banco de dados OK!',
      timestamp: new Date().toISOString()
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Erro na conexão com banco de dados',
      error: error.message
    });
  }
});

// Iniciar servidor
app.listen(PORT, () => {
  console.log(`🚀 Servidor rodando em http://localhost:${PORT}`);
  console.log(`📊 API disponível em http://localhost:${PORT}/api`);
});

// Tratamento de erros não capturados
process.on('unhandledRejection', (err) => {
  console.error('Erro não tratado:', err);
});
