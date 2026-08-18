import { Outlet } from "react-router-dom";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

// Shared layout: Navbar + Footer render once and persist across route
// changes, while <Outlet /> swaps in whichever page matched the URL.
export default function App() {
  return (
    <>
      <a className="linkskip" href="#main">
        Skip to content
      </a>
      <Navbar />
      <main id="main">
        <Outlet />
      </main>
      <Footer />
    </>
  );
}
