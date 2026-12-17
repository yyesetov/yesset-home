import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import { COLLECTIONS, START_COLLECTION, statVals, REF_SIZE, MAXD } from '../data/collections.js';

const N = COLLECTIONS.length;
const EASE = 'cubic-bezier(.16,1,.3,1)';
const pad = (n) => String(n).padStart(2, '0');
const wrapD = (i, cur) => ((((i - cur) % N) + N + 2) % N) - 2; // −2…2
const RM = typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const startIndex = () => {
  const k = COLLECTIONS.findIndex((c) => c.name === START_COLLECTION);
  return k < 0 ? 3 : k;
};

// Слот кадра: смещение центра от середины экрана (fx), верх (fy), масштаб (fs) при ширине Fc
function slot(d, W, H, ready) {
  const a = Math.abs(d);
  const s = Math.sign(d);
  const portrait = W / H <= 0.8;
  const Fc = portrait ? Math.min(0.72 * W, 0.36 * H) : Math.min(0.4 * W, 0.68 * H);
  const Fs = (portrait ? 0.42 : 0.55) * Fc;
  let fx;
  let fy;
  let fs;
  if (a === 0) {
    fx = 0;
    fy = (portrait ? (H < 700 ? 0.24 : 0.28) : 0.36) * H;
    fs = 1;
    if (!ready) fy += 0.06 * H; // вход: центральный кадр поднимается в слот
  } else {
    const top = (portrait ? (H < 700 ? 0.26 : 0.3) : 0.3) * H;
    const edge = 0.5 * W - (portrait ? 0.3 : 0.35) * Fs;
    fx = a === 1 ? s * (ready ? edge : 0.5 * W + Fs) : s * (0.5 * W + 1.2 * Fs);
    fy = top;
    fs = Fs / Fc;
  }
  return { fw: Fc, fx, fy, fs };
}

function Dots({ filled, total, more }) {
  return (
    <div className="ch-dots">
      {Array.from({ length: total }, (_, k) => (
        <span key={k} className={`ch-dot ${filled === 0 && k === 0 ? 'is-none' : ''}`} hidden={filled === 0 ? k > 0 : k >= filled} />
      ))}
      {more !== undefined && <span className="ch-dots__more">{more}</span>}
    </div>
  );
}

