import { useState } from "react";

const niches = {
  B2B: [
    "IT и технологии",
    "Производство и промышленность",
    "Оптовая торговля",
    "Логистика и транспорт",
    "Строительство и недвижимость",
    "Консалтинг и услуги",
    "Другое",
  ],
  B2C: [
    "Розничная торговля",
    "Интернет-магазины",
    "Туризм и гостиничный бизнес",
    "Образование",
    "Услуги для населения",
    "Производство потребительских товаров",
    "Другое",
  ],
  B2G: [
    "IT и цифровые решения",
    "Строительство и инфраструктура",
    "Промышленность",
    "Безопасность",
    "Транспорт и логистика",
    "Консалтинг",
    "Другое",
  ],
};

const businessTypes = [
  {
    value: "B2B",
    title: "B2B",
    description: "Работа с другими компаниями",
  },
  {
    value: "B2C",
    title: "B2C",
    description: "Продажа товаров и услуг клиентам",
  },
  {
    value: "B2G",
    title: "B2G",
    description: "Работа с государственным сектором",
  },
];

const turnovers = [
  "До 10 млн ₽",
  "10–50 млн ₽",
  "50–100 млн ₽",
  "100–500 млн ₽",
  "500 млн – 1 млрд ₽",
  "Более 1 млрд ₽",
  "Пока нет оборота",
];

