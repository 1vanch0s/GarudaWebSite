
function Activities() {
  const services = [
    {
      number: "01",
      title: "Выход на международные рынки",
      description:
        "Помогаем оценить потенциал зарубежных рынков, изучить конкурентную среду и определить возможности для развития бизнеса за рубежом.",
    },
    {
      number: "02",
      title: "Поиск партнёров и деловые связи",
      description:
        "Подбираем потенциальных зарубежных партнёров, дистрибьюторов и интеграторов. Помогаем выстраивать деловые контакты и организовывать взаимодействие с компаниями на целевых рынках.",
    },
    {
      number: "03",
      title: "Исследования и аналитика",
      description:
        "Изучаем отрасли, рыночную ситуацию и потребности целевой аудитории. Готовим аналитические материалы, которые помогают принимать решения на основе данных.",
    },
    {
      number: "04",
      title: "Экспорт и импорт",
      description:
        "Сопровождаем международные торговые проекты: от поиска контрагентов и изучения условий поставок до решения организационных вопросов экспортно-импортных операций.",
    },
    {
      number: "05",
      title: "Бизнес-миссии и международные мероприятия",
      description:
        "Организуем деловые миссии, отраслевые форумы и встречи с представителями бизнеса. Помогаем участникам находить точки соприкосновения и развивать международное сотрудничество.",
    },
  ];

  const cooperation = [
    {
      label: "Этап 01",
      title: "Исследование и подготовка",
      description:
        "Изучаем особенности целевого рынка, анализируем отрасль и конкурентную среду, определяем потенциальные возможности для развития. Помогаем сформировать стратегию выхода на рынок с учётом задач и специфики бизнеса.",
      image: "images/activity-office.png",
      imageAlt: "Деловая встреча и обсуждение международного проекта",
    },
    {
      label: "Этап 02",
      title: "Поиск партнёров и продвижение",
      description:
        "Организуем взаимодействие с потенциальными зарубежными партнёрами, представителями отраслевых объединений и деловых структур. Содействуем продвижению продукции и решений на международных рынках.",
      image: "images/activity-analytics.png",
      imageAlt: "Аналитика и развитие международного сотрудничества",
    },
    {
      label: "Этап 03",
      title: "Сопровождение и реализация",
      description:
        "Поддерживаем международные проекты на практических этапах: координируем взаимодействие сторон, помогаем решать организационные и административные вопросы, сопровождаем экспортно-импортные операции.",
      image: "images/activity-plane.png",
      imageAlt: "Международная торговля и логистика",
    },
  ];

  const specializations = [
    {
      title: "Форумы и деловые мероприятия",
      videoLabel: "Видео 1",
    },
    {
      title: "Международная торговля",
      videoLabel: "Видео 2",
    },
    {
      title: "IT и высокие технологии",
      videoLabel: "Видео 3",
    },
    {
      title: "Международный туризм",
      videoLabel: "Видео 4",
    },
  ];

  return (
    <main className="activities-page">

      {/* Блок 1. Ключевые направления */}

      <section className="activities-services">
        <div className="container">

          <div className="activities-heading">
            <span className="section-label">
              НАПРАВЛЕНИЯ ДЕЯТЕЛЬНОСТИ
            </span>

            <h1>
              Решаем задачи международного
              <span> развития бизнеса</span>
            </h1>

            <p>
              Помогаем компаниям находить возможности для
              международного развития: изучаем рынки, выстраиваем
              деловые связи и сопровождаем проекты на разных этапах
              реализации.
            </p>
          </div>

          <div className="activities-services__list">
            {services.map((service) => (
              <article
                className="activities-service"
                key={service.number}
              >
                <span className="activities-service__number">
                  {service.number}.
                </span>

                <div className="activities-service__content">
                  <h2>{service.title}</h2>
                  <p>{service.description}</p>
                </div>

                <span className="activities-service__arrow">
                  ↗
                </span>
              </article>
            ))}
          </div>

        </div>
      </section>

      {/* Блок 2. Как мы работаем */}

      <section className="activities-cooperation">
        <div className="container">

          <div className="activities-heading">
            <span className="section-label">
              ПОДХОД К РАБОТЕ
            </span>

            <h2>
              От идеи до реализации
              <span> международного проекта</span>
            </h2>

            <p>
              Подключаемся к решению задач на разных этапах
              международного развития бизнеса — от изучения рынка
              и поиска возможностей до организации взаимодействия
              с зарубежными партнёрами.
            </p>
          </div>

          <div className="activities-cooperation__list">
            {cooperation.map((item, index) => (
              <article
                className={`activities-cooperation__item ${
                  index % 2 !== 0
                    ? "activities-cooperation__item--reverse"
                    : ""
                }`}
                key={item.title}
              >
                <div className="activities-cooperation__content">

                  <span className="activities-cooperation__label">
                    {item.label}
                  </span>

                  <h3>{item.title}</h3>

                  <p>{item.description}</p>

                </div>

                <div className="activities-cooperation__image image-placeholder">
                  <img
                    src={item.image}
                    alt={item.imageAlt}
                  />
                </div>

              </article>
            ))}
          </div>

        </div>
      </section>

      {/* Блок 3. Отрасли и направления работы */}

      <section className="activities-specialization">
        <div className="container">

          <div className="activities-heading">
            <span className="section-label">
              ОТРАСЛЕВАЯ ЭКСПЕРТИЗА
            </span>

            <h2>
              Отрасли и направления
              <span> работы</span>
            </h2>

            <p>
              Объединяем отраслевую экспертизу и международные
              деловые связи, помогая компаниям развивать проекты
              в различных направлениях экономики.
            </p>
          </div>

          <div className="activities-specialization__grid">
            {specializations.map((item) => (
              <article
                className="activities-specialization__card"
                key={item.title}
              >
                <div className="activities-specialization__video image-placeholder">
                  <span>{item.videoLabel}</span>

                  <span className="activities-specialization__play">
                    ▶
                  </span>
                </div>

                <h3>{item.title}</h3>
              </article>
            ))}
          </div>

        </div>
      </section>

    </main>
  );
}

export default Activities;
