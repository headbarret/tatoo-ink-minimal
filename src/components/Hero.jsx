export default function Hero() {
  const scrollToContacts = () => {
    document.getElementById("contacts")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="hero" id="hero">
      {/* Background */}
      <div className="hero-bg">
        <div className="hero-bg-img" style={{ backgroundImage: `url(${process.env.PUBLIC_URL}/images/hero.jpg)`, backgroundSize: 'cover', backgroundPosition: 'center' }} />
        <div className="hero-overlay" />
      </div>

      {/* Content */}
      <div className="hero-content">
        <div className="hero-eyebrow fade-in">
          <div className="hero-eyebrow-line" />
          <span className="label">Премиальная тату-студия · Москва</span>
        </div>

        <h1 className="fade-in" style={{ animationDelay: "0.4s" }}>
          TATTOO IS<br />
          <em>PERMANENT.</em><br />
          MEDIOCRITY<br />IS NOT.
        </h1>

        <p className="hero-subtitle fade-in" style={{ animationDelay: "0.6s" }}>
          Премиальная татуировка. Без компромиссов.
        </p>

        <div className="hero-actions fade-in" style={{ animationDelay: "0.8s" }}>
          <button className="btn-primary" onClick={scrollToContacts}>
            <span>Обсудить идею</span>
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
              <path d="M3 8H13M9 4L13 8L9 12" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
            </svg>
          </button>

          <button
            className="btn-ghost"
            onClick={() => document.getElementById("styles")?.scrollIntoView({ behavior: "smooth" })}
          >
            Наши работы
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
              <path d="M3 8H13M9 4L13 8L9 12" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
            </svg>
          </button>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="hero-scroll-indicator">
        <div className="hero-scroll-line" />
        <span className="hero-scroll-text">Scroll</span>
      </div>
    </section>
  );
}
