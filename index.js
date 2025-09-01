const express = require('express');
const app = express();
const PORT = process.env.PORT || 3000;

// Middleware para permitir que o Express entenda JSON
app.use(express.json());

// Importa e usa as rotas para as salas de aula
const salasRouter = require('./routes/salas');
app.use('/salasdeaula', salasRouter);

// Rota raiz para teste
app.get('/', (req, res) => {
  res.send('API para o sistema acadêmico está no ar!');
});

// Inicia o servidor
app.listen(PORT, () => {
  console.log(`Servidor rodando na porta ${PORT}`);
});