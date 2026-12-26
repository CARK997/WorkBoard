export const createTask = (taskData) => {
    const prioridadesPermitidas = ["low", "medium", "high"];

    if (!prioridadesPermitidas.includes(taskData.priority)) {
        throw new Error("Prioridade inválida");
    }

    return {
        message: "Tarefa validada com sucesso!",
        ...taskData
    };
};