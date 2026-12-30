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

export const getTasks = async () => {
  const [rows] = await pool.query("SELECT * FROM task");

  return rows;
};
export const getTaskById = async (id) => {

    const [rows] = await pool.query(
        "SELECT * FROM task WHERE id = ?",
        [id]
    );


    return rows[0];
};
