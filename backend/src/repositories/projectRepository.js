import { pool } from "../config/dataBase.js";

export const createProject = async (projectData) => {
  const [result] = await pool.query(
     `INSERT INTO projects(
      name,
      description,
      create_by
    ) VALUES (?, ?, ?)`,
     [
      projectData.name,
      projectData.description,
      projectData.create_by,
    ]
  );

  return result;
};

export const getProjects = async () => {
  const [rows] = await pool.query("SELECT * FROM projects ");

  return rows;
};

export const getProjectById = async (id) => {
  const [rows] = await pool.query(
    "SELECT * FROM projects WHERE id = ?",
    [id]
  );

  return rows[0];
};

export const updateProject= async (id, projectsData) => {
  const [result] = await pool.query(
    `UPDATE 	projects SET
    name = ?,
    description = ?
    WHERE id = ?`,
    [
   
    
      projectsData.name,
      projectsData.description,
      id
    ]
  );
  console.log(result);

  return result;
};

export const deleteProject = async (id) => {
  const [result] = await pool.query(
    "DELETE FROM projects WHERE id = ?",
    [id]
  );

  return result;
};