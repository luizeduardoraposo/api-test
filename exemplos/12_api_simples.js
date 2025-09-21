// Exemplo 12: API simples com Express
// Este exemplo cria uma API básica usando o framework Express.
// Para rodar, instale o express: npm install express
const express = require('express');
const app = express();
const port = 3000;

// Rota principal
app.get('/', (req, res) => {
  res.send('Bem-vindo à API simples!');
});

// Rota de exemplo
app.get('/exemplo', (req, res) => {
  res.json({ mensagem: 'Este é um exemplo de resposta JSON.' });
});

app.listen(port, () => {
  console.log(`API rodando em http://localhost:${port}`);
});