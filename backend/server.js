import express from "express";
import projectRoutes from "./src/routes/projectRoutes.js";
import tasksRoutes from "./src/routes/taskRoutes.js";
import { pool } from "./src/config/dataBase.js";

const app = express();

app.use(express.json());

app.use("/projects", projectRoutes);
app.use("/tasks", tasksRoutes);

const PORT = 3000;

app.listen(PORT, async () => {
  console.log(`Servidor WorkBoard rodando na porta ${PORT}`);

  try {
    await pool.query("SELECT 1");
    console.log("Conexão com MySQL estabelecida com sucesso!");
  } catch (error) {
    console.error("Erro ao conectar com MySQL:", error.message);
  }
});
