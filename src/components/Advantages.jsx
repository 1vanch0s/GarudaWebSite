import { Link } from "react-router-dom";

const advantages = [
  {
    number: "01",
    title: "Погружаемся в задачу",
    description:
      "Изучаем цели компании, особенности бизнеса и ожидания от международного проекта. Определяем ключевые вопросы, которые предстоит решить.",
    icon: "◎",
  },
  {
    number: "02",
    title: "Изучаем рынок и возможности",
    description:
      "Анализируем целевые рынки, отраслевую среду и потенциальных партнёров. Формируем представление о возможностях и условиях работы.",
    icon: "⌕",
  },
  {
    number: "03",
    title: "Формируем план действий",
    description:
      "Подбираем необходимые инструменты, определяем направления взаимодействия и формируем последовательность дальнейших шагов.",
    icon: "◇",
  },
  {
    number: "04",
    title: "Сопровождаем реализацию",
    description:
      "Координируем взаимодействие участников проекта, поддерживаем деловые контакты и помогаем решать организационные вопросы.",
    icon: "↗",
  },
];

function Advantages() {
  return (
    <section className="advantages" id="advantages">
      <div className="container">
        <div className="advantages__heading">
          <span className="section-label">ПОДХОД К СОТРУДНИЧЕСТВУ</span>
          <h2>
            От задачи
            <span> к реализации проекта</span>
          </h2>
          <p>
            Выстраиваем работу последовательно: разбираемся
            в потребностях бизнеса, изучаем возможности рынка
            и помогаем организовать реализацию международных
            инициатив.
          </p>
        </div>

        <div className="advantages__grid">
          {/* Декоративная дорожка, соединяющая этапы */}
          <svg
            className="advantages__path"
            viewBox="0 0 1200 260"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            <path
              d="M150 170 C260 170 280 75 450 75 S650 170 750 170 S950 75 1050 75"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeDasharray="5 9"
              strokeLinecap="round"
            />

            <circle cx="150" cy="170" r="5" />
            <circle cx="450" cy="75" r="5" />
            <circle cx="750" cy="170" r="5" />
            <circle cx="1050" cy="75" r="5" />
          </svg>

          {advantages.map((item, index) => (
            <article
              className={`advantage-card advantage-card--step-${index + 1}`}
              key={item.number}
            >
              <div className="advantage-card__top">
                <span className="advantage-card__number">{item.number}</span>
                <span className="advantage-card__icon">{item.icon}</span>
              </div>

              <h3>{item.title}</h3>
              <p>{item.description}</p>
            </article>
          ))}
        </div>

        <div className="advantages__footer">
          <Link to="/cooperation" className="advantages__link">
            Подробнее о сотрудничестве <span>↗</span>
          </Link>
        </div>
      </div>
    </section>
  );
}

export default Advantages;