import { useState } from "react";
import { useScrollReveal } from "../hooks/useScrollReveal";

function TelegramIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
      <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm4.64 6.8l-1.68 7.94c-.12.55-.45.68-.91.42l-2.5-1.84-1.21 1.16c-.13.13-.25.25-.51.25l.18-2.55 4.62-4.18c.2-.18-.04-.28-.31-.1L7.42 14.46l-2.46-.77c-.53-.17-.54-.53.12-.78l9.6-3.7c.44-.16.82.11.96.59z"/>
    </svg>
  );
}

function WhatsAppIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51a13.004 13.004 0 00-.57-.01c-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
    </svg>
  );
}

function InstagramIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
      <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z"/>
    </svg>
  );
}

const socials = [
  { name: "Telegram", handle: "@inkminimal", icon: <TelegramIcon />, href: "https://t.me/inkminimal" },
  { name: "WhatsApp", handle: "+7 (999) 000-00-00", icon: <WhatsAppIcon />, href: "https://wa.me/79990000000" },
  { name: "Instagram", handle: "@ink.minimal", icon: <InstagramIcon />, href: "https://instagram.com/ink.minimal" },
];

export default function ContactsSection() {
  const [form, setForm] = useState({ name: "", idea: "" });
  const [sent, setSent] = useState(false);
  const ref = useScrollReveal();

  const handleSubmit = () => {
    if (form.idea.trim().length < 10) return;
    setSent(true);
  };

  return (
    <section className="contacts-section" id="contacts">
      <div className="container">
        <div className="section-header scroll-reveal" ref={ref}>
          <p className="label">Связаться</p>
          <h2>Обсудим твою идею</h2>
          <div className="section-divider" />
        </div>

        <div className="contacts-grid">
          {/* Form */}
          <div className="contacts-form">
            <h3>Расскажи о своей идее</h3>
            <p className="contacts-form-sub">Мы ответим в течение 24 часов.</p>

            {!sent ? (
              <div>
                <div className="form-group">
                  <label className="form-label" htmlFor="name">Твоё имя</label>
                  <input
                    id="name"
                    className="form-input"
                    type="text"
                    placeholder="Как тебя зовут?"
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                  />
                </div>

                <div className="form-group">
                  <label className="form-label" htmlFor="idea">Расскажи свою идею</label>
                  <textarea
                    id="idea"
                    className="form-textarea"
                    placeholder="Опиши идею, стиль, размер, место — чем больше деталей, тем точнее мастер сможет тебе помочь..."
                    value={form.idea}
                    onChange={(e) => setForm({ ...form, idea: e.target.value })}
                  />
                </div>

                <button className="form-submit" onClick={handleSubmit}>
                  <span>Отправить запрос</span>
                </button>
              </div>
            ) : (
              <div className="form-success">
                <div className="form-success-icon">✓</div>
                <h4>Запрос отправлен</h4>
                <p>Мы напишем тебе в течение 24 часов. Ожидай.</p>
              </div>
            )}
          </div>

          {/* Info */}
          <div className="contacts-info">
            <h3>Мы на связи</h3>
            <p className="contacts-info-sub">Выбери удобный способ коммуникации.</p>

            <div className="social-links">
              {socials.map((s, i) => (
                <a
                  key={i}
                  href={s.href}
                  className="social-link"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <div className="social-link-icon">{s.icon}</div>
                  <div className="social-link-text">
                    <div className="social-link-name">{s.name}</div>
                    <div className="social-link-handle">{s.handle}</div>
                  </div>
                  <div className="social-link-arrow">
                    <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                      <path d="M3 8H13M9 4L13 8L9 12" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
                    </svg>
                  </div>
                </a>
              ))}
            </div>

            <div className="contacts-address">
              <p className="label">Адрес студии</p>
              <p>
                Москва, ул. Рождественка, 18<br />
                Этаж 2, студия 204<br />
                Пн–Вс: 11:00 – 22:00
              </p>
            </div>

            <div className="map-placeholder">
              <div className="map-grid-lines" />
              <div className="map-pin">
                <div className="map-pin-dot" />
                <div className="map-pin-text">Ink & Minimal Studio</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
