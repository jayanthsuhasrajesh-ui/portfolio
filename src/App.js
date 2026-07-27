import "./App.css";
import BackgroundCanvas from "./components/BackgroundCanvas";
import Navbar from "./components/Navbar";
import Dock from "./components/Dock";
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
    <div className="app">
      <BackgroundCanvas />
      <div className="grid-overlay" />
      <Navbar />
      <Dock />
      <main>
        <Hero />
        <Resume />
        <Skills />
        <Projects />
        <Experience />
        <Certifications />
        <Profiles />
        <Contact />
      </main>
      <footer>&copy; 2026 jayanth_r &middot; built with intent &bull; React & Spring Boot</footer>
    </div>
  );
}

export default App;
