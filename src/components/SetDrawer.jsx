import { useEffect, useMemo, useRef, useState } from 'react';
import Button from './Button.jsx';
import { ItemIcon, Chevron, Close } from './Icons.jsx';
import { listedSets as sets, setTotal, formatPrice, itemCount } from '../data/catalog.js';
import { site, whatsappLink } from '../data/site.js';

const CLOSE_MS = 420;

const piecesLabel = (n) => {
  const m10 = n % 10, m100 = n % 100;
  if (m10 === 1 && m100 !== 11) return `${n} предмет`;
  if (m10 >= 2 && m10 <= 4 && (m100 < 12 || m100 > 14)) return `${n} предмета`;
  return `${n} предметов`;
};

function Gallery({ images, index, setIndex, title }) {
  const start = useRef(null);
  const count = images.length;

  if (!count) {
    return (
      <div className="gallery gallery--empty">
        <div className="gallery__placeholder">
          <span>Фото этого комплекта готовим</span>
          <span>Его можно посмотреть вживую в шоуруме</span>
        </div>
      </div>
    );
  }

  const go = (d) => setIndex((index + d + count) % count);

  return (
    <div className="gallery">
      <div
        className="gallery__stage"
        onPointerDown={(e) => { start.current = e.clientX; }}
        onPointerUp={(e) => {
          if (start.current === null) return;
          const dx = e.clientX - start.current;
          start.current = null;
          if (Math.abs(dx) > 40) go(dx < 0 ? 1 : -1);
        }}
      >
        {images.map((src, i) => (
          <img
            key={src}
            src={src}
            alt={i === index ? `${title}, фото ${i + 1} из ${count}` : ''}
            className={i === index ? 'is-active' : ''}
            draggable="false"
            loading={i === 0 ? 'eager' : 'lazy'}
          />
        ))}
        {count > 1 && (
          <>
            <button type="button" className="gallery__arrow gallery__arrow--prev" onClick={() => go(-1)} aria-label="Предыдущее фото">
              <Chevron dir="left" />
            </button>
            <button type="button" className="gallery__arrow gallery__arrow--next" onClick={() => go(1)} aria-label="Следующее фото">
              <Chevron />
            </button>
            <span className="gallery__counter" aria-live="polite">{index + 1} / {count}</span>
          </>
        )}
      </div>
      {count > 1 && (
        <div className="gallery__thumbs">
          {images.map((src, i) => (
            <button
              key={src}
              type="button"
              className={`gallery__thumb ${i === index ? 'is-active' : ''}`}
              onClick={() => setIndex(i)}
              aria-label={`Фото ${i + 1}`}
              aria-current={i === index}
            >
              <img src={src} alt="" loading="lazy" />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

function DrawerContent({ set, onNavigate, closeRef, onClose, bodyRef }) {
  const gallery = useMemo(() => {
    const list = [...set.images];
    set.items.forEach((i) => { if (i.image && !list.includes(i.image)) list.push(i.image); });
    return list;
  }, [set]);

  const [index, setIndex] = useState(0);
  useEffect(() => setIndex(0), [set.id]);

  useEffect(() => {
    const onKey = (e) => {
      if (!gallery.length) return;
      if (e.key === 'ArrowRight') setIndex((i) => (i + 1) % gallery.length);
      if (e.key === 'ArrowLeft') setIndex((i) => (i - 1 + gallery.length) % gallery.length);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [gallery.length]);

  const pos = sets.findIndex((s) => s.id === set.id);
  const prev = sets[(pos - 1 + sets.length) % sets.length];
  const next = sets[(pos + 1) % sets.length];
  const total = setTotal(set);
  const activeSrc = gallery[index];

  const showItem = (item) => {
    if (!item.image) return;
    setIndex(gallery.indexOf(item.image));
    bodyRef.current?.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const message = `Здравствуйте! Интересует комплект «${set.name}» (${set.brand}) с сайта YESSET home.`;

  return (
    <>
      <div className="drawer__bar">
        <p className="drawer__crumb">
          <span>{set.brand}</span>
          <span className="drawer__room">{set.room}</span>
        </p>
        <button ref={closeRef} type="button" className="icon-btn" onClick={onClose} aria-label="Закрыть">
          <Close />
        </button>
      </div>

      <div className="drawer__body" ref={bodyRef}>
        <div className="drawer__content" key={set.id}>
          <h2 className="drawer__title" id="drawer-title">{set.name}</h2>

          <Gallery images={gallery} index={index} setIndex={setIndex} title={set.name} />

          <p className="drawer__desc">{set.description}</p>

          <div className="items">
            <h3 className="items__title">
              Состав комплекта <span>{piecesLabel(itemCount(set))}</span>
            </h3>
            <ul className="items__list">
              {set.items.map((item, i) => {
                const clickable = Boolean(item.image);
                const Row = clickable ? 'button' : 'div';
                return (
                  <li key={i}>
                    <Row
                      {...(clickable ? { type: 'button', onClick: () => showItem(item) } : {})}
                      className={`item ${clickable ? 'item--clickable' : ''} ${clickable && item.image === activeSrc ? 'is-active' : ''}`}
                    >
                      <span className="item__thumb">
                        {item.image ? <img src={item.image} alt="" loading="lazy" /> : <ItemIcon type={item.type} />}
                      </span>
                      <span className="item__info">
                        <span className="item__name">
                          {item.name}
                          {item.qty > 1 && <span className="item__qty">× {item.qty}</span>}
                        </span>
                        <span className="item__spec">{item.size}</span>
                        <span className="item__spec">{item.material}</span>
                      </span>
                      <span className="item__price">
                        {formatPrice(item.price * item.qty)}
                        {item.qty > 1 && <span className="item__unit">{formatPrice(item.price)} за шт.</span>}
                      </span>
                    </Row>
                  </li>
                );
              })}
            </ul>
          </div>

          <div className="total">
            <div className="total__row">
              <span className="total__label">Весь комплект</span>
              <span className="total__value">{formatPrice(total)}</span>
            </div>
            <p className="total__note">
              Предметы продаются и по отдельности. Обивку и отделку можно подобрать под ваш интерьер, итоговую цену подскажем в шоуруме.
            </p>
            <div className="total__actions">
              <Button href={whatsappLink(message)} target="_blank" rel="noopener noreferrer">Обсудить в WhatsApp</Button>
              <Button href={site.phoneHref} variant="ghost">Позвонить</Button>
            </div>
          </div>
        </div>
      </div>

      <nav className="drawer__nav" aria-label="Другие комплекты">
        <button type="button" onClick={() => onNavigate(prev.id)}>
          <Chevron dir="left" />
          <span><small>Предыдущий</small>{prev.name}</span>
        </button>
        <button type="button" onClick={() => onNavigate(next.id)} className="drawer__nav-next">
          <span><small>Следующий</small>{next.name}</span>
          <Chevron />
        </button>
      </nav>
    </>
  );
}

export default function SetDrawer({ set, onClose, onNavigate }) {
  const [shown, setShown] = useState(set);
  const [open, setOpen] = useState(Boolean(set));
  const panelRef = useRef(null);
  const closeRef = useRef(null);
  const bodyRef = useRef(null);
  const lastFocus = useRef(null);

  // Держим содержимое на экране, пока панель уезжает.
  useEffect(() => {
    if (set) {
      if (!open) lastFocus.current = document.activeElement;
      setShown(set);
      requestAnimationFrame(() => setOpen(true));
      bodyRef.current?.scrollTo({ top: 0 });
      return undefined;
    }
    setOpen(false);
    const t = setTimeout(() => {
      setShown(null);
      lastFocus.current?.focus?.();
    }, CLOSE_MS);
    return () => clearTimeout(t);
  }, [set]); // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => {
    if (!shown) return undefined;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => { document.body.style.overflow = prev; };
  }, [shown]);

  useEffect(() => {
    if (open) closeRef.current?.focus({ preventScroll: true });
  }, [open]);

  useEffect(() => {
    if (!shown) return undefined;
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
      if (e.key !== 'Tab' || !panelRef.current) return;
      const focusables = panelRef.current.querySelectorAll('a[href], button:not([disabled])');
      if (!focusables.length) return;
      const first = focusables[0];
      const last = focusables[focusables.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [shown, onClose]);

  if (!shown) return null;

  return (
    <div className={`drawer ${open ? 'is-open' : ''}`}>
      <div className="drawer__backdrop" onClick={onClose} aria-hidden="true" />
      <aside
        ref={panelRef}
        className="drawer__panel"
        role="dialog"
        aria-modal="true"
        aria-labelledby="drawer-title"
      >
        <DrawerContent
          set={shown}
          onNavigate={onNavigate}
          onClose={onClose}
          closeRef={closeRef}
          bodyRef={bodyRef}
        />
      </aside>
    </div>
  );
}
