
function Footer() {
  return (
    <footer className="footer">
      <div className="container">

        <div className="footer__main">

          <div className="footer__brand">
            <a href="#" className="footer__logo">
              GARUDA<span> SOLUTION</span>
            </a>

            <p>
              Международный бизнес-консалтинг.
              Помогаем компаниям находить возможности
              для развития на зарубежных рынках.
            </p>
          </div>

          <div className="footer__column">
            <h3>Навигация</h3>

            <a href="#services">Услуги</a>
            <a href="#partners">Нам доверяют</a>
            <a href="#advantages">Преимущества</a>
            <a href="#contacts">Контакты</a>
          </div>

          <div className="footer__column">
            <h3>Направления</h3>

            <a href="#services">Выход на зарубежные рынки</a>
            <a href="#services">Поиск партнёров</a>
            <a href="#services">Экспорт и импорт</a>
            <a href="#services">Международные проекты</a>
          </div>

          <div className="footer__column">
            <h3>Связаться</h3>

            <a href="#contacts">Оставить заявку</a>
            <a href="#contacts">Обсудить проект</a>
          </div>

        </div>

        <div className="footer__bottom">
          <p>© {new Date().getFullYear()} Garuda Solution. Все права защищены.</p>

          <span>Международный бизнес-консалтинг</span>
        </div>

      </div>
    </footer>
  );
}

export default Footer;
