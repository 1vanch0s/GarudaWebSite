
function Hero() {
  return (
    <section className="hero">
      <div className="container hero__inner">

        <div className="hero__content">
          <span className="hero__eyebrow">
            GARUDA SOLUTION · BUSINESS CONSULTING
          </span>

          <h1>
            Помогаем бизнесу
            <span> выходить на международные рынки</span>
          </h1>

          <p className="hero__description">
            Находим зарубежных партнёров, сопровождаем международные
            проекты и помогаем компаниям осваивать новые рынки.
          </p>

          <div className="hero__actions">
            <a href="#contacts" className="hero__button">
              Обсудить проект
            </a>

            <a href="#services" className="hero__link">
              Наши направления →
            </a>
          </div>
        </div>

        <div className="hero__visual">
          <div className="hero__globe">
            <div className="hero__globe-inner">
              <span>GLOBAL</span>
              <strong>BUSINESS</strong>
            </div>
          </div>

          <div className="hero__tag hero__tag--top">
            Международные связи
          </div>

          <div className="hero__tag hero__tag--bottom">
            Новые возможности
          </div>
        </div>

      </div>
    </section>
  );
}

export default Hero;
