
function Activities() {
  const services = [
    {
      number: "01",
      title: "Доступ к рынкам",
      description:
        "Обеспечиваем доступ к международным рынкам и качественной сети контрагентов для реализации коммерческих задач.",
    },
    {
      number: "02",
      title: "Деловое сопровождение",
      description:
        "Предоставляем консалтинговую, юридическую и административную поддержку на всех этапах проекта.",
    },
    {
      number: "03",
      title: "Исследования и аналитика",
      description:
        "Проводим социологические и отраслевые исследования для принятия обоснованных управленческих решений.",
    },
    {
      number: "04",
      title: "Экспорт / импорт",
      description:
        "Обеспечиваем полное сопровождение экспортных и импортных сделок продовольственной, сельскохозяйственной и иной отраслевой продукции.",
    },
    {
      number: "05",
      title: "Бизнес-миссии",
      description:
        "Организуем представительные экономические и отраслевые форумы с участием лидеров рынка в области ИКТ, кибербезопасности, торговли и промышленности.",
    },
  ];

  const cooperation = [
    {
      label: "Начало",
      title: "Бизнес-миссии",
      description:
        "Компания предлагает организацию бизнес-миссий для своих партнеров. Предоставляем консалтинговую и MICE-поддержку, включая планирование встреч, подбор местных компаний и решение логистических вопросов.",
      imageLabel: "original code\activity_files\activity-office.png",
      image: "images/activity-office.png",
    },
    {
      label: "Продвижение",
      title: "Направления сотрудничества",
      description:
        "Управление проектами в различных отраслях, продвижение продукта на зарубежных рынках. Взаимодействие с ключевыми партнерами в области промышленности и торговли, предлагая комплексные решения и стратегии для реализации деловых интересов Заказчика.",
      imageLabel: "original code\activity_files\activity-analytics.png",
      image: "images/activity-analytics.png",
    },
    {
      label: "Реализация",
      title: "Экспорт / импорт",
      description:
        "Анализируем тренды, разрабатываем стратегии, оказываем поддержку на всех этапах. Реализуем комплекс мер для успешной реализации ВЭД, взаимодействуя с надежными поставщиками, обеспечивая качество и минимизацию рисков.",
      imageLabel: "original code\activity_files\activity-plane.png",
      image: "images/activity-plane.png",
    },
  ];

  const specializations = [
    {
      title: "Форумы и бизнес-миссии",
      videoLabel: "Видео 1",
    },
    {
      title: "Экспорт и импорт",
      videoLabel: "Видео 2",
    },
    {
      title: "IT проекты",
      videoLabel: "Видео 3",
    },
    {
      title: "Туризм",
      videoLabel: "Видео 4",
    },
  ];

  return (
    <main className="activities-page">
      {/* Первый блок. Ключевые услуги */}
      <section className="activities-services">
        <div className="container">
          <div className="activities-heading">
            <span className="section-label">Гаруда Солюшн</span>
            <h1>Ключевые услуги</h1>
            <p>
              Комплексная поддержка бизнеса на международных рынках:
              от аналитики и поиска партнеров до реализации проектов.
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

                <span className="activities-service__arrow">↗</span>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Второй блок. Направления сотрудничества */}
      <section className="activities-cooperation">
        <div className="container">
          <div className="activities-heading">
            <span className="section-label">Наши возможности</span>
            <h2>Направления сотрудничества</h2>
          </div>

          <div className="activities-cooperation__list">
            {cooperation.map((item, index) => (
              <article
                className={`activities-cooperation__item ${
                  index % 2 !== 0 ? "activities-cooperation__item--reverse" : ""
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
                    <img src={item.image} alt={item.imageLabel} />
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Третий блок. Специализация */}
      <section className="activities-specialization">
        <div className="container">
          <div className="activities-heading">
            <span className="section-label">Экспертиза</span>
            <h2>Специализируемся</h2>
            <p>
              Работаем с различными отраслями и направлениями
              международного сотрудничества.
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
                  <span className="activities-specialization__play">▶</span>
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
