import { useState } from "react";
import { useScrollReveal } from "../hooks/useScrollReveal";

const styles = [
  {
    id: "graphic",
    label: "Графика",
    title: "GRAPHIC ART",
    description:
      "Смелые черно-белые линии, геометрия и абстракция — графическая татуировка строится на контрасте и точности. Каждый элемент выверен до миллиметра. Никаких случайных штрихов — только намеренная форма.",
    duration: "2–4 часа",
    healing: "14–21 день",
    complexity: "Средняя",
    arts: ["graphic-1", "graphic-2", "graphic-3", "graphic-4"],
    artClasses: ["style-art-graphic-1", "style-art-graphic-2", "style-art-graphic-3", "style-art-graphic-4"],
  },
  {
    id: "realism",
    label: "Реализм",
    title: "REALISM",
    description:
      "Фотографическая точность, глубина теней и свет, который невозможно отличить от гравюры. Реализм требует многочасовой работы и безупречного понимания формы. Это вершина мастерства.",
    duration: "4–8 часов",
    healing: "21–28 дней",
    complexity: "Высокая",
    arts: ["realism-1", "realism-2", "realism-3", "realism-4"],
    artClasses: ["style-art-realism-1", "style-art-realism-2", "style-art-realism-3", "style-art-realism-4"],
  },
  {
    id: "minimal",
    label: "Минимализм",
    title: "MINIMALISM",
    description:
      "Когда одна линия говорит больше, чем страница текста. Минималистичная татуировка — это философия: убрать всё лишнее и оставить только суть. Чистота исполнения здесь важнее сложности.",
    duration: "1–3 часа",
    healing: "10–18 дней",
    complexity: "Точность",
    arts: ["minimal-1", "minimal-2", "minimal-3", "minimal-4"],
    artClasses: ["style-art-minimal-1", "style-art-minimal-2", "style-art-minimal-3", "style-art-minimal-4"],
  },
];

export default function StylesSection() {
  const [active, setActive] = useState(0);
  const ref = useScrollReveal();
  const current = styles[active];

  return (
    <section className="styles-section" id="styles">
      <div className="container">
        <div className="section-header scroll-reveal" ref={ref}>
          <p className="label">Направления</p>
          <h2>Найди свой стиль</h2>
          <div className="section-divider" />
        </div>

        <div className="styles-tabs">
          {styles.map((s, i) => (
            <button
              key={s.id}
              className={`style-tab${active === i ? " active" : ""}`}
              onClick={() => setActive(i)}
            >
              {s.label}
            </button>
          ))}
        </div>

        <div className="style-tab-content">
          <div className="style-info">
            <h3>{current.title}</h3>
            <p>{current.description}</p>
            <div className="style-meta">
              <div className="style-meta-item">
                <div className="style-meta-label">Время сеанса</div>
                <div className="style-meta-value">{current.duration}</div>
              </div>
              <div className="style-meta-item">
                <div className="style-meta-label">Заживление</div>
                <div className="style-meta-value">{current.healing}</div>
              </div>
              <div className="style-meta-item">
                <div className="style-meta-label">Сложность</div>
                <div className="style-meta-value">{current.complexity}</div>
              </div>
            </div>
          </div>

          <div className="style-grid">
            {current.arts.map((artName, i) => (
              <div key={i} className="style-grid-item">
                <div
                  className={`style-art ${current.artClasses[i]}`}
                  style={{ backgroundImage: `url(${process.env.PUBLIC_URL}/images/${artName}.jpg)`, backgroundSize: 'cover', backgroundPosition: 'center' }}
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
