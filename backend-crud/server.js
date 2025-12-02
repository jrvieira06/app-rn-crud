const express = require('express');
const cors = require('cors');

const app = express();
const PORT = 3000;

// Configurações importantes
app.use(express.json()); 
app.use(cors()); 

// Banco de dados em memória (simples array)
let produtos = [
  { id: '1', nome: 'Teclado Mecânico', preco: '150.00' },
  { id: '2', nome: 'Mouse Gamer', preco: '85.90' }
];

// --- ROTAS DA API ---

// 1. READ (Ler todos os produtos)
// Rota: GET /produtos
app.get('/produtos', (req, res) => {
  res.json(produtos);
});

// 2. CREATE (Criar um novo produto)
// Rota: POST /produtos
app.post('/produtos', (req, res) => {
  const { nome, preco } = req.body;
  
  const novoProduto = {
    id: Date.now().toString(), 
    nome,
    preco
  };

  produtos.push(novoProduto);
  res.status(201).json(novoProduto);
});

// 3. UPDATE (Atualizar um produto existente)
// Rota: PUT /produtos/:id
app.put('/produtos/:id', (req, res) => {
  const { id } = req.params;
  const { nome, preco } = req.body;

  const index = produtos.findIndex(p => p.id === id);

  if (index >= 0) {
    // Atualiza o produto na posição encontrada
    produtos[index] = { ...produtos[index], nome, preco };
    res.json(produtos[index]);
  } else {
    res.status(404).json({ error: 'Produto não encontrado' });
  }
});

// 4. DELETE (Apagar um produto)
// Rota: DELETE /produtos/:id
app.delete('/produtos/:id', (req, res) => {
  const { id } = req.params;
  
  // Filtra a lista removendo o item com o ID passado
  produtos = produtos.filter(p => p.id !== id);
  
  res.status(204).send(); 
});

// Inicia o servidor
app.listen(PORT, () => {
  console.log(`🔥 Servidor rodando na porta ${PORT}`);
});