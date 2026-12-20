import { Link } from "react-router-dom";

function Header() {
  return (
    <header className="header">
      <div className="container header__inner">

        <Link to="/" className="header__logo">
          GARUDA<span> SOLUTION</span>
        </Link>

        <nav className="header__nav">
          <Link to="/about">О компании</Link>
          <Link to="/activities">Деятельность</Link>
          <Link to="/cooperation">Сотрудничество</Link>
          <Link to="/contacts">Контакты</Link>
        </nav>

        <Link to="/contacts" className="header__button">
          Обсудить проект
        </Link>

      </div>
    </header>
  );
}

export default Header;