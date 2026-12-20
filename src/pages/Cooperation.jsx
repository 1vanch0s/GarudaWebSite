
function Cooperation() {
  const consultingServices = [
    "Разработка стратегий выхода на зарубежные рынки",
    "Юридическое и административное сопровождение сделок",
    "Поддержка экспортно-импортных операций (поиск контрагентов, минимизация рисков, логистика)",
  ];

  const researchServices = [
    "Социологические, отраслевые и маркетинговые исследования (CAPI, CATI, CAWI, фокус-группы)",
    "Анализ рыночного потенциала и конкурентной среды",
    "Подготовка аналитических отчетов для принятия решений",
  ];

  const missionServices = [
    "Проведение бизнес-миссий (подбор партнеров, MICE, переговоры)",
    "Участие и организация форумов, выставок, отраслевых конференций",
    "Содействие в установлении B2B и B2G контактов",
  ];

  const itServices = [
    "Продвижение высокотехнологичных решений",
    "Выход IT-компаний на международные рынки",
    "Поиск дистрибьюторов и интеграторов за рубежом",
    "Маркетинговое сопровождение и позиционирование продукта",
  ];

  return (
    <main className="cooperation-page">
      {/* Заголовок страницы */}
      <section className="cooperation-intro">
        <div className="container">
          <span className="section-label">Гаруда Солюшн</span>
          <h1>Направления сотрудничества</h1>
          <p>
            Комплексные решения для развития международного бизнеса,
            организации мероприятий и продвижения технологий
            на зарубежных рынках.
          </p>
        </div>
      </section>

      {/* Направление 1. Бизнес-консалтинг */}
      <section className="cooperation-section">
        <div className="container">
          <div className="cooperation-section__header">
            <span className="cooperation-section__number">01</span>
            <h2>
              Международный бизнес-консалтинг и сопровождение
            </h2>
          </div>

          <div className="cooperation-section__layout">
            <div className="cooperation-section__content">
              <div className="cooperation-service-group">
                <h3>Стратегия и сопровождение</h3>

                <ul>
                  {consultingServices.map((service) => (
                    <li key={service}>{service}</li>
                  ))}
                </ul>
              </div>

              <div className="cooperation-service-group">
                <h3>Исследования и аналитика</h3>

                <ul>
                  {researchServices.map((service) => (
                    <li key={service}>{service}</li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Заглушка для consulting.png */}
            <div className="cooperation-section__image image-placeholder">
              <img src="images/consulting.png" alt="Фото 1 — Бизнес-консалтинг" />
            </div>
          </div>
        </div>
      </section>

      {/* Направление 2. Деловые миссии */}
      <section className="cooperation-section cooperation-section--alternate">
        <div className="container">
          <div className="cooperation-section__header">
            <span className="cooperation-section__number">02</span>
            <h2>
              Организация деловых миссий и международных мероприятий
            </h2>
          </div>

          <div className="cooperation-section__layout cooperation-section__layout--reverse">
            <div className="cooperation-section__content">
              <div className="cooperation-service-group">
                <h3>Международные мероприятия</h3>

                <ul>
                  {missionServices.map((service) => (
                    <li key={service}>{service}</li>
                  ))}
                </ul>
              </div>

              <div className="cooperation-service-group">
                <h3>Продвижение IT-решений</h3>

                <ul>
                  {itServices.map((service) => (
                    <li key={service}>{service}</li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Заглушка для missions.png */}
            <div className="cooperation-section__image image-placeholder">
              <img src="images/missions.png" alt="Фото 2 — Деловые миссии" />
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}

export default Cooperation;
