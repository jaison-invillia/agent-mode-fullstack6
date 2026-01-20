const express = require('express');
const cors = require('cors');
const products = require('./products');

const app = express();
const PORT = 3000;

// Habilitar CORS para todos os hosts
app.use(cors());

// Middleware para JSON
app.use(express.json());

// Endpoint GET /health-check - retorna string OK
app.get('/health-check', (req, res) => {
  res.send('OK');
});

// Endpoint GET /products - retorna array direto de produtos
app.get('/products', (req, res) => {
  res.json(products);
});

// Iniciar servidor
app.listen(PORT, () => {
  console.log(`Servidor rodando na porta ${PORT}`);
  console.log(`Acesse: http://localhost:${PORT}/products`);
});
