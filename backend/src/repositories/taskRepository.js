import { pool } from "../config/dataBase.js";

export const createTask = async (taskData) => {
  const [result] = await pool.query(
    `INSERT INTO task (
            project_id,
            title,
            description,
            priority
        ) VALUES (?, ?, ?, ?)`,
    [
      taskData.project_id,
      taskData.title,
      taskData.description,
      taskData.priority,
    ],
  );

  return result;
};
