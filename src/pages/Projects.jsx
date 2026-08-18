import ProjectCard from "../components/ProjectCard";
import projects from "../data/projects";
import "./Projects.css";

export default function Projects() {
  return (
    <section id="shenanigans" className="section projects">
      <h2 className="sectiontitle">Projects</h2>
      <div className="projectlayout">
        {projects.map((project) => (
          <ProjectCard key={project.id} {...project} />
        ))}
      </div>
    </section>
  );
}
