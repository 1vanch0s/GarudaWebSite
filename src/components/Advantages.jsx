
const advantages = [
  {
    number: "01",
    title: "Международная сеть контактов",
    description:
      "Используем партнёрские связи в России и за рубежом для поиска возможностей и развития делового сотрудничества.",
    icon: "◎",
  },
  {
    number: "02",
    title: "Комплексное сопровождение",
    description:
      "Помогаем на разных этапах международного проекта: от исследования рынка до организации деловых контактов.",
    icon: "↗",
  },
  {
    number: "03",
    title: "Аналитика и экспертиза",
    description:
      "Изучаем зарубежные рынки, анализируем целевую аудиторию и помогаем оценивать перспективы развития.",
    icon: "⌕",
  },
  {
    number: "04",
    title: "Индивидуальные решения",
    description:
      "Учитываем специфику бизнеса, цели и особенности проекта, формируя подходящие варианты сотрудничества.",
    icon: "◇",
  },
];

function Advantages() {
  return (
    <section className="advantages" id="advantages">
      <div className="container">

        <div className="advantages__heading">
          <span className="section-label">
            НАШ ПОДХОД
          </span>

          <h2>
            Международные задачи.
            <span> Продуманные решения.</span>
          </h2>

          <p>
            Объединяем деловые связи, отраслевую экспертизу
            и аналитический подход для реализации
            международных проектов.
          </p>
        </div>

        <div className="advantages__grid">
          {advantages.map((item) => (
            <article className="advantage-card" key={item.number}>

              <div className="advantage-card__top">
                <span className="advantage-card__number">
                  {item.number}
                </span>

                <span className="advantage-card__icon">
                  {item.icon}
                </span>
              </div>

              <h3>{item.title}</h3>

              <p>{item.description}</p>

            </article>
          ))}
        </div>

      </div>
    </section>
  );
}

export default Advantages;
