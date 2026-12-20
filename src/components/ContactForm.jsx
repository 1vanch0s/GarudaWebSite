
import { useState } from "react";

function ContactForm() {
  const [formData, setFormData] = useState({
    name: "",
    company: "",
    contact: "",
    message: "",
  });

  const [isSubmitted, setIsSubmitted] = useState(false);

  function handleChange(event) {
    const { name, value } = event.target;

    setFormData((previousData) => ({
      ...previousData,
      [name]: value,
    }));
  }

  function handleSubmit(event) {
    event.preventDefault();

    setIsSubmitted(true);
  }

  return (
    <section className="contact" id="contacts">
      <div className="container contact__inner">

        <div className="contact__content">
          <span className="section-label">
            НАЧНЁМ СОТРУДНИЧЕСТВО
          </span>

          <h2>
            Есть задача?
            <span> Давайте обсудим.</span>
          </h2>

          <p>
            Расскажите нам о своих целях и задачах.
            Мы изучим ваш запрос и предложим возможные
            варианты сотрудничества.
          </p>

          <div className="contact__details">
            <div>
              <span>EMAIL</span>
              <p>Свяжитесь с нами по электронной почте</p>
            </div>

            <div>
              <span>PROJECT DISCUSSION</span>
              <p>Обсудим вашу задачу и возможные решения</p>
            </div>
          </div>
        </div>

        <div className="contact__form-wrapper">

          {isSubmitted ? (
            <div className="contact__success">
              <div className="contact__success-icon">✓</div>

              <h3>Спасибо за обращение!</h3>

              <p>
                Ваша заявка заполнена. Это демонстрационная
                версия сайта, поэтому данные никуда не отправлены.
              </p>

              <button
                type="button"
                onClick={() => setIsSubmitted(false)}
              >
                Заполнить ещё раз
              </button>
            </div>
          ) : (
            <form
              className="contact-form"
              onSubmit={handleSubmit}
            >
              <h3>Расскажите о вашем проекте</h3>

              <label>
                Ваше имя
                <input
                  type="text"
                  name="name"
                  placeholder="Иван"
                  value={formData.name}
                  onChange={handleChange}
                  required
                />
              </label>

              <label>
                Компания
                <input
                  type="text"
                  name="company"
                  placeholder="Название компании"
                  value={formData.company}
                  onChange={handleChange}
                />
              </label>

              <label>
                Контакт для связи
                <input
                  type="text"
                  name="contact"
                  placeholder="Email или телефон"
                  value={formData.contact}
                  onChange={handleChange}
                  required
                />
              </label>

              <label>
                Расскажите о задаче
                <textarea
                  name="message"
                  placeholder="Чем мы можем вам помочь?"
                  rows="4"
                  value={formData.message}
                  onChange={handleChange}
                />
              </label>

              <button type="submit">
                Отправить заявку <span>↗</span>
              </button>

              <p className="contact-form__note">
                Нажимая кнопку, вы соглашаетесь на обработку
                предоставленных данных.
              </p>
            </form>
          )}

        </div>

      </div>
    </section>
  );
}

export default ContactForm;
