import { useMemo, useState } from 'react';
import { listedSets, brands, upcomingBrands, setTotal, formatPrice, setSummary } from '../data/catalog.js';

function SetCard({ set, onOpen }) {
  const [cover, second] = set.images;
  return (
    <li className="set-card">
      <button type="button" className="set-card__button" onClick={() => onOpen(set.id)}>
        <span className="set-card__media">
          <img src={cover} alt="" loading="lazy" />
          {second && <img src={second} alt="" loading="lazy" className="set-card__alt" />}
        </span>
        <span className="set-card__meta">
          <span className="set-card__name">{set.name}</span>
          <span className="set-card__price">{formatPrice(setTotal(set))}</span>
          <span className="set-card__summary">{set.brand !== set.name && `${set.brand}. `}{setSummary(set)}</span>
        </span>
      </button>
    </li>
  );
}

export default function Catalog({ onOpen }) {
  const [brand, setBrand] = useState('Все');
  const available = useMemo(
    () => ['Все', ...brands.filter((b) => listedSets.some((s) => s.brand === b))],
    []
  );
  const visible = brand === 'Все' ? listedSets : listedSets.filter((s) => s.brand === brand);
  const tall = listedSets.length > 3;

  return (
    <section className="catalog screen" id="catalog" style={{ '--h': tall ? 2 : 1 }} aria-labelledby="catalog-title">
      <div className="wrap">
        <div className="head-row">
          <div>
            <h2 id="catalog-title" className="section-title">Каталог комплектов</h2>
            <p className="head-row__line">Цена за весь комплект. Откройте его, чтобы увидеть каждый предмет.</p>
          </div>
          {available.length > 2 && (
            <div className="filters" role="tablist" aria-label="Фабрика">
              {available.map((b) => (
                <button
                  key={b}
                  type="button"
                  role="tab"
                  aria-selected={brand === b}
                  className={`filter ${brand === b ? 'is-active' : ''}`}
                  onClick={() => setBrand(b)}
                >
                  {b}
                </button>
              ))}
            </div>
          )}
        </div>

        <ul className="set-grid" key={brand}>
          {visible.map((s) => <SetCard key={s.id} set={s} onOpen={onOpen} />)}
        </ul>

        {upcomingBrands.length > 0 && (
          <p className="catalog__more">Также в шоуруме: {upcomingBrands.join(', ')}.</p>
        )}
      </div>
    </section>
  );
}
