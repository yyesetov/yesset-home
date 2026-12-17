import Logo from './Logo.jsx';
import Button from './Button.jsx';
import { visitLink } from '../data/site.js';

export default function Header() {
  return (
    <header className="nav">
      <div className="wrap nav__inner">
        <a href="#top" className="nav__logo" aria-label="YESSET home, на главную">
          <Logo size="inline" />
        </a>
        <nav className="nav__links" aria-label="Основное меню">
          <a href="#visit">Шоурум</a>
          <a href="#catalog">Каталог</a>
        </nav>
        <Button href={visitLink} target="_blank" rel="noopener noreferrer" className="nav__cta">Записаться на визит</Button>
      </div>
    </header>
  );
}