function Quiz() {
  const [step, setStep] = useState(0);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const [answers, setAnswers] = useState({
    businessType: "",
    niche: "",
    turnover: "",
    name: "",
    company: "",
    contact: "",
  });

  function updateAnswer(field, value) {
    setAnswers((previous) => ({
      ...previous,
      [field]: value,
    }));
  }

  function selectBusinessType(value) {
    setAnswers((previous) => ({
      ...previous,
      businessType: value,
      niche: "",
    }));
  }

  function goNext() {
    setStep((previous) => previous + 1);
  }

  function goBack() {
    setStep((previous) => previous - 1);
  }

  function handleSubmit(event) {
    event.preventDefault();

    // Данные пока никуда не отправляем.
    setIsSubmitted(true);
  }

  const progress = (step / 4) * 100;

  return (
    <section className="quiz-section" id="quiz">
      <div className="container">
        <div className="quiz">
          {!isSubmitted ? (
            <>
              <div className="quiz__intro">
                <span className="quiz__eyebrow">
                  GARUDA SOLUTION · BUSINESS QUIZ
                </span>

                <h2>Подберём решение для вашего бизнеса</h2>

                <p>
                  Ответьте на несколько вопросов, чтобы мы лучше
                  поняли задачи вашей компании.
                </p>
              </div>

              <div className="quiz__content">
                <div className="quiz__top">
                  <span>
                    {step === 0
                      ? "ВСЕГО 4 ШАГА"
                      : `ШАГ ${step} ИЗ 4`}
                  </span>

                  {step > 0 && (
                    <span>{Math.round(progress)}%</span>
                  )}
                </div>

                <div className="quiz__progress">
                  <div
                    className="quiz__progress-fill"
                    style={{ width: `${progress}%` }}
                  />
                </div>

                {step === 0 && (
                  <div className="quiz__start">
                    <div className="quiz__start-icon">✦</div>

                    <h3>Расскажите немного о своей компании</h3>

                    <p>
                      Это займёт не больше минуты. Мы зададим
                      несколько простых вопросов и предложим
                      обсудить подходящие направления сотрудничества.
                    </p>

                    <button
                      className="quiz__button"
                      onClick={goNext}
                    >
                      Начать <span>→</span>
                    </button>
                  </div>
                )}

                {step === 1 && (
                  <div className="quiz__question">
                    <h3>Какой тип бизнеса вы представляете?</h3>
                    <p className="quiz__hint">
                      Выберите основной формат работы компании.
                    </p>

                    <div className="quiz__options quiz__options--three">
                      {businessTypes.map((type) => (
                        <button
                          key={type.value}
                          className={`quiz__option ${
                            answers.businessType === type.value
                              ? "is-selected"
                              : ""
                          }`}
                          onClick={() =>
                            selectBusinessType(type.value)
                          }
                        >
                          <strong>{type.title}</strong>
                          <span>{type.description}</span>
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                {step === 2 && (
                  <div className="quiz__question">
                    <h3>В какой сфере работает ваша компания?</h3>
                    <p className="quiz__hint">
                      Выберите нишу, которая лучше всего описывает
                      вашу деятельность.
                    </p>

                    <div className="quiz__options">
                      {niches[answers.businessType]?.map((niche) => (
                        <button
                          key={niche}
                          className={`quiz__option ${
                            answers.niche === niche
                              ? "is-selected"
                              : ""
                          }`}
                          onClick={() => updateAnswer("niche", niche)}
                        >
                          <span>{niche}</span>
                          <span className="quiz__option-arrow">→</span>
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                {step === 3 && (
                  <div className="quiz__question">
                    <h3>Какой годовой оборот вашей компании?</h3>
                    <p className="quiz__hint">
                      Укажите примерный диапазон в рублях.
                    </p>

                    <div className="quiz__options quiz__options--two">
                      {turnovers.map((turnover) => (
                        <button
                          key={turnover}
                          className={`quiz__option ${
                            answers.turnover === turnover
                              ? "is-selected"
                              : ""
                          }`}
                          onClick={() =>
                            updateAnswer("turnover", turnover)
                          }
                        >
                          <span>{turnover}</span>
                          <span className="quiz__option-arrow">→</span>
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                {step === 4 && (
                  <div className="quiz__question">
                    <h3>Остался последний шаг</h3>
                    <p className="quiz__hint">
                      Оставьте контакты, чтобы обсудить возможности
                      сотрудничества.
                    </p>

                    <form
                      className="quiz__form"
                      onSubmit={handleSubmit}
                    >
                      <label>
                        Ваше имя *
                        <input
                          type="text"
                          placeholder="Как к вам обращаться?"
                          value={answers.name}
                          onChange={(event) =>
                            updateAnswer("name", event.target.value)
                          }
                          required
                        />
                      </label>

                      <label>
                        Компания
                        <input
                          type="text"
                          placeholder="Название компании"
                          value={answers.company}
                          onChange={(event) =>
                            updateAnswer("company", event.target.value)
                          }
                        />
                      </label>

                      <label>
                        Телефон или email *
                        <input
                          type="text"
                          placeholder="Как с вами связаться?"
                          value={answers.contact}
                          onChange={(event) =>
                            updateAnswer("contact", event.target.value)
                          }
                          required
                        />
                      </label>

                      <button className="quiz__button" type="submit">
                        Завершить <span>→</span>
                      </button>
                    </form>
                  </div>
                )}

                {step > 0 && (
                  <div className="quiz__navigation">
                    <button
                      className="quiz__back"
                      onClick={goBack}
                    >
                      ← Назад
                    </button>

                    {step < 4 && (
                      <button
                        className="quiz__button"
                        onClick={goNext}
                        disabled={
                          (step === 1 && !answers.businessType) ||
                          (step === 2 && !answers.niche) ||
                          (step === 3 && !answers.turnover)
                        }
                      >
                        Продолжить <span>→</span>
                      </button>
                    )}
                  </div>
                )}
              </div>
            </>
          ) : (
            <div className="quiz__success">
              <div className="quiz__start-icon">✓</div>

              <span className="quiz__eyebrow">GARUDA SOLUTION</span>

              <h2>Спасибо за ответы!</h2>

              <p>
                Вы прошли все шаги квиза. В демонстрационной версии
                ваши данные никуда не отправляются.
              </p>

              <button
                className="quiz__button"
                onClick={() => {
                  setAnswers({
                    businessType: "",
                    niche: "",
                    turnover: "",
                    name: "",
                    company: "",
                    contact: "",
                  });
                  setStep(0);
                  setIsSubmitted(false);
                }}
              >
                Пройти ещё раз
              </button>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

export default Quiz;