import { useState } from "react";
import { useScrollReveal } from "../hooks/useScrollReveal";

const steps = [
  {
    num: "01",
    label: "Консультация",
    title: "КОНСУЛЬТАЦИЯ",
    description:
      "Всё начинается с разговора. Мы выслушаем твою идею, обсудим размещение, стиль и детали. Первичная консультация занимает 30–60 минут — офлайн или онлайн. Без спешки, без давления.",
    details: [
      { label: "Длительность", value: "30–60 минут" },
      { label: "Формат", value: "Офлайн / онлайн" },
      { label: "Стоимость", value: "Бесплатно" },
    ],
  },
  {
    num: "02",
    label: "Эскиз",
    title: "РАЗРАБОТКА ЭСКИЗА",
    description:
      "Мастер создаёт уникальный эскиз под твою идею и анатомию. Мы не работаем по шаблонам — каждый рисунок создаётся с нуля. На согласование эскиза уходит от 3 до 7 дней, и ты получаешь до двух итераций правок.",
    details: [
      { label: "Срок", value: "3–7 дней" },
      { label: "Правки", value: "До 2 итераций" },
      { label: "Формат", value: "Цифровой / бумага" },
    ],
  },
  {
    num: "03",
    label: "Сеанс",
    title: "СЕАНС ТАТУИРОВКИ",
    description:
      "Мы работаем только в стерильных условиях: одноразовые иглы, сертифицированные красители, автоклавная обработка инструментов. Студия проходит регулярные санитарные проверки. Твоя безопасность — это не опция, это стандарт.",
    details: [
      { label: "Стерильность", value: "Автоклав + одноразовые" },
      { label: "Красители", value: "Сертифицированные EU" },
      { label: "Оплата", value: "Депозит + баланс" },
    ],
  },
  {
    num: "04",
    label: "Уход",
    title: "УХОД ПОСЛЕ СЕАНСА",
    description:
      "После сеанса ты получишь подробную инструкцию по уходу, рекомендованные средства и доступ к мастеру через мессенджер в течение 30 дней. Правильный уход — половина результата. Мы на связи до полного заживления.",
    details: [
      { label: "Поддержка", value: "30 дней в мессенджере" },
      { label: "Заживление", value: "14–28 дней" },
      { label: "Коррекция", value: "Через 30+ дней" },
    ],
  },
];

export default function TimelineSection() {
  const [active, setActive] = useState(0);
  const ref = useScrollReveal();
  const current = steps[active];

  return (
    <section className="timeline-section" id="timeline">
      <div className="container">
        <div className="section-header scroll-reveal" ref={ref}>
          <p className="label">Процесс</p>
          <h2>Путь до сеанса</h2>
          <div className="section-divider" />
          <p style={{ marginTop: 16, maxWidth: 520, fontSize: 15, lineHeight: 1.7 }}>
            Кликни на шаг, чтобы узнать подробности каждого этапа.
          </p>
        </div>

        {/* Steps */}
        <div className="timeline-steps">
          {steps.map((step, i) => (
            <>
              <div
                key={step.num}
                className={`timeline-step${active === i ? " active" : ""}`}
                onClick={() => setActive(i)}
              >
                <div className="timeline-step-dot">{step.num}</div>
                <div className="timeline-step-label">{step.label}</div>
              </div>

              {i < steps.length - 1 && (
                <div key={`conn-${i}`} className="timeline-connector">
                  <div className={`timeline-connector-fill${active > i ? " active" : ""}`} />
                </div>
              )}
            </>
          ))}
        </div>

        {/* Content */}
        <div className="timeline-content" key={active}>
          <p className="label" style={{ marginBottom: 12 }}>Шаг {current.num}</p>
          <h3>{current.title}</h3>
          <p>{current.description}</p>
          <div className="timeline-content-meta">
            {current.details.map((d, i) => (
              <div key={i} className="timeline-meta-item">
                <div className="timeline-meta-label">{d.label}</div>
                <div className="timeline-meta-value">{d.value}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
