
import { Link } from "react-router-dom";

function Cooperation() {
  const cooperationAreas = [
    {
      number: "01",
      title: "Международный бизнес-консалтинг",
      description:
        "Помогаем компаниям планировать и организовывать деятельность на зарубежных рынках. Разрабатываем стратегии выхода, содействуем установлению деловых связей и сопровождаем международные проекты.",
      image: "/images/consulting.png",
      imageAlt: "Международный бизнес-консалтинг",
      servicesTitle: "Стратегия и сопровождение",
      services: [
        "Разработка стратегий выхода на зарубежные рынки",
        "Юридическое и административное сопровождение сделок",
        "Поддержка экспортно-импортных операций",
        "Поиск зарубежных контрагентов и взаимодействие с ними",
        "Содействие в решении организационных и логистических вопросов",
      ],
    },
    {
      number: "02",
      title: "Исследования и аналитика",
      description:
        "Изучаем рынки, отрасли и целевые аудитории, чтобы помочь бизнесу лучше ориентироваться в международной деловой среде. Предоставляем аналитическую основу для оценки перспектив и подготовки управленческих решений.",
      image: "/images/analytics.png",
      imageAlt: "Исследования и аналитика рынков",
      servicesTitle: "Исследовательские инструменты",
      services: [
        "Социологические и отраслевые исследования",
        "Маркетинговые исследования и анализ целевой аудитории",
        "Методы CAPI, CATI и CAWI",
        "Организация фокус-групп",
        "Анализ рыночного потенциала и конкурентной среды",
        "Подготовка аналитических отчетов",
      ],
    },
    {
      number: "03",
      title: "Бизнес-миссии и международные мероприятия",
      description:
        "Организуем деловые мероприятия, которые помогают компаниям устанавливать профессиональные контакты, знакомиться с потенциальными партнёрами и развивать международное сотрудничество.",
      image: "/images/missions.png",
      imageAlt: "Международные бизнес-миссии и мероприятия",
      servicesTitle: "Организация и деловое взаимодействие",
      services: [
        "Проведение международных бизнес-миссий",
        "Подбор потенциальных партнёров и организация переговоров",
        "MICE-сопровождение деловых поездок и мероприятий",
        "Организация форумов, выставок и отраслевых конференций",
        "Содействие в установлении B2B- и B2G-контактов",
      ],
    },
    {
      number: "04",
      title: "Продвижение IT-решений и технологий",
      description:
        "Содействуем выходу российских технологических компаний на зарубежные рынки. Помогаем находить потенциальных заказчиков и партнёров, выстраивать позиционирование и развивать международное присутствие.",
      image: "/images/it.png",
      imageAlt: "Продвижение IT-решений на международных рынках",
      servicesTitle: "Развитие технологических проектов",
      services: [
        "Продвижение высокотехнологичных решений",
        "Подготовка IT-компаний к выходу на зарубежные рынки",
        "Поиск международных дистрибьюторов и интеграторов",
        "Содействие в установлении контактов с потенциальными заказчиками",
        "Маркетинговое сопровождение и позиционирование продуктов",
      ],
    },
  ];

  return (
    <main className="cooperation-page">

      {/* Вводный блок */}

      <section className="cooperation-intro">
        <div className="container">
          <span className="section-label">
            ФОРМАТЫ РАБОТЫ
          </span>

          <h1>
            Возможности для развития
            <span> вашего бизнеса</span>
          </h1>

          <p>
            От разработки стратегии и изучения зарубежных рынков
            до организации деловых мероприятий и продвижения
            технологических решений. Подбираем направления
            сотрудничества с учётом задач каждого проекта.
          </p>
        </div>
      </section>

      {/* Направления сотрудничества */}

      <section className="cooperation-areas">
        <div className="container">

          {cooperationAreas.map((area, index) => (
            <article
              className={`cooperation-section ${
                index % 2 !== 0
                  ? "cooperation-section--alternate"
                  : ""
              }`}
              key={area.number}
            >
              <div className="cooperation-section__header">
                <span className="cooperation-section__number">
                  {area.number}
                </span>

                <h2>{area.title}</h2>
              </div>

              <div
                className={`cooperation-section__layout ${
                  index % 2 !== 0
                    ? "cooperation-section__layout--reverse"
                    : ""
                }`}
              >
                <div className="cooperation-section__content">

                  <p className="cooperation-section__description">
                    {area.description}
                  </p>

                  <div className="cooperation-service-group">
                    <h3>{area.servicesTitle}</h3>

                    <ul>
                      {area.services.map((service) => (
                        <li key={service}>{service}</li>
                      ))}
                    </ul>
                  </div>

                </div>

                <div className="cooperation-section__image image-placeholder">
                  <img
                    src={area.image}
                    alt={area.imageAlt}
                  />
                </div>
              </div>
            </article>
          ))}

        </div>
      </section>

      {/* Призыв к действию */}

      <section className="cooperation-cta">
        <div className="container">
          <div className="cooperation-cta__content">
            <span className="section-label">
              ОБСУДИМ ВАШУ ЗАДАЧУ
            </span>

            <h2>
              Найдём подходящий формат
              <span> сотрудничества</span>
            </h2>

            <p>
              Расскажите о своих целях и планах.
              Обсудим, какие возможности международного
              сотрудничества могут быть полезны вашему бизнесу.
            </p>

            <Link
              to="/contacts"
              className="cooperation-cta__button"
            >
              Обсудить проект <span>↗</span>
            </Link>
          </div>
        </div>
      </section>

    </main>
  );
}

export default Cooperation;
