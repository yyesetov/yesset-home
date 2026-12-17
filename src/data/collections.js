// Коллекции для героя-карусели на первом экране.
// Состав и цена берутся из комплекта в catalog.js (setId), остальное — здесь.
// Всё, что помечено ЗАГЛУШКА, заменить реальными данными шоурума.
import { sets, setTotal, itemCount, setSummary } from './catalog.js';

export const COLLECTIONS = [
  {
    name: 'Zara', setId: 'zara-dining', accent: '#7E6418', room: 'Столовая', materials: 'орех и чёрный лак',
    cover: '/images/collections/zara/zara-1.jpg', pos: '50% 60%',
    wood: 'Орех', woodNote: 'Глянцевый лак, рифлёный чёрный, латунь', woodOptions: 2,
    fabric: 'Стекло', fabricNote: 'Полки с подсветкой', fabricOptions: 1, // ЗАГЛУШКА
    size: 240, sizeNote: 'Обеденный стол', // ЗАГЛУШКА, см
    lead: 0, leadNote: 'Стоит в шоуруме', // ЗАГЛУШКА, недель (0 = в наличии)
  },
  {
    name: 'Lux', setId: 'lux-living', accent: '#7B4A2E', room: 'Гостиная', materials: 'орех и светлый велюр',
    cover: '/images/collections/lux1/lux1-1.jpg', pos: '50% 62%',
    wood: 'Орех', woodNote: 'Каркас под лаком, латунные ножки', woodOptions: 1,
    fabric: 'Велюр', fabricNote: 'Светло-серый с кантом', fabricOptions: 5, // ЗАГЛУШКА
    size: 230, sizeNote: 'Диван трёхместный', // ЗАГЛУШКА
    lead: 6, leadNote: 'Под заказ в вашей обивке', // ЗАГЛУШКА
  },
  {
    name: 'Lola', setId: 'lola-classic', accent: '#7A5C2C', room: 'Гостиная', materials: 'орех, жаккард, золочение',
    cover: '/images/collections/lola/lola-1.jpg', pos: '50% 58%',
    wood: 'Орех', woodNote: 'Резьба и золочёный декор', woodOptions: 1,
    fabric: 'Жаккард', fabricNote: 'Цвет слоновой кости', fabricOptions: 3, // ЗАГЛУШКА
    size: 240, sizeNote: 'Диван с резной спинкой', // ЗАГЛУШКА
    lead: 8, leadNote: 'Под заказ', // ЗАГЛУШКА
  },
  {
    name: 'Bentley', setId: 'bentley-burl', accent: '#8A4B1C', room: 'Гостиная', materials: 'корень ореха под лаком',
    cover: '/images/collections/bentley/bentley-1.jpg', pos: '50% 62%',
    wood: 'Орех', woodNote: 'Корень ореха, глянцевый лак', woodOptions: 2,
    fabric: 'Велюр', fabricNote: '4 цвета в шоуруме', fabricOptions: 4, // ЗАГЛУШКА
    size: 280, sizeNote: 'Диван трёхместный', // ЗАГЛУШКА
    lead: 0, leadNote: 'Стоит в шоуруме', // ЗАГЛУШКА
  },
  {
    name: 'Minotti', setId: 'minotti-terrace', accent: '#4E5F61', room: 'Гостиная', materials: 'орех, мрамор, нубук',
    cover: '/images/collections/minotti/minotti-1.jpg', pos: '40% 55%',
    wood: 'Орех', woodNote: 'Подиум с веерным шпоном, мрамор', woodOptions: 1,
    fabric: 'Нубук', fabricNote: 'Песочный', fabricOptions: 3, // ЗАГЛУШКА
    size: 420, sizeNote: 'Угловой модульный диван', // ЗАГЛУШКА
    lead: 10, leadNote: 'Под заказ', // ЗАГЛУШКА
  },
];

export const START_COLLECTION = 'Bentley';

const SOFT = ['Диван', 'Кресло', 'Пуф', 'Стул'];
const TABLES = ['Журнальный столик', 'Обеденный стол'];

const NB = ' ';
const fmt = (n) => String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g, NB);
const mln = (n) => (n / 1e6).toFixed(1).replace('.', ',');
export const pct = (v) => `${Math.max(0, Math.min(100, v)).toFixed(2)}%`;
const plural = (n, f) =>
  f[n % 10 === 1 && n % 100 !== 11 ? 0 : n % 10 >= 2 && n % 10 <= 4 && (n % 100 < 12 || n % 100 > 14) ? 1 : 2];

const SIZE_MAX = 450;
const SIZE_REF = 220;
const LEAD_MAX = 16;
export const MAXD = 8;
export const REF_SIZE = pct((SIZE_REF / SIZE_MAX) * 100);

const setOf = (c) => sets.find((s) => s.id === c.setId);
const prices = COLLECTIONS.map((c) => setTotal(setOf(c)));
const PMIN = Math.min(...prices);
const PMAX = Math.max(...prices);

export function statVals(c) {
  const set = setOf(c);
  const total = itemCount(set);
  const groups = [0, 0, 0];
  set.items.forEach((i) => {
    const g = SOFT.includes(i.type) ? 0 : TABLES.includes(i.type) ? 1 : 2;
    groups[g] += i.qty;
  });
  const price = setTotal(set);
  return {
    set: {
      big: String(total),
      unit: plural(total, ['предмет', 'предмета', 'предметов']),
      note: setSummary(set),
      segs: groups.map((g) => (g ? pct((g / total) * 100) : '0%')),
    },
    price: {
      big: mln(price),
      unit: 'млн ₸',
      note: 'Предметы и по отдельности',
      left: pct(PMAX === PMIN ? 50 : ((price - PMIN) / (PMAX - PMIN)) * 100),
    },
    wood: { big: c.wood, note: c.woodNote, filled: Math.min(c.woodOptions, 6) },
    fabric: {
      big: c.fabric,
      note: c.fabricNote,
      filled: Math.min(c.fabricOptions, MAXD),
      more: c.fabricOptions > MAXD ? `+${c.fabricOptions - MAXD}` : '',
    },
    size: { big: fmt(c.size), unit: 'см', note: c.sizeNote, fill: pct((c.size / SIZE_MAX) * 100) },
    lead:
      c.lead === 0
        ? { big: 'В наличии', unit: '', note: c.leadNote, fill: '0%' }
        : { big: `${c.lead}–${c.lead + 2}`, unit: 'недель', note: c.leadNote, fill: pct((c.lead / LEAD_MAX) * 100) },
  };
}
