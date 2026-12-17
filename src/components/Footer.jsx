import Button from './Button.jsx';
import Logo from './Logo.jsx';
import { site, visitLink } from '../data/site.js';

export default function Footer() {
  return (
    <footer className="closing screen" style={{ '--h': 1 }} aria-labelledby="close-title">
      <div className="wrap closing__inner">
        <div className="split">
          <div className="closing__text">
            <h2 id="close-title" className="section-title">Приходите посмотреть вживую</h2>
            <p className="closing__line">Покажем комплекты, подберём обивку под ваш интерьер и рассчитаем цену.</p>
            <Button href={visitLink} target="_blank" rel="noopener noreferrer">Записаться на визит</Button>
          </div>
          <figure className="closing__photo" data-moment="picture-develops">
            <img src="/images/terrace-seat.jpg" alt="Сиденье дивана на подиуме из ореха с мраморной полкой" loading="lazy" />
          </figure>
        </div>
        <div className="closing__legal">
          <Logo size="inline" />
          <a href={site.mapUrl} target="_blank" rel="noopener noreferrer">{site.mall}, {site.city}</a>
          <span>© {new Date().getFullYear()} {site.name}</span>
        </div>
      </div>
    </footer>
  );
}
