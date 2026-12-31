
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
    ]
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

export const updateTask = async (id, taskData) => {
  const [result] = await pool.query(
    `UPDATE task SET
      project_id = ?,
      assigned_to = ?,
      title = ?,
      description = ?,
      priority = ?,
      status = ?,
      due_date = ?
    WHERE id = ?`,
    [
      taskData.project_id,
      taskData.assigned_to,
      taskData.title,
      taskData.description,
      taskData.priority,
      taskData.status,
      taskData.due_date,
      id
    ]
  );

  return result;
};

export const deleteTask = async (id) => {
  const [result] = pool.query(
    "DELETE FROM task WHERE id = ?",
  [id]);
  return result;
};
