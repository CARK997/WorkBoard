
import {
  createTask as createTaskRepository,
  getTasks as getTasksRepository,
  getTaskById as getTaskByIdRepository
} from "../repositories/taskRepository.js";


export const createTask = async (taskData) => {
  if (!taskData.title || !taskData.title.trim()) {
    throw new Error("O titulo da tarefa é obrigatorio");
  }

  const prioridadesPermitidas = ["low", "medium", "high"];

  if (!prioridadesPermitidas.includes(taskData.priority)) {
    throw new Error("Prioridade inválida");
  }

  const result = await createTaskRepository(taskData);

  return {
    message: "Tarefa criada com sucesso!",
    taskId: result.insertId,
    ...taskData,
  };
};


export const getTasks = async () => {
  const tasks = await getTasksRepository();
  return tasks;
};


export const getTaskById = async (id) => {
  const task = await getTaskByIdRepository(id);
  return task;
};
