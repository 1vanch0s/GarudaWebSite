
import { Link } from "react-router-dom";

const services = [
  {
    number: "01",
    title: "Выход на зарубежные рынки",
    description:
      "Помогаем оценить перспективы международного развития и подготовить стратегию выхода на новые рынки.",
    tags: ["Анализ рынков", "Стратегия", "Исследования"],
  },
  {
    number: "02",
    title: "Поиск международных партнёров",
    description:
      "Находим потенциальных партнёров, дистрибьюторов и интеграторов для развития вашего бизнеса за рубежом.",
    tags: ["B2B-контакты", "Дистрибьюторы", "Интеграторы"],
  },
  {
    number: "03",
    title: "Экспорт и импорт",
    description:
      "Сопровождаем международные торговые проекты и помогаем выстраивать деловые отношения с зарубежными компаниями.",
    tags: ["Экспорт", "Импорт", "Сопровождение"],
  },
  {
    number: "04",
    title: "Международные проекты",
    description:
      "Организуем бизнес-миссии, отраслевые мероприятия и содействуем развитию международных инициатив.",
    tags: ["Бизнес-миссии", "Форумы", "IT-проекты"],
  },
];

function Services() {
  return (
    <section className="services" id="services">
      <div className="container">

        <div className="services__heading">
          <span className="section-label">
            ЧЕМ МЫ МОЖЕМ ПОМОЧЬ
          </span>

          <h2>
            Решения для международного
            <span> развития бизнеса</span>
          </h2>

          <p>
            Объединяем экспертизу, деловые связи и практический
            опыт, чтобы помогать компаниям реализовывать
            проекты на зарубежных рынках.
          </p>
        </div>

        <div className="services__grid">
          {services.map((service) => (
            <article className="service-card" key={service.number}>

              <span className="service-card__number">
                {service.number}
              </span>

              <h3>{service.title}</h3>

              <p>{service.description}</p>

              <div className="service-card__tags">
                {service.tags.map((tag) => (
                  <span key={tag}>{tag}</span>
                ))}
              </div>

              <Link to="/activities" className="service-card__link">
                Узнать подробнее <span>↗</span>
              </Link>

            </article>
          ))}
        </div>
          <div className="services__footer">
          <Link to="/contacts" className="services__button">
            Обсудить ваш проект <span>↗</span>
          </Link>
</div>

      </div>
    </section>
  );
}

export default Services;
