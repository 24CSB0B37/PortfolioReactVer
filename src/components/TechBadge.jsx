// Grandchild component: receives a single tech-stack label as a prop.
// Data flow: Projects (owns the data) -> ProjectCard -> TechList -> TechBadge
export default function TechBadge({ label }) {
  return <li className="techbadge">{label}</li>;
}
