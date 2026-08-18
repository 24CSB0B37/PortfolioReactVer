import { useEffect, useState } from "react";
import { NavLink, useLocation } from "react-router-dom";
import { useTheme } from "../context/ThemeContext";
import "./Navbar.css";

const links = [
  { to: "/Home", label: "01 : Home" },
  { to: "/about", label: "02 : About" },
  { to: "/projects", label: "03 : Projects" },
  { to: "/contact", label: "04 : Contact" },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const { theme, toggleTheme } = useTheme();
  const location = useLocation();

  // Close the mobile menu automatically whenever the route changes.
  useEffect(() => {
    setMenuOpen(false);
  }, [location.pathname]);

  // Close the mobile menu if the viewport is resized past the mobile
  // breakpoint while it's open. Demonstrates a useEffect that sets up a
  // window event listener and cleans it up on unmount/re-run.
  useEffect(() => {
    function handleResize() {
      if (window.innerWidth > 768) setMenuOpen(false);
    }
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  return (
    <>
      <header className="topbar">
        <span className="logo">
          RW<span className="logodot">.</span>
        </span>
        <button
          type="button"
          className={`navtoggle${menuOpen ? " open" : ""}`}
          aria-label="Toggle navigation"
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((open) => !open)}
        >
          <span></span>
          <span></span>
          <span></span>
        </button>
      </header>

      <nav className={`sidenav${menuOpen ? " navopen" : ""}`} id="siteNav">
        <ol>
          {links.map((link) => (
            <li key={link.to}>
              <NavLink
                to={link.to}
                className={({ isActive }) => (isActive ? "active" : "")}
              >
                {link.label}
              </NavLink>
            </li>
          ))}
        </ol>

        <div>
          <ul className="socials" aria-label="Social">
            <li>
              <a
                href="https://github.com/24CSB0B37"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Visit my GitHub profile"
              >
                GH
              </a>
            </li>
          </ul>
          <button
            type="button"
            className="themetoggle"
            onClick={toggleTheme}
            aria-label="Toggle color theme"
          >
            {theme === "light" ? "Dark mode" : "Light mode"}
          </button>
        </div>
      </nav>
    </>
  );
}
