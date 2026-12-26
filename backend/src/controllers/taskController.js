import { createTask as createTaskService } from "../services/taskServices.js";

export const createTask = (req, res) => {
    try {
        const { title, description, priority } = req.body;

        const taskData = {
            title,
            description,
            priority
        };

        const result = createTaskService(taskData);

        return res.status(201).send(result);

    } catch (error) {
        return res.status(400).send({
            message: error.message
        });
    }
};