const express = require('express');
const mysql = require('mysql2');
const cors = require('cors');

const app = express();
app.use(express.json());
app.use(cors());

// Configuração da conexão com o banco de dados
const connection = mysql.createConnection({
  host: 'localhost',
  user: 'enzo', 
  password: 'root123', 
  database: 'db_clientes'
});

connection.connect(err => {
  if (err) {
    console.error('Erro ao conectar ao banco de dados: ' + err.stack);
    return;
  }
  console.log('Conectado ao banco de dados com sucesso.');
});

// --- Endpoints da API ---


app.get('/api/clientes', (req, res) => {
  const { filtro } = req.query; 

  let sql = 'SELECT * FROM clientes';
  const params = [];

  if (filtro) {
    
    sql += ' WHERE Codigo LIKE ? OR Nome LIKE ? OR Cidade LIKE ? OR CEP LIKE ?';
    const searchTerm = `%${filtro}%`;
    params.push(searchTerm, searchTerm, searchTerm, searchTerm);
  }

  connection.query(sql, params, (err, results) => {
    if (err) {
      console.error('Erro ao buscar clientes:', err);
      res.status(500).send('Erro ao buscar clientes.');
    } else {
      res.json(results);
    }
  });
});


app.post('/api/clientes', (req, res) => {
  const novoCliente = req.body; 
  const sql = 'INSERT INTO clientes SET ?'; // SQL para inserção

  connection.query(sql, novoCliente, (err, result) => {
    if (err) {
      console.error('Erro ao cadastrar cliente:', err);
      res.status(500).send('Erro ao cadastrar cliente.');
    } else {
      res.status(201).send('Cliente cadastrado com sucesso!');
    }
  });
});

app.put('/api/clientes/:id', (req, res) => {
  const clienteId = req.params.id; 
  const dadosAtualizados = req.body; // Pega os dados atualizados do corpo da requisição
  const sql = 'UPDATE clientes SET ? WHERE ID = ?'; // SQL para atualização

  connection.query(sql, [dadosAtualizados, clienteId], (err, result) => {
    if (err) {
      console.error('Erro ao atualizar cliente:', err);
      res.status(500).send('Erro ao atualizar cliente.');
    } else {
      res.status(200).send('Cliente atualizado com sucesso!');
    }
  });
});

app.delete('/api/clientes/:id', (req, res) => {
  const clienteId = req.params.id; 
  const sql = 'DELETE FROM clientes WHERE ID = ?'; // SQL para exclusão

  connection.query(sql, clienteId, (err, result) => {
    if (err) {
      console.error('Erro ao deletar cliente:', err);
      res.status(500).send('Erro ao deletar cliente.');
    } else if (result.affectedRows === 0) {
      res.status(404).send('Cliente não encontrado.');
    } else {
      res.status(200).send('Cliente deletado com sucesso!');
    }
  });
});

const PORT = 3000;
app.listen(PORT, () => {
  console.log(`Servidor rodando na porta ${PORT}`);
});