
function About() {
  return (
    <main className="about-page">

      {/* Блок 1. О компании */}
      <section className="about-company">
        <div className="container">
          <div className="about-company__content">
            <span className="section-label">О КОМПАНИИ</span>

            <h1>Гаруда Солюшн</h1>

            <p>
              Garuda Solution — консалтинговая организация,
              объединяющая деловые связи, отраслевую экспертизу
              и международное партнёрство. Мы работаем с компаниями
              и организациями в России и за её пределами, помогая
              развивать международные проекты и реализовывать
              деловые инициативы.
            </p>
          </div>
        </div>
      </section>

      {/* Блок 2. Позиционирование */}
      <section className="about-positioning">
        <div className="container">
          <div className="about-section-heading">
            <span className="section-label">НАШИ ВОЗМОЖНОСТИ</span>

            <h2>Объединяем экспертизу и международные связи</h2>

            <p>
              В основе нашей работы — понимание задач бизнеса,
              аналитический подход и взаимодействие с зарубежными
              партнёрами. Это позволяет находить решения с учётом
              целей и особенностей каждого проекта.
            </p>
          </div>

          <div className="about-feature-grid">

            {/* Карточка 1 */}
            <article className="about-feature-card">
              <div className="about-feature-card__image">
                <img src="/images/photo1.png" alt="Компетенции и партнёрская сеть" />
              </div>

              <div className="about-feature-card__content">
                <span className="section-label">01 / КОМПЕТЕНЦИИ</span>

                <h3>Экспертиза и партнёрская сеть</h3>

                <p>
                  Объединяем профессиональные компетенции,
                  аналитические инструменты и сеть зарубежных
                  партнёров для решения задач международного
                  развития бизнеса.
                </p>
              </div>
            </article>

            {/* Карточка 2 */}
            <article className="about-feature-card about-feature-card--reverse">
              <div className="about-feature-card__image">
                <img src="/images/photo2.png" alt="Индивидуальный подход к проектам" />
              </div>

              <div className="about-feature-card__content">
                <span className="section-label">02 / ПОДХОД</span>

                <h3>Решения под задачи бизнеса</h3>

                <p>
                  Учитываем цели, потребности и особенности
                  каждого заказчика. Формируем индивидуальные
                  предложения и подбираем инструменты
                  для реализации конкретных инициатив.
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
            <span className="section-label">НАША МИССИЯ</span>

            <h2>Создаём условия для развития совместных проектов</h2>

            <p>
              Наша задача — поддерживать международные инициативы,
              помогать находить возможности для сотрудничества
              и предлагать комплексные решения для достижения
              целей бизнеса.
            </p>
          </div>

          <div className="about-feature-grid">

            {/* Карточка 3 */}
            <article className="about-feature-card">
              <div className="about-feature-card__image">
                <img src="/images/photo3.png" alt="Понимание международных рынков" />
              </div>

              <div className="about-feature-card__content">
                <span className="section-label">03 / ЭКСПЕРТИЗА</span>

                <h3>Понимание международных рынков</h3>

                <p>
                  Изучаем особенности зарубежных рынков,
                  деловую среду и условия взаимодействия.
                  Используем накопленный опыт и партнёрские
                  возможности для развития проектов.
                </p>
              </div>
            </article>

            {/* Карточка 4 */}
            <article className="about-feature-card about-feature-card--reverse">
              <div className="about-feature-card__image">
                <img src="/images/photo4.png" alt="Стратегическое сотрудничество" />
              </div>

              <div className="about-feature-card__content">
                <span className="section-label">04 / ПАРТНЁРСТВО</span>

                <h3>Долгосрочное сотрудничество</h3>

                <p>
                  Выстраиваем взаимодействие между деловыми
                  партнёрами и организациями, поддерживая
                  совместные инициативы и развитие
                  международных деловых связей.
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
