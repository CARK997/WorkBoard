import express from "express";
import projectRoutes from "./src/routes/projectRoutes.js";
import tasksRoutes from "./src/routes/taskRoutes.js";

const app = express();

app.use(express.json());

app.use("/projects", projectRoutes);
app.use("/tasks", tasksRoutes);

app.listen(3000, () => {
  console.log("Servidor WorkBoard rodando na porta 300!");
});
