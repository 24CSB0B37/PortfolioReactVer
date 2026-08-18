import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import Loader from "../components/Loader";
import "./Home.css";

export default function Home() {
  const [loading, setLoading] = useState(true);

  // Simulate a brief loading sequence on mount (empty dependency array ->
  // runs once). No fetch involved yet, just a delay before content shows.
  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 1000);
    return () => clearTimeout(timer);
  }, []);

  if (loading) return <Loader />;

  return (
    <section id="home" className="section hero">
      <p className="eyebrow">// Hi There! I am </p>
      <h1>Ritwik Saketh Reddy Kuppireddi</h1>
      <h2 className="disp">
        <span>an&nbsp;engineer</span>
        <span>a&nbsp;teacher</span>
        <span>a&nbsp;chess&nbsp;player</span>
        <span>a&nbsp;pianist</span>
      </h2>
      <p className="herodesc">
        I develop embedded software and applications driven by curiosity.
      </p>
      <Link to="/projects" className="btn">

        See my work
      </Link>
    </section>
  );
}
