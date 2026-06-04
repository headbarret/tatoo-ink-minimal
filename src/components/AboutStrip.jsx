import { useScrollReveal } from "../hooks/useScrollReveal";

const stats = [
  { num: "8", sup: "+", label: "Лет в индустрии" },
  { num: "2400", sup: "+", label: "Выполненных работ" },
  { num: "100", sup: "%", label: "Стерильность и безопасность" },
];

export default function AboutStrip() {
  const ref = useScrollReveal();

  return (
    <div className="about-strip">
      <div className="about-strip-inner" ref={ref}>
        {stats.map((s, i) => (
          <div
            key={i}
            className="about-stat scroll-reveal"
            style={{ transitionDelay: `${i * 0.12}s` }}
          >
            <div className="about-stat-num">
              {s.num}
              <sup>{s.sup}</sup>
            </div>
            <div className="about-stat-label">{s.label}</div>
          </div>
        ))}
      </div>
    </div>
  );
}
