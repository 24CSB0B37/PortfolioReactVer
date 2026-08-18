import { Link } from "react-router-dom";
import "./NotFound.css";

export default function NotFound() {
  return (
    <section className="section notfound">
      <h2 className="sectiontitle">404</h2>
      <p>That page doesn't exist.</p>
      <Link to="/" className="btn">
        &larr; Back to Home
      </Link>
    </section>
  );
}
