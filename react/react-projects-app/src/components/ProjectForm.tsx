import { useState, useEffect } from "react";
import { useNavigate } from "react-router";
import type { Project } from "../model/Project";
import { createProject, updateProject } from "../services/ProjectService";

interface Props {
  project?: Project;

  isEdit?: boolean;
}

function ProjectForm({ project, isEdit = false }: Props) {
  const navigate = useNavigate();

  const [title, setTitle] = useState("");

  const [description, setDescription] = useState("");

  const [status, setStatus] = useState("pending");

  useEffect(() => {
    if (project) {
      setTitle(project.title);

      setDescription(project.description);

      setStatus(project.status);
    }
  }, [project]);

  const saveProject = async (e: React.FormEvent) => {
    e.preventDefault();

    if (
      title.trim() === "" ||
      description.trim() === "" ||
      status.trim() === ""
    ) {
      alert("Todos los campos son obligatorios");

      return;
    }

    const newProject: Project = {
      id: project?.id,
      title,
      description,
      status,
    };

    if (isEdit) {
      await updateProject(newProject);
    } else {
      await createProject(newProject);
    }

    navigate("/index");
  };

  return (
    <form onSubmit={saveProject}>
      <h2>{isEdit ? "Editar Proyecto" : "Nuevo Proyecto"}</h2>

      <div>
        <label>Título</label>

        <br />

        <input
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />
      </div>

      <br />

      <div>
        <label>Descripción</label>

        <br />

        <textarea
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        />
      </div>

      <br />

      <div>
        <label>Estado</label>

        <br />

        <select value={status} onChange={(e) => setStatus(e.target.value)}>
          <option value="pending">pending</option>

          <option value="done">done</option>
        </select>
      </div>

      <br />

      <button type="submit">Guardar</button>
    </form>
  );
}

export default ProjectForm;
