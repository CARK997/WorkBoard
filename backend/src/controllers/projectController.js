import {
  createProject as createProjectService,
  getProjects as getProjectsService,
  getProjectById as getProjectByIdService,
  updateProject as updateProjectService,
  deleteProject as deleteProjectService
} from "../services/projectServices.js";

export const createProject = async (req, res) => {
  try {
    const { name, description, create_by } = req.body;

    const projectData = {
      name,
      description,
      create_by
    };

    const result = await createProjectService(projectData);

    return res.status(201).json(result);

  } catch (error) {
    return res.status(400).json({
      message: error.message
    });
  }
};

export const getProjects = async (req, res) => {
  try {
    const projects = await getProjectsService();

    return res.status(200).json(projects);

  } catch (error) {
    return res.status(500).json({
      message: error.message,
    });
  }
};

export const getProjectById = async (req, res) => {
  try {
    const { id } = req.params;

    const project = await getProjectByIdService(id);

    return res.status(200).json(project);

  } catch (error) {
    if (error.message === "Projeto não encontrado") {
      return res.status(404).json({
        message: error.message,
      });
    }

    return res.status(500).json({
      message: error.message,
    });
  }
};

export const updateProject = async (req, res) => {
  try {
    const { id } = req.params;

    const { name, description } = req.body;

    const projectData = {
      name,
      description,
    };

    const result = await updateProjectService(id, projectData);

    return res.status(200).json(result);

  } catch (error) {
    const statusCode =
      error.message === "Projeto não encontrado" ? 404 : 500;

    return res.status(statusCode).json({
      message: error.message,
    });
  }
};

export const deleteProject = async (req, res) => {
  try {
    const { id } = req.params;

    const result = await deleteProjectService(id);

    return res.status(200).json(result);

  } catch (error) {
    const statusCode =
      error.message === "Projeto não encontrado" ? 404 : 500;

    return res.status(statusCode).json({
      message: error.message,
    });
  }
};