import express from "express";

const router = express.Router();

router.get("/", (req, res) => {
  res.send("Lista de projetos do WorkBoard");
});

router.get("/:id", (req, res) => {
  res.send(`Detalhes do projeto ${req.params.id}`);
});

export default router;
