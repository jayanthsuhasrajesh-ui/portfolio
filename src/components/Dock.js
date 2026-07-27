import { useState, useEffect } from "react";

const dockLinks = [
  { id: "about", label: "about" },
  { id: "resume", label: "resume" },
  { id: "skills", label: "skills" },
  { id: "projects", label: "projects" },
  { id: "experience", label: "experience" },
  { id: "certifications", label: "certs" },
  { id: "profiles", label: "profiles" },
  { id: "contact", label: "contact" },
];

export default function Dock() {
  const [activeId, setActiveId] = useState("about");

  useEffect(() => {
    const handleScroll = () => {
      const sections = dockLinks.map((link) => document.getElementById(link.id)).filter(Boolean);
      let current = "about";
      const scrollPosition = window.scrollY + window.innerHeight / 2;

      sections.forEach((sec) => {
        if (scrollPosition >= sec.offsetTop) {
          current = sec.id;
        }
      });
      setActiveId(current);
    };

    window.addEventListener("scroll", handleScroll);
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div className="dock">
      {dockLinks.map((link) => (
        <a
          key={link.id}
          href={`#${link.id}`}
          className={activeId === link.id ? "active" : ""}
        >
          {link.label}
        </a>
      ))}
    </div>
  );
}
