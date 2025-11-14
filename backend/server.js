const express = require("express");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

// Banco de dados em memória (sai do ar quando fecha o servidor)
let tarefas = [];

// Criar tarefa
app.post("/tarefas", (req, res) => {
  const tarefa = req.body;

  if (!tarefa || !tarefa.titulo) {
    return res.status(400).json({ erro: "Título é obrigatório" });
  }

  tarefas.push(tarefa);

  res.status(201).json({
    mensagem: "Tarefa criada com sucesso!",
    tarefa,
  });
});

// Listar tarefas
app.get("/tarefas", (req, res) => {
  res.json(tarefas);
});

// Editar tarefa
app.put("/tarefas/:id", (req, res) => {
  const id = req.params.id;
  const dados = req.body;

  const index = tarefas.findIndex(t => t.id == id);
  if (index === -1) {
    return res.status(404).json({ erro: "Tarefa não encontrada" });
  }

  tarefas[index] = { ...tarefas[index], ...dados };

  res.json({ mensagem: "Tarefa atualizada", tarefa: tarefas[index] });
});

// Deletar tarefa
app.delete("/tarefas/:id", (req, res) => {
  const id = req.params.id;
  tarefas = tarefas.filter(t => t.id != id);

  res.json({ mensagem: "Tarefa removida" });
});

const PORT = 3000;
app.listen(PORT, () => {
  console.log("Servidor rodando na porta " + PORT);
});
