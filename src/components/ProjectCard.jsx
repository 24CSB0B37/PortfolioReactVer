import { useState } from "react";
import { Link } from "react-router-dom";
import TechList from "./TechList";
import "./ProjectCard.css";

// Generic, reusable card: every piece of content comes from props, nothing
// is hardcoded here. Each instance owns its own `expanded` state, so
// clicking "View details" on one card never affects any other card.
export default function ProjectCard({
  id,
  category,
  title,
  description,
  tech,
  link,
}) {
  const [expanded, setExpanded] = useState(false);

  return (
    <article className="projectcard">
      <span className="projectitem">{category}</span>
      <h3>{title}</h3>
      <p className={expanded ? "" : "clamped"}>{description}</p>

      {/* tech is drilled one level further down through TechList -> TechBadge */}
      <TechList tech={tech} />

      <div className="projectcardactions">
        <button
          type="button"
          className="detailsbtn"
          onClick={() => setExpanded((prev) => !prev)}
          aria-expanded={expanded}
        >
          {expanded ? "Hide details" : "View details"}
        </button>
        <Link to={`/projects/${id}`} className="projectlink">
          Full page &rarr;
        </Link>
      </div>

      {expanded && (
        <div className="projectcardexpanded">
          <p>
            Built with {tech.join(", ")}.{" "}
            {link && link !== "#" ? (
              <a href={link} target="_blank" rel="noopener noreferrer">
                View source
              </a>
            ) : (
              "Source link coming soon."
            )}
          </p>
        </div>
      )}
    </article>
  );
}
