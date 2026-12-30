import {
  createTask as createTaskService,
  getTasks as getTasksService,
  getTaskById as getTaskByIdService,
} from "../services/taskServices.js";
export const createTask = async (req, res) => {
  try {
    const { title, description, priority, project_id } = req.body;

    const taskData = {
      title,
      description,
      priority,
      project_id,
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
