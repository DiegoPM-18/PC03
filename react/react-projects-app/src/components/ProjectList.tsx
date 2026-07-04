import { useEffect, useState } from "react";
import { getProjects, deleteProject } from "../services/ProjectService";
import type { Project } from "../model/Project";
import { Link } from "react-router";

function ProjectList() {
  const [projects, setProjects] = useState<Project[]>([]);

  useEffect(() => {
    loadProjects();
  }, []);

  const loadProjects = async () => {
    const data = await getProjects();
    setProjects(data);
  };

  const removeProject = async (id: number) => {
    const confirmDelete = window.confirm(
      "¿Está seguro de eliminar este proyecto?",
    );

    if (!confirmDelete) return;

    await deleteProject(id);

    setProjects(projects.filter((project) => project.id !== id));
  };

  return (
    <div>
      <h2>Lista de Proyectos</h2>
      {projects.length === 0 ? (
        <p>No hay proyectos.</p>
      ) : (
        <table border={1} cellPadding={10}>
          <thead>
            <tr>
              <th>Título</th>
              <th>Estado</th>
              <th>Detalle</th>
              <th>Editar</th>
              <th>Eliminar</th>
            </tr>
          </thead>
          <tbody>
            {projects.map((project) => (
              <tr key={project.id}>
                <td>{project.title}</td>
                <td>{project.status}</td>
                <td>
                  <Link to={`/projects/${project.id}`}>
                    <button>Ver detalle</button>
                  </Link>
                </td>
                <td>
                  <Link to={`/edit/${project.id}`}>
                    <button>Editar</button>
                  </Link>
                </td>
                <td>
                  <button onClick={() => removeProject(project.id!)}>
                    Eliminar
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}
export default ProjectList;
