export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-logo">
        Ink<span>&</span>Minimal
      </div>
      <div className="footer-tagline">
        Tattoo is permanent. Mediocrity is not.
      </div>
      <div className="footer-text">
        © {new Date().getFullYear()} Ink & Minimal Studio
      </div>
    </footer>
  );
}
