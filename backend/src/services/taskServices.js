
import {
  createTask as createTaskRepository,
  getTasks as getTasksRepository,
  getTaskById as getTaskByIdRepository,
  updateTask as updateTaskRepository,
  deleteTask as deleteTaskRepository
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


export const updateTask = async (id, taskData) => {
  const task = await getTaskByIdRepository(id);

  if (!task) {
    throw new Error("Tarefa não encontrada");
  }

  if (!taskData.title || !taskData.title.trim()) {
    throw new Error("O título da tarefa é obrigatório");
  }

  const prioridadesPermitidas = ["low", "medium", "high"];

  if (!prioridadesPermitidas.includes(taskData.priority)) {
    throw new Error("Prioridade inválida");
  }

  const statusPermitidos = ["pending", "in_progress", "completed"];

  if (!statusPermitidos.includes(taskData.status)) {
    throw new Error("Status inválido");
  }

  await updateTaskRepository(id, taskData);

  return {
    message: "Tarefa atualizada com sucesso!",
    ...taskData,
  };
};

export const deleteTask = async (id) => {
  const task = await getTaskByIdRepository(id);
  
 if (!task) {
    throw new Error("Tarefa não encontrada");
  }
  await deleteTaskRepository(id);
  
   return {
    message: "Tarefa excluída com sucesso!"
  };

}
