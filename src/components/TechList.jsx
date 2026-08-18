import TechBadge from "./TechBadge";

// Child component: receives the tech array from ProjectCard and drills each
// individual item further down to TechBadge (the grandchild).
export default function TechList({ tech }) {
  return (
    <ul className="tech">
      {tech.map((item) => (
        <TechBadge key={item} label={item} />
      ))}
    </ul>
  );
}
