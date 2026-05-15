const links = ["about", "resume", "skills", "projects", "experience", "certifications", "profiles", "contact"];

export default function Navbar() {
  return (
    <nav className="navbar">
      <span className="nav-brand">Portfolio</span>
      <ul className="nav-links">
        {links.map((l) => (
          <li key={l}>
            <a href={`#${l}`}>{l.charAt(0).toUpperCase() + l.slice(1)}</a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