export default function CollectionsHero({ onOpen }) {
  const [cur, setCur] = useState(startIndex);
  const [size, setSize] = useState(() => ({ W: window.innerWidth, H: window.innerHeight }));
  const [ready, setReady] = useState(RM);
  const [jump, setJump] = useState([]);
  const [status, setStatus] = useState('');

  const heroRef = useRef(null);
  const stageRef = useRef(null);
  const titleRef = useRef(null);
  const statsRef = useRef(null);
  const curRef = useRef(cur);
  const dirRef = useRef(1);
  const lastRef = useRef(Date.now());
  const visibleRef = useRef(true);
  const firstRef = useRef(true);
  const dragRef = useRef(null);
  const swipedRef = useRef(false);

  const c = COLLECTIONS[cur];
  const v = statVals(c);
  const pi = (cur + N - 1) % N;
  const ni = (cur + 1) % N;

  // ── Переключение ─────────────────────────────────────────────────────────
  const goTo = useCallback((k, d, { auto = false } = {}) => {
    const from = curRef.current;
    if (k === from) return;
    dirRef.current = d ?? ((k - from + N) % N <= N / 2 ? 1 : -1);
    lastRef.current = Date.now();
    // защита перескока: кадр, уходящий на противоположную сторону, ставится без перехода
    const jumps = COLLECTIONS.map((_, i) => i).filter((i) => {
      const od = wrapD(i, from);
      const nd = wrapD(i, k);
      return Math.abs(nd) >= 2 && Math.abs(od) >= 1 && Math.sign(nd) !== Math.sign(od);
    });
    setJump(jumps);
    curRef.current = k;
    setCur(k);
    if (!auto) setStatus(`${COLLECTIONS[k].name} · коллекция ${k + 1} из ${N}`);
    requestAnimationFrame(() => requestAnimationFrame(() => setJump([])));
  }, []);
  const go = useCallback((d, opts) => goTo((curRef.current + d + N) % N, d, opts), [goTo]);

  // ── Буквы названия и значения панели ────────────────────────────────────
  const animateText = useCallback((dir) => {
    const y = dir > 0 ? 45 : -45;
    titleRef.current?.querySelectorAll('[data-l]').forEach((el, k) =>
      el.animate(
        [
          { opacity: 0, transform: `translateY(${y}%)`, filter: 'blur(12px)' },
          { opacity: 1, transform: 'none', filter: 'blur(0px)' },
        ],
        { duration: 900, delay: k * 50, easing: EASE, fill: 'backwards' }
      )
    );
    statsRef.current?.querySelectorAll('[data-v]').forEach((el, k) => {
      el.getAnimations().forEach((a) => a.cancel());
      el.animate([{ opacity: 0, transform: 'translateY(10px)' }, { opacity: 1, transform: 'none' }], {
        duration: 700,
        delay: 300 + k * 60,
        easing: EASE,
        fill: 'backwards',
      });
    });
  }, []);

  useLayoutEffect(() => {
    if (firstRef.current) {
      firstRef.current = false;
      return;
    }
    if (!RM) animateText(dirRef.current);
  }, [cur, animateText]);

  // ── Вход: текст сразу, кадры — когда обложка загрузилась ─────────────────
  useEffect(() => {
    const html = document.documentElement;
    if (html.classList.contains('anim')) {
      (async () => {
        try {
          await Promise.race([document.fonts.ready, new Promise((r) => setTimeout(r, 500))]);
          await new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r)));
          animateText(1);
        } finally {
          html.classList.remove('anim');
        }
      })();
    }
    const img = new Image();
    img.src = COLLECTIONS[curRef.current].cover;
    const done = () => requestAnimationFrame(() => setReady(true));
    (img.decode ? img.decode() : Promise.resolve()).then(done, done);
    const t = setTimeout(done, 2500);
    return () => clearTimeout(t);
  }, [animateText]);

  // ── Размер героя ─────────────────────────────────────────────────────────
  useEffect(() => {
    const el = heroRef.current;
    const ro = new ResizeObserver(() => setSize({ W: el.clientWidth, H: el.clientHeight }));
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  // ── Параллакс центрального кадра ─────────────────────────────────────────
  useEffect(() => {
    if (RM || !window.matchMedia('(hover: hover)').matches) return undefined;
    let px = 0;
    let py = 0;
    let cx = 0;
    let cy = 0;
    let raf = 0;
    let t = performance.now();
    const onMove = (e) => {
      px = (e.clientX / innerWidth) * 2 - 1;
      py = (e.clientY / innerHeight) * 2 - 1;
    };
    const tick = (now) => {
      const dt = Math.min((now - t) / 1000, 0.05);
      t = now;
      const k = 1 - Math.exp(-2.5 * dt);
      cx += (px - cx) * k;
      cy += (py - cy) * k;
      const el = stageRef.current?.querySelector('.ch-frame[data-d="0"]');
      if (el && visibleRef.current) {
        el.style.setProperty('--px', `${(cx * 8).toFixed(2)}px`);
        el.style.setProperty('--py', `${(cy * 5).toFixed(2)}px`);
      }
      raf = requestAnimationFrame(tick);
    };
    window.addEventListener('pointermove', onMove);
    raf = requestAnimationFrame(tick);
    return () => {
      window.removeEventListener('pointermove', onMove);
      cancelAnimationFrame(raf);
    };
  }, []);

  // ── Автопрокрутка, клавиатура, видимость ─────────────────────────────────
  useEffect(() => {
    const hero = heroRef.current;
    const io = new IntersectionObserver(([e]) => {
      visibleRef.current = e.isIntersecting;
    }, { threshold: 0.4 });
    io.observe(hero);
    const timer = setInterval(() => {
      if (
        !RM &&
        visibleRef.current &&
        !document.hidden &&
        !document.querySelector('.drawer') &&
        !hero.querySelector(':focus-visible') &&
        Date.now() - lastRef.current > 9000
      ) {
        go(1, { auto: true });
      }
    }, 500);
    const onVis = () => {
      if (!document.hidden) lastRef.current = Date.now();
    };
    const onKey = (e) => {
      if (e.altKey || e.ctrlKey || e.metaKey || e.shiftKey) return;
      if (!visibleRef.current || document.querySelector('.drawer')) return;
      const t = e.target;
      if (t && (t.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName))) return;
      if (e.key === 'ArrowRight') go(1);
      if (e.key === 'ArrowLeft') go(-1);
    };
    document.addEventListener('visibilitychange', onVis);
    window.addEventListener('keydown', onKey);
    return () => {
      io.disconnect();
      clearInterval(timer);
      document.removeEventListener('visibilitychange', onVis);
      window.removeEventListener('keydown', onKey);
    };
  }, [go]);

  // ── Свайп и перетаскивание по сцене ──────────────────────────────────────
  const onPointerDown = (e) => {
    lastRef.current = Date.now();
    swipedRef.current = false;
    dragRef.current = { x: e.clientX, y: e.clientY, touch: e.pointerType === 'touch' };
  };
  const onPointerUp = (e) => {
    const d = dragRef.current;
    dragRef.current = null;
    if (!d) return;
    const dx = e.clientX - d.x;
    const dy = e.clientY - d.y;
    const min = d.touch ? 50 : 80;
    if (Math.abs(dx) > min && Math.abs(dx) > Math.abs(dy)) {
      swipedRef.current = true;
      go(dx < 0 ? 1 : -1);
    }
  };
  const onFrameClick = (i, d) => {
    if (swipedRef.current) return;
    if (d === 0) onOpen?.(COLLECTIONS[i].setId);
    else goTo(i);
  };

  const open = (e) => {
    e.preventDefault();
    lastRef.current = Date.now();
    onOpen?.(c.setId);
  };

  return (
    <section
      ref={heroRef}
      className={`chero ${ready ? 'is-ready' : ''}`}
      id="top"
      data-enter=""
      style={{ '--accent': c.accent, '--accent-soft': `${c.accent}33` }}
      aria-labelledby="ch-title"
    >
      <div
        ref={stageRef}
        className="ch-stage"
        onPointerDown={onPointerDown}
        onPointerUp={onPointerUp}
        onPointerCancel={() => { dragRef.current = null; }}
      >
        {COLLECTIONS.map((col, i) => {
          const d = wrapD(i, cur);
          const s = slot(d, size.W, size.H, ready);
          return (
            <button
              key={col.name}
              type="button"
              className={`ch-frame ${jump.includes(i) ? 'no-anim' : ''}`}
              data-d={d}
              tabIndex={Math.abs(d) === 1 ? 0 : -1}
              aria-hidden={Math.abs(d) === 2 ? true : undefined}
              aria-label={d === 0 ? `Открыть комплект ${col.name}` : `Коллекция ${col.name}`}
              onClick={() => onFrameClick(i, d)}
              style={{ '--fw': `${s.fw}px`, '--fx': `${s.fx}px`, '--fy': `${s.fy}px`, '--fs': s.fs }}
            >
              <span className="ch-frame__inner">
                <img
                  src={col.cover}
                  alt={d === 0 ? `Коллекция ${col.name}: ${col.room.toLowerCase()}, ${col.materials}` : ''}
                  style={{ objectPosition: col.pos }}
                  draggable="false"
                  fetchpriority={i === startIndex() ? 'high' : undefined}
                />
              </span>
            </button>
          );
        })}
      </div>
      <div className="ch-scrim" aria-hidden="true" />

      <div className="ch-title-wrap">
        <h1 className="ch-title" id="ch-title" ref={titleRef} aria-label={c.name} key={c.name}>
          {[...c.name.toUpperCase()].map((ch, k) => (
            <span data-l="" aria-hidden="true" key={k}>{ch}</span>
          ))}
        </h1>
        <p className="ch-title-sub">{c.room} · {c.materials}</p>
      </div>

      <button type="button" className="ch-side ch-side--prev" onClick={() => go(-1)} aria-label={`Предыдущая коллекция: ${COLLECTIONS[pi].name}`}>
        <span className="ch-side__num">← {pad(pi + 1)}</span>
        <span className="ch-side__name">{COLLECTIONS[pi].name}</span>
      </button>
      <button type="button" className="ch-side ch-side--next" onClick={() => go(1)} aria-label={`Следующая коллекция: ${COLLECTIONS[ni].name}`}>
        <span className="ch-side__num">{pad(ni + 1)} →</span>
        <span className="ch-side__name">{COLLECTIONS[ni].name}</span>
      </button>
      <button type="button" className="ch-orb ch-orb--prev" onClick={() => go(-1)} aria-label={`Предыдущая коллекция: ${COLLECTIONS[pi].name}`}>
        <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.3" aria-hidden="true"><path d="M13 8H3M7 4L3 8l4 4" /></svg>
      </button>
      <button type="button" className="ch-orb ch-orb--next" onClick={() => go(1)} aria-label={`Следующая коллекция: ${COLLECTIONS[ni].name}`}>
        <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.3" aria-hidden="true"><path d="M3 8h10M9 4l4 4-4 4" /></svg>
      </button>

      <div className="ch-dock">
        <div className="ch-cta-row">
          <a className="ch-cta" href={`#set/${c.setId}`} onClick={open} data-hero-action="">
            Смотреть комплект {c.name}
          </a>
        </div>

        <div className="ch-stats" ref={statsRef}>
          <div className="ch-stat">
            <div className="ch-stat__label">Состав</div>
            <div className="ch-stat__value" data-v=""><span className="ch-stat__big">{v.set.big}</span><span className="ch-stat__unit">{v.set.unit}</span></div>
            <div className="ch-stat__viz">
              <div className="ch-comp">
                {v.set.segs.map((w, k) => (
                  <div key={k} className={`ch-comp__seg ${w === '0%' ? 'is-empty' : ''}`} style={{ width: w }} />
                ))}
              </div>
            </div>
            <div className="ch-stat__note" data-v="">{v.set.note}</div>
          </div>

          <div className="ch-stat">
            <div className="ch-stat__label">Цена комплекта</div>
            <div className="ch-stat__value" data-v=""><span className="ch-stat__big">{v.price.big}</span><span className="ch-stat__unit">{v.price.unit}</span></div>
            <div className="ch-stat__viz"><div className="ch-range"><div className="ch-range__mark" style={{ left: v.price.left }} /></div></div>
            <div className="ch-stat__note" data-v="">{v.price.note}</div>
          </div>

          <div className="ch-stat">
            <div className="ch-stat__label">Отделка</div>
            <div className="ch-stat__value" data-v=""><span className="ch-stat__big">{v.wood.big}</span></div>
            <div className="ch-stat__viz"><Dots filled={v.wood.filled} total={6} /></div>
            <div className="ch-stat__note" data-v="">{v.wood.note}</div>
          </div>

          <div className="ch-stat">
            <div className="ch-stat__label">Обивка</div>
            <div className="ch-stat__value" data-v=""><span className="ch-stat__big">{v.fabric.big}</span></div>
            <div className="ch-stat__viz"><Dots filled={v.fabric.filled} total={MAXD} more={v.fabric.more} /></div>
            <div className="ch-stat__note" data-v="">{v.fabric.note}</div>
          </div>

          <div className="ch-stat">
            <div className="ch-stat__label">Главный предмет</div>
            <div className="ch-stat__value" data-v=""><span className="ch-stat__big">{v.size.big}</span><span className="ch-stat__unit">{v.size.unit}</span></div>
            <div className="ch-stat__viz">
              <div className="ch-meter">
                <div className="ch-meter__fill" style={{ width: v.size.fill }} />
                <div className="ch-meter__ref" title="Обычный диван, 220 см" style={{ left: REF_SIZE }} />
              </div>
            </div>
            <div className="ch-stat__note" data-v="">{v.size.note}</div>
          </div>

          <div className="ch-stat">
            <div className="ch-stat__label">Срок</div>
            <div className="ch-stat__value" data-v=""><span className="ch-stat__big">{v.lead.big}</span><span className="ch-stat__unit">{v.lead.unit}</span></div>
            <div className="ch-stat__viz"><div className="ch-meter"><div className="ch-meter__fill" style={{ width: v.lead.fill }} /></div></div>
            <div className="ch-stat__note" data-v="">{v.lead.note}</div>
          </div>
        </div>
      </div>

      <p className="sr-only" aria-live="polite">{status}</p>
    </section>
  );
}
