import { useState, useEffect } from "react";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    setMenuOpen(false);
  };

  return (
    <nav className={`navbar${scrolled ? " scrolled" : ""}`}>
      <div className="navbar-logo">
        Ink<span>&</span>Minimal
      </div>

      <ul className="navbar-links">
        <li><a onClick={() => scrollTo("styles")} href="#styles">Стили</a></li>
        <li><a onClick={() => scrollTo("masters")} href="#masters">Мастера</a></li>
        <li><a onClick={() => scrollTo("timeline")} href="#timeline">Процесс</a></li>
        <li><a onClick={() => scrollTo("contacts")} href="#contacts">Контакты</a></li>
      </ul>

      <a
        className="navbar-cta"
        onClick={() => scrollTo("contacts")}
        href="#contacts"
      >
        Записаться
      </a>

      <div
        className="hamburger"
        onClick={() => setMenuOpen(!menuOpen)}
        aria-label="Меню"
      >
        <span style={menuOpen ? { transform: "rotate(45deg) translate(4px, 4px)" } : {}} />
        <span style={menuOpen ? { opacity: 0 } : {}} />
        <span style={menuOpen ? { transform: "rotate(-45deg) translate(4px, -4px)" } : {}} />
      </div>

      {menuOpen && (
        <div style={{
          position: "fixed", top: "60px", left: 0, right: 0,
          background: "rgba(17,17,17,0.98)", backdropFilter: "blur(12px)",
          borderBottom: "1px solid rgba(168,168,168,0.15)",
          padding: "24px", display: "flex", flexDirection: "column", gap: "20px",
          zIndex: 999,
        }}>
          {["styles", "masters", "timeline", "contacts"].map((id) => (
            <a
              key={id}
              onClick={() => scrollTo(id)}
              href={`#${id}`}
              style={{
                fontSize: "11px", letterSpacing: "0.25em", textTransform: "uppercase",
                fontWeight: 700, color: "#B0B0B0",
              }}
            >
              {id === "styles" ? "Стили" : id === "masters" ? "Мастера" : id === "timeline" ? "Процесс" : "Контакты"}
            </a>
          ))}
        </div>
      )}
    </nav>
  );
}
