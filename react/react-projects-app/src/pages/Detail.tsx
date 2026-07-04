import { useEffect, useState } from "react";
import { useParams, Link } from "react-router";
import type { Project } from "../model/Project";
import { getProjectById } from "../services/ProjectService";

function Detail() {
  const { id } = useParams();

  const [project, setProject] = useState<Project | null>(null);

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
    return <h3>Cargando proyecto...</h3>;
  }

  return (
    <div>
      <h2>Detalle del Proyecto</h2>
      <p>
        <strong>Título:</strong> {project.title}
      </p>
      <p>
        <strong>Descripción:</strong> {project.description}
      </p>
      <p>
        <strong>Estado:</strong> {project.status}
      </p>
      <Link to={`/edit/${project.id}`}>
        <button>Editar</button>
      </Link>{" "}
      <Link to="/index">
        <button>Volver</button>
      </Link>
    </div>
  );
}

export default Detail;
