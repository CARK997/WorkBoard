import express from "express";
import { createTask } from "../controllers/taskController.js";

const router = express.Router();

router.get("/", (req, res) => {
 res.send("Lista de tarefas do WorkBoard");
});

router.get("/:id", (req, res) => {
  res.send(`Detalhes da tarefa ${req.params.id}`);
});

router.post("/", createTask); 



export default router;