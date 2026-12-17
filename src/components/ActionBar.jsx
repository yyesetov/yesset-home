import { useEffect, useState } from 'react';
import Button from './Button.jsx';
import { visitLink } from '../data/site.js';

// Панель на телефоне: появляется, когда кнопка первого экрана ушла из вида,
// и прячется на финальном экране, где своя кнопка записи.
export default function ActionBar() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const target = document.querySelector('[data-hero-action]');
    const closing = document.querySelector('.closing');
    if (!target) return undefined;
    let heroVisible = true;
    let closeVisible = false;
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (e.target === target) heroVisible = e.isIntersecting;
        else closeVisible = e.isIntersecting;
      });
      setShow(!heroVisible && !closeVisible);
    });
    io.observe(target);
    if (closing) io.observe(closing);
    return () => io.disconnect();
  }, []);

  return (
    <nav className={`actionbar ${show ? 'is-shown' : ''}`} aria-label="Быстрое действие" aria-hidden={!show}>
      <Button href={visitLink} target="_blank" rel="noopener noreferrer" tabIndex={show ? 0 : -1}>Записаться на визит</Button>
    </nav>
  );
}
