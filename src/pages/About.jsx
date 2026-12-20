
function About() {
  return (
    <main className="about-page">

      {/* Блок 1. О компании */}
      <section className="about-company">
        <div className="container">
          <div className="about-company__content">
            <span className="section-label">Компания</span>
            <h1>Гаруда Солюшн</h1>

            <p>
              Консалтинговая организация с разветвленной сетью партнеров
              в России и за ее пределами. Мы объединяем усилия деловых,
              общественных и политических структур с целью успешной
              реализации проектов любой сложности, оказываем деловое
              сопровождение инициативам партнеров.
            </p>
          </div>
        </div>
      </section>

      {/* Блок 2. Позиционирование */}
      <section className="about-positioning">
        <div className="container">
          <div className="about-section-heading">
            <span className="section-label">Наш подход</span>
            <h2>Позиционирование</h2>

            <p>
              Стремимся к надежному и взаимовыгодному сотрудничеству,
              формируя бизнес-проекты на международных рынках,
              используя наработанные решения и стратегии.
            </p>
          </div>

          <div className="about-feature-grid">

            {/* Карточка 1 */}
            <article className="about-feature-card">
              <div className="about-feature-card__image">
                <img src="/images/photo1.png" alt="" />
              </div>

              <div className="about-feature-card__content">
                <span className="section-label">01 / Компетенции</span>
                <h3>Компетенции и партнеры</h3>
                <p>
                  Предлагаем широкие компетенции, аналитические
                  инструменты и надежных зарубежных партнеров.
                </p>
              </div>
            </article>

            {/* Карточка 2 */}
            <article className="about-feature-card about-feature-card--reverse">
              <div className="about-feature-card__image">
                <img src="/images/photo2.png" alt="" />
              </div>

              <div className="about-feature-card__content">
                <span className="section-label">02 / Подход</span>
                <h3>Индивидуальный подход</h3>
                <p>
                  Обеспечиваем индивидуальный подход и формируем
                  исключительные предложения исходя из целей
                  и потребностей Заказчика.
                </p>
              </div>
            </article>

          </div>
        </div>
      </section>

      {/* Блок 3. Миссия */}
      <section className="about-mission">
        <div className="container">

          <div className="about-section-heading">
            <span className="section-label">Наша цель</span>
            <h2>Миссия</h2>

            <p>
              Поддерживать рост и развитие совместных проектных инициатив.
              Предлагать комплексные решения для достижения ключевых целей
              и задач Вашего бизнеса.
            </p>
          </div>

          <div className="about-feature-grid">

            {/* Карточка 3 */}
            <article className="about-feature-card">
              <div className="about-feature-card__image">
                <img src="/images/photo3.png" alt="" />
              </div>

              <div className="about-feature-card__content">
                <span className="section-label">03 / Экспертиза</span>
                <h3>Глубокое понимание рынков</h3>
                <p>
                  Используем глубокое понимание рынков,
                  административные ресурсы и возможности для развития.
                </p>
              </div>
            </article>

            {/* Карточка 4 */}
            <article className="about-feature-card about-feature-card--reverse">
              <div className="about-feature-card__image">
                <img src="/images/photo4.png" alt="" />
              </div>

              <div className="about-feature-card__content">
                <span className="section-label">04 / Партнерство</span>
                <h3>Стратегическое сотрудничество</h3>
                <p>
                  Наша цель — поддерживать стратегическое сотрудничество
                  в различных секторах экономики, способствуя устойчивому
                  развитию деловых игроков.
                </p>
              </div>
            </article>

          </div>
        </div>
      </section>

    </main>
  );
}

export default About;
