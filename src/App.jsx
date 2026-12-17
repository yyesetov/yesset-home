import { useCallback, useEffect, useState } from 'react';
import Header from './components/Header.jsx';
import CollectionsHero from './components/CollectionsHero.jsx';
import Visit from './components/Visit.jsx';
import Catalog from './components/Catalog.jsx';
import SetDrawer from './components/SetDrawer.jsx';
import Footer from './components/Footer.jsx';
import ActionBar from './components/ActionBar.jsx';
import { sets } from './data/catalog.js';

const SET_HASH = '#set/';

const readHash = () =>
  window.location.hash.startsWith(SET_HASH)
    ? window.location.hash.slice(SET_HASH.length)
    : null;

export default function App() {
  const [openId, setOpenId] = useState(readHash);

  useEffect(() => {
    const onHash = () => setOpenId(readHash());
    window.addEventListener('hashchange', onHash);
    return () => window.removeEventListener('hashchange', onHash);
  }, []);

  const openSet = useCallback((id) => {
    history.replaceState(null, '', SET_HASH + id);
    setOpenId(id);
  }, []);

  const closeSet = useCallback(() => {
    history.replaceState(null, '', window.location.pathname + window.location.search);
    setOpenId(null);
  }, []);

  // Момент страницы (picture-develops) из набора скилла: монтируем после отрисовки React.
  useEffect(() => {
    if (document.querySelector('script[data-moments]')) return;
    const s = document.createElement('script');
    s.type = 'module';
    s.src = '/assets/moments/moments.js';
    s.dataset.moments = '';
    document.body.appendChild(s);
  }, []);

  // Плавная прокрутка только по клику на ссылки меню, не при переходе фокуса
  useEffect(() => {
    const onClick = (e) => {
      const a = e.target.closest('a[href^="#"]');
      if (!a || a.getAttribute('href').startsWith('#set/')) return;
      const el = document.querySelector(a.getAttribute('href'));
      if (!el) return;
      e.preventDefault();
      const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      el.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth' });
      history.replaceState(null, '', a.getAttribute('href'));
    };
    document.addEventListener('click', onClick);
    return () => document.removeEventListener('click', onClick);
  }, []);

  const current = sets.find((s) => s.id === openId) || null;

  return (
    <>
      <a className="skip-link" href="#main">Перейти к содержанию</a>
      <Header />
      <main id="main">
        <CollectionsHero onOpen={openSet} />
        <Visit />
        <Catalog onOpen={openSet} />
      </main>
      <Footer />
      <ActionBar />
      <SetDrawer set={current} onClose={closeSet} onNavigate={openSet} />
    </>
  );
}
