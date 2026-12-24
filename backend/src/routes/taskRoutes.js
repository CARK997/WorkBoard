import express from "express";

const router = express.Router();

router.get("/", (req, res) => {
 res.send("Lista de tarefas do WorkBoard");
});

router.get("/:id", (req, res) => {
  res.send(`Detalhes da tarefa ${req.params.id}`);
});

router.post("/", (req, res) =>{
    const {title, description, priority } = req.body;
    const prioridadesPermitidas = ["low", "medium", "high"]

    if(!title || !title.trim()){
        return res.status(400).send({
            message: "O titulo da tarefa é obrigatorio"
        });
    } 
    if(!prioridadesPermitidas.includes(priority)){
        return res.status(400).send({
            message: "Prioridade invalida. use low, medium ou high"
        });
    }

    res.status(201).send({
        message: "Tarefa recebida com sucesso!",
        title,
        description,
        priority
    });
});



export default router;