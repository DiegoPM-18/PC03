import axios from "axios";
import type { Project } from "../model/Project";

const API = "http://localhost:3002/projects";

export const getProjects = async (): Promise<Project[]> => {
  const response = await axios.get<Project[]>(API);
  return response.data;
};

export const getProjectById = async (id: number): Promise<Project> => {
  const response = await axios.get<Project>(`${API}/${id}`);
  return response.data;
};

export const createProject = async (project: Project): Promise<Project> => {
  const response = await axios.post<Project>(API, project);

  return response.data;
};

export const updateProject = async (project: Project): Promise<Project> => {
  const response = await axios.put<Project>(`${API}/${project.id}`, project);

  return response.data;
};

export const deleteProject = async (id: number): Promise<void> => {
  await axios.delete(`${API}/${id}`);
};
