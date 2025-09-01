const express = require('express');
const router = express.Router();

// Dados em memória para simular o banco de dados
let salas = [
  { salasdeaulaid: 1, descricao: 'Sala 101', localizacao: 'Bloco A', capacidade: 30, removido: false },
  { salasdeaulaid: 2, descricao: 'Laboratório de Informática', localizacao: 'Bloco B', capacidade: 25, removido: false },
  { salasdeaulaid: 3, descricao: 'Sala 205', localizacao: 'Bloco C', capacidade: 40, removido: true } // Exemplo de sala "removida"
];
let nextId = 4;

/**
 * @route   GET /salasdeaula
 * @desc    Retorna todas as salas de aula não removidas
 */
router.get('/', (req, res) => {
  const salasAtivas = salas.filter(sala => sala.removido === false);
  res.json(salasAtivas);
});

/**
 * @route   GET /salasdeaula/:id
 * @desc    Retorna uma sala de aula específica pelo ID
 */
router.get('/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const sala = salas.find(s => s.salasdeaulaid === id && s.removido === false);

  if (!sala) {
    return res.status(404).send('Sala de aula não encontrada.');
  }
  res.json(sala);
});

/**
 * @route   POST /salasdeaula
 * @desc    Insere uma nova sala de aula
 */
router.post('/', (req, res) => {
  const { descricao, localizacao, capacidade } = req.body;
  if (!descricao || !localizacao || capacidade === undefined) {
      return res.status(400).send('Todos os campos são obrigatórios: descricao, localizacao, capacidade.');
  }

  const novaSala = {
    salasdeaulaid: nextId++,
    descricao,
    localizacao,
    capacidade,
    removido: false
  };

  salas.push(novaSala);
  res.status(201).json(novaSala);
});

/**
 * @route   PUT /salasdeaula/:id
 * @desc    Atualiza uma sala de aula
 */
router.put('/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const { descricao, localizacao, capacidade } = req.body;

  const salaIndex = salas.findIndex(s => s.salasdeaulaid === id);

  if (salaIndex === -1) {
    return res.status(404).send('Sala de aula não encontrada.');
  }

  // Atualiza apenas os campos fornecidos
  if (descricao) salas[salaIndex].descricao = descricao;
  if (localizacao) salas[salaIndex].localizacao = localizacao;
  if (capacidade !== undefined) salas[salaIndex].capacidade = capacidade;
  
  res.json(salas[salaIndex]);
});

/**
 * @route   DELETE /salasdeaula/:id
 * @desc    Realiza um soft delete em uma sala de aula
 */
router.delete('/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const salaIndex = salas.findIndex(s => s.salasdeaulaid === id);

  if (salaIndex === -1) {
    return res.status(404).send('Sala de aula não encontrada.');
  }

  // Soft delete: apenas marca como removido
  salas[salaIndex].removido = true;

  res.status(204).send(); // 204 No Content
});

module.exports = router;