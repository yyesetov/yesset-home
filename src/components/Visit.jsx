import Button from './Button.jsx';
import { site } from '../data/site.js';

export default function Visit() {
  return (
    <section className="visit screen" id="visit" data-place="visit" style={{ '--h': 1 }} aria-labelledby="visit-title">
      <div className="wrap">
        <h2 id="visit-title" className="section-title">Шоурум в ТЦ Ncity</h2>
        <div className="split">
        <div className="visit__panel">
          <p className="visit__lead">
            Мебель такого уровня выбирают руками: посидите на диване, сравните обивку и шпон при живом свете.
          </p>
          <div className="visit__cols">
            <div>
              <a className="visit__address" href={site.mapUrl} target="_blank" rel="noopener noreferrer">
                {site.mall}<br />{site.city}
              </a>
              <ul className="visit__links">
                <li><a href={site.phoneHref}>{site.phone}</a></li>
                <li>
                  <a href={`https://instagram.com/${site.instagram}`} target="_blank" rel="noopener noreferrer">
                    Instagram @{site.instagram}
                  </a>
                </li>
              </ul>
            </div>
            <dl className="visit__hours" data-assumed="">
              {site.hours.map((h) => (
                <div key={h.days}>
                  <dt>{h.days}</dt>
                  <dd>{h.time}</dd>
                </div>
              ))}
            </dl>
          </div>
          <Button href={site.mapUrl} target="_blank" rel="noopener noreferrer" variant="ghost">Построить маршрут</Button>
        </div>
        <figure className="visit__photo">
          <img src="/images/logo-wall.jpg" alt="Вывеска YESSET home на стене шоурума" loading="lazy" />
        </figure>
        </div>
      </div>
    </section>
  );
}
