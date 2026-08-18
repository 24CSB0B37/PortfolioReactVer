import { Link, useParams } from "react-router-dom";
import projects from "../data/projects";
import TechList from "../components/TechList";
import "./ProjectDetail.css";

export default function ProjectDetail() {
  const { projectId } = useParams();
  const project = projects.find((p) => p.id === projectId);

  if (!project) {
    return (
      <section className="section projectdetail">
        <h2 className="sectiontitle">Project not found</h2>
        <p>No project matches "{projectId}".</p>
        <Link to="/projects" className="btn">
          &larr; Back to projects
        </Link>
      </section>
    );
  }

  return (
    <section className="section projectdetail">
      <Link to="/projects" className="backlink">
        &larr; Back to projects
      </Link>
      <span className="projectitem">{project.category}</span>
      <h2 className="sectiontitle">{project.title}</h2>
      <p>{project.longDescription}</p>
      <TechList tech={project.tech} />
      {project.link && project.link !== "#" && (
        <a
          href={project.link}
          target="_blank"
          rel="noopener noreferrer"
          className="btn"
        >
          View source
        </a>
      )}
    </section>
  );
}
