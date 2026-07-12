import "./App.css";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Resume from "./components/Resume";
import Skills from "./components/Skills";
import Projects from "./components/Projects";
import Experience from "./components/Experience";
import Certifications from "./components/Certifications";
import Profiles from "./components/Profiles";
import Contact from "./components/Contact";

function App() {
  return (
    <div
      className="app"
      style={{ backgroundImage: `url(${process.env.PUBLIC_URL}/wallpaper.jpg)` }}
    >
      <Navbar />
      <Hero />
      <Resume />
      <Skills />
      <Projects />
      <Experience />
      <Certifications />
      <Profiles />
      <Contact />
      <footer className="footer">
        <p>© 2026 Jayanth R · Built with React</p>
      </footer>
    </div>
  );
}

export default App;
