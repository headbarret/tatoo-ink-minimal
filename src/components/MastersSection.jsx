import { useState, useRef, useEffect } from "react";
import { useScrollReveal } from "../hooks/useScrollReveal";

const masters = [
  {
    name: "KIRA",
    lastName: "VOLKOV",
    specialty: "Графика · Минимализм",
    portrait: "master-kira",
    portraitClass: "portrait-1",
    works: ["kira-work-1", "kira-work-2", "kira-work-3"],
    experience: "6 лет",
    bio: "Специалист по чёткой линии и геометрии",
  },
  {
    name: "ARTEM",
    lastName: "DARK",
    specialty: "Реализм · Blackwork",
    portrait: "master-artem",
    portraitClass: "portrait-2",
    works: ["artem-work-1", "artem-work-2", "artem-work-3"],
    experience: "8 лет",
    bio: "Мастер фотографического реализма",
  },
  {
    name: "MASHA",
    lastName: "STONE",
    specialty: "Минимализм · Акварель",
    portrait: "master-masha",
    portraitClass: "portrait-3",
    works: ["masha-work-1", "masha-work-2", "masha-work-3"],
    experience: "5 лет",
    bio: "Поклонник тонкой линии и воздуха",
  },
];

function MasterCard({ master }) {
  const [hovered, setHovered] = useState(false);
  const [slideIdx, setSlideIdx] = useState(0);
  const timerRef = useRef(null);

  useEffect(() => {
    if (hovered) {
      timerRef.current = setInterval(() => {
        setSlideIdx((i) => (i + 1) % master.works.length);
      }, 1400);
    } else {
      clearInterval(timerRef.current);
      setSlideIdx(0);
    }
    return () => clearInterval(timerRef.current);
  }, [hovered, master.works.length]);

  return (
    <div
      className="master-card"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      {/* Portrait */}
      <div className="master-portrait">
        <div
          className={`portrait-art ${master.portraitClass}`}
          style={{ backgroundImage: `url(${process.env.PUBLIC_URL}/images/${master.portrait}.jpg)`, backgroundSize: 'cover', backgroundPosition: 'center top' }}
        />
      </div>

      {/* Work slider */}
      <div className="master-work-slider">
        <div
          className="slider-track"
          style={{ transform: `translateX(-${slideIdx * (100 / master.works.length)}%)` }}
        >
          {master.works.map((workName, i) => (
            <div key={i} className="slider-slide">
              <div
                className="portrait-art"
                style={{ backgroundImage: `url(${process.env.PUBLIC_URL}/images/${workName}.jpg)`, backgroundSize: 'cover', backgroundPosition: 'center' }}
              />
            </div>
          ))}
        </div>

        <div className="slider-dots">
          {master.works.map((_, i) => (
            <div
              key={i}
              className={`slider-dot${slideIdx === i ? " active" : ""}`}
            />
          ))}
        </div>
      </div>

      {/* Hover hint */}
      <div className="master-hover-label">Работы →</div>

      {/* Info */}
      <div className="master-info">
        <div className="master-name">{master.name} {master.lastName}</div>
        <div className="master-specialty">{master.specialty}</div>
      </div>
    </div>
  );
}

export default function MastersSection() {
  const ref = useScrollReveal();

  return (
    <section className="masters-section" id="masters">
      <div className="container">
        <div className="section-header scroll-reveal" ref={ref}>
          <p className="label">Команда</p>
          <h2>Наши мастера</h2>
          <div className="section-divider" />
          <p style={{ marginTop: 16, maxWidth: 480, fontSize: 15, lineHeight: 1.7 }}>
            Наведи на карточку, чтобы увидеть работы мастера.
          </p>
        </div>
      </div>

      <div className="masters-grid">
        {masters.map((m, i) => (
          <MasterCard key={i} master={m} />
        ))}
      </div>
    </section>
  );
}
