import express from "express";

const app = express();

app.get("/", (req, res) => {
  res.send("Bem-vindo ao TaskFlow");
});

app.get("/projects", (req, res) => {
  res.send("Lista de projetos do TaskFlow");
});

app.get("/projects/:id", (req, res) => {
  res.send(`Detalhes do projeto ${req.params.id}`);
});

app.get("/tasks/:id", (req, res) => {
  res.send(`Detalhes da tarefa ${req.params.id}`);
});

app.listen(3000, () => {
  console.log("Servidor TaskFlow rodando na porta 300!");
});
