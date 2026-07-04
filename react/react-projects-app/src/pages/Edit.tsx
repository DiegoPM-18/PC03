import { useEffect, useState } from "react";
import { useParams } from "react-router";
import type { Project } from "../model/Project";
import { getProjectById } from "../services/ProjectService";
import ProjectForm from "../components/ProjectForm";

function Edit() {
  const { id } = useParams();

  const [project, setProject] = useState<Project>();

  useEffect(() => {
    if (id) {
      loadProject(Number(id));
    }
  }, [id]);

  const loadProject = async (id: number) => {
    const data = await getProjectById(id);

    setProject(data);
  };

  if (!project) {
    return <h2>Cargando...</h2>;
  }

  return <ProjectForm project={project} isEdit={true} />;
}

export default Edit;
