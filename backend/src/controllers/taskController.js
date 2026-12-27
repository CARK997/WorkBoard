import { createTask as createTaskServices } from "../services/taskServices.js";

export const createTask = async (req, res) => {
  try {
    const { title, description, priority, project_id } = req.body;

    const taskData = {
      title,
      description,
      priority,
      project_id,
    };

    const result = await createTaskServices(taskData);
    

    return res.status(201).send(result);
  } catch (error) {
    return res.status(400).send({
      message: error.message,
    });
  }
};
 
 