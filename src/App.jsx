import { BrowserRouter, Routes, Route, Link } from "react-router-dom";

import Home from "./screen/home.jsx";
import About from "./screen/about.jsx";
import Projects from "./screen/project.jsx";
import Contact from "./screen/contact.jsx";

function App() {
  return (
    <BrowserRouter>
      <nav className="navbar">
        <h2>My Portfolio</h2>

        <div className="nav-links">
          <Link to="/">Home</Link>
          <Link to="/about">About</Link>
          <Link to="/projects">Projects</Link>
          <Link to="/contact">Contact</Link>
        </div>
      </nav>

      <main className="content">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/projects" element={<Projects />} />
          <Route path="/contact" element={<Contact />} />
        </Routes>
      </main>

      <footer className="footer">
        <p>Nahom's Portfolio</p>
        <p>Email: mrx@email.com</p>
      </footer>
    </BrowserRouter>
  );
}

export default App;