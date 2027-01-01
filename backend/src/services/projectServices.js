import {
  createProject as createProjectRepository,
  getProjects as getProjectsRepository,
  getProjectById as getProjectByIdRepository,
  updateProject as updateProjectRepository,
  deleteProject as deleteProjectRepository
} from "../repositories/projectRepository.js";

export const createProject = async (projectData) => {
  if (!projectData.name || !projectData.name.trim()) {
    throw new Error("O nome do projeto é obrigatório");
  }

  const result = await createProjectRepository(projectData);

  return {
    message: "Projeto criado com sucesso!",
    projectId: result.insertId
  };
};

export const getProjects = async () => {
  const projects = await getProjectsRepository();

  return projects;
};

export const getProjectById = async (id) => {
  const project = await getProjectByIdRepository(id);

  if (!project) {
    throw new Error("Projeto não encontrado");
  }

  return project;
};

export const updateProject = async (id, projectData) => {
  const project = await getProjectByIdRepository(id);

  if (!project) {
    throw new Error("Projeto não encontrado");
  }

  if (!projectData.name || !projectData.name.trim()) {
    throw new Error("O nome do projeto é obrigatório");
  }

  const result = await updateProjectRepository(id, projectData);

  return {
    message: "Projeto atualizado com sucesso!"
  };
};

export const deleteProject = async (id) => {
  const project = await getProjectByIdRepository(id);

  if (!project) {
    throw new Error("Projeto não encontrado");
  }

  await deleteProjectRepository(id);

  return {
    message: "Projeto excluído com sucesso!"
  };
};


