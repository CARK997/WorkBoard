import {
  createTask as createTaskService,
  getTasks as getTasksService,
  getTaskById as getTaskByIdService,
  updateTask as updateTaskService,
  deleteTask as deleteTaskService
} from "../services/taskServices.js";
export const createTask = async (req, res) => {
  try {
    const { id } = req.params;

    const {
      project_id,
      assigned_to,
      title,
      description,
      priority,
      status,
      due_date,
    } = req.body;

    const taskData = {
      project_id,
      assigned_to,
      title,
      description,
      priority,
      status,
      due_date,
    };

    const result = await createTaskService(taskData);

    return res.status(201).send(result);
  } catch (error) {
    return res.status(400).send({
      message: error.message,
    });
  }
};

export const getTasks = async (req, res) => {
  try {
    const tasks = await getTasksService();

    return res.status(200).send(tasks);
  } catch (error) {
    return res.status(500).send({
      message: error.message,
    });
  }
};

export const getTaskById = async (req, res) => {
  try {
    const { id } = req.params;

    const task = await getTaskByIdService(id);

    if (!task) {
      return res.status(404).send({
        message: "Tarefa não encontrada",
      });
    }

    return res.status(200).send(task);
  } catch (error) {
    return res.status(500).send({
      message: error.message,
    });
  }
};


export const updateTask = async (req, res) => {
  try {
    const { id } = req.params;

    const {
      project_id,
      assigned_to,
      title,
      description,
      priority,
      status,
      due_date,
    } = req.body;

    const taskData = {
      project_id,
      assigned_to,
      title,
      description,
      priority,
      status,
      due_date,
    };

    const result = await updateTaskService(id, taskData);

    return res.status(200).send(result);
  } catch (error) {
    const statusCode =
      error.message === "Tarefa não encontrada" ? 404 : 500;

    return res.status(statusCode).send({
      message: error.message,
    });
  }
};

export const deleteTask = async (req, res) => {
  try {
    const { id } = req.params;

    const result = await deleteTaskService(id);

    return res.status(200).send(result);

  } catch (error) {

    const statusCode =
      error.message === "Tarefa não encontrada" ? 404 : 500;

    return res.status(statusCode).send({
      message: error.message,
    });
  }
};
