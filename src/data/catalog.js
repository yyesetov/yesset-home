// Каталог комплектов.
// Цены, размеры и названия ниже — заглушки для макета, замените на реальные.
// Комплект без фото (images: []) показывается с аккуратной заглушкой.

export const brands = [
  'Zara',
  'Lux',
  'Lola',
  'Bentley',
  'Minotti',
  'Fendi',
  'Versace',
  'Roberto Cavalli',
  'Christopher Guy',
  'Современная классика',
];

const img = (name) => `/images/${name}.jpg`;

export const sets = [
  {
    id: 'zara-dining',
    name: 'Zara',
    brand: 'Zara',
    room: 'Столовая',
    description:
      'Витрины и буфет в шпоне ореха с рифлёными боковинами под чёрным лаком. Ножки с латунными наконечниками, стеклянные полки с подсветкой.',
    images: [
      '/images/collections/zara/zara-1.jpg',
      '/images/collections/zara/zara-2.jpg',
      '/images/collections/zara/zara-3.jpg',
      '/images/collections/zara/zara-4.jpg',
      '/images/collections/zara/zara-5.jpg',
    ],
    items: [
      { type: 'Буфет', name: 'Буфет', size: '200 × 50 × 85 см', material: 'Орех, чёрный лак, латунь', qty: 1, price: 2600000, image: null },
      { type: 'Витрина', name: 'Витрина однодверная', size: '70 × 45 × 200 см', material: 'Орех, чёрный лак, стекло', qty: 2, price: 1900000, image: '/images/collections/zara/zara-3.jpg' },
      { type: 'Обеденный стол', name: 'Обеденный стол', size: '240 × 110 × 76 см', material: 'Орех, глянцевый лак', qty: 1, price: 1000000, image: null },
    ],
  },
  {
    id: 'lux-living',
    name: 'Lux',
    brand: 'Lux',
    room: 'Гостиная',
    description:
      'Строгий диван и кресла на каркасе из ореха, светлый велюр с кантом. Восьмиугольный журнальный стол на точёных ножках с латунью.',
    images: [
      '/images/collections/lux1/lux1-1.jpg',
      '/images/collections/lux1/lux1-2.jpg',
      '/images/collections/lux1/lux1-3.jpg',
    ],
    items: [
      { type: 'Диван', name: 'Диван трёхместный', size: '230 × 90 × 95 см', material: 'Орех, велюр', qty: 1, price: 2200000, image: null },
      { type: 'Кресло', name: 'Кресло', size: '80 × 85 × 100 см', material: 'Орех, велюр', qty: 2, price: 900000, image: '/images/collections/lux1/lux1-3.jpg' },
      { type: 'Журнальный столик', name: 'Журнальный стол восьмиугольный', size: '130 × 70 × 48 см', material: 'Орех, латунь', qty: 1, price: 800000, image: null },
    ],
  },
  {
    id: 'lola-classic',
    name: 'Lola',
    brand: 'Lola',
    room: 'Гостиная',
    description:
      'Классика с резьбой: изогнутый диван с золочёным декором на спинке, жаккард цвета слоновой кости. Овальный стол на гнутых ножках.',
    images: [
      '/images/collections/lola/lola-1.jpg',
      '/images/collections/lola/lola-2.jpg',
      '/images/collections/lola/lola-3.jpg',
      '/images/collections/lola/lola-4.jpg',
      '/images/collections/lola/lola-5.jpg',
    ],
    items: [
      { type: 'Диван', name: 'Диван с резной спинкой', size: '240 × 95 × 100 см', material: 'Орех, жаккард, золочение', qty: 1, price: 3400000, image: '/images/collections/lola/lola-1.jpg' },
      { type: 'Журнальный столик', name: 'Журнальный стол овальный', size: '130 × 80 × 48 см', material: 'Орех, золочёный декор', qty: 1, price: 1400000, image: null },
      { type: 'Журнальный столик', name: 'Приставной столик', size: 'Ø 60 × 60 см', material: 'Орех', qty: 1, price: 800000, image: null },
    ],
  },
  {
    id: 'bentley-burl',
    name: 'Корень ореха',
    brand: 'Bentley',
    room: 'Гостиная',
    description:
      'Каркасы в глянцевом шпоне корня ореха, обивка из мягкого велюра цвета топлёного молока. Столики на основании из полированной стали.',
    images: [
      img('burl-sofa-room'),
      img('burl-armchair-room'),
      img('burl-set'),
      img('burl-showroom'),
      img('burl-sofa-detail'),
      img('burl-armchair-detail'),
    ],
    items: [
      { type: 'Диван', name: 'Диван трёхместный', size: '280 × 98 × 78 см', material: 'Корень ореха, велюр', qty: 1, price: 3900000, image: img('burl-sofa') },
      { type: 'Кресло', name: 'Кресло', size: '92 × 88 × 76 см', material: 'Корень ореха, велюр', qty: 2, price: 1450000, image: img('burl-armchair-detail') },
      { type: 'Журнальный столик', name: 'Журнальный столик', size: '140 × 80 × 32 см', material: 'Корень ореха, сталь', qty: 1, price: 1200000, image: null },
      { type: 'Журнальный столик', name: 'Журнальный столик с мрамором', size: '120 × 70 × 32 см', material: 'Мрамор калакатта, сталь', qty: 1, price: 1100000, image: null },
      { type: 'Пуф', name: 'Пуф', size: 'Ø 50 × 42 см', material: 'Корень ореха, велюр', qty: 1, price: 420000, image: null },
      { type: 'Тумба', name: 'Приставной столик', size: '55 × 55 × 60 см', material: 'Лак, латунь', qty: 2, price: 380000, image: null },
    ],
  },
  {
    id: 'bentley-macassar',
    name: 'Макассар',
    brand: 'Bentley',
    room: 'Гостиная',
    description:
      'Эбен макассар с ярко выраженной полосой, изогнутые боковины и обивка в ёлочку. Спокойный комплект для небольшой гостиной.',
    images: [
      img('macassar-armchair'),
      img('macassar-sofa'),
      img('macassar-armchair-side'),
      img('macassar-armchair-back'),
      img('macassar-sofa-detail'),
    ],
    items: [
      { type: 'Диван', name: 'Диван трёхместный', size: '240 × 95 × 80 см', material: 'Эбен макассар, лён', qty: 1, price: 3400000, image: img('macassar-sofa') },
      { type: 'Кресло', name: 'Кресло', size: '96 × 86 × 78 см', material: 'Эбен макассар, шенилл', qty: 2, price: 1250000, image: img('macassar-armchair') },
    ],
  },
  {
    id: 'minotti-terrace',
    name: 'Терраса',
    brand: 'Minotti',
    room: 'Гостиная',
    description:
      'Модульный диван на подиуме из ореха с веерной раскладкой шпона и мраморной полкой калакатта. Спинка обшита гнутыми панелями под лаком.',
    images: [
      img('terrace-room'),
      img('terrace-marble'),
      img('terrace-seat'),
      img('terrace-back'),
      img('terrace-panel'),
    ],
    items: [
      { type: 'Диван', name: 'Диван угловой модульный', size: '420 × 260 × 75 см', material: 'Орех, мрамор, нубук', qty: 1, price: 6800000, image: img('terrace-room') },
      { type: 'Журнальный столик', name: 'Журнальный столик', size: '110 × 110 × 35 см', material: 'Орех, тонированное стекло', qty: 1, price: 1300000, image: null },
      { type: 'Книжный шкаф', name: 'Стеллаж', size: '120 × 45 × 220 см', material: 'Лакированный металл, орех', qty: 1, price: 2100000, image: img('terrace-back') },
    ],
  },
  {
    id: 'fendi-ivory',
    name: 'Слоновая кость',
    brand: 'Fendi',
    room: 'Гостиная',
    description: 'Фото комплекта готовим. Приходите в шоурум, чтобы увидеть его вживую.',
    images: [],
    items: [
      { type: 'Диван', name: 'Диван', size: '260 × 100 × 80 см', material: 'Кожа, латунь', qty: 1, price: 4200000, image: null },
      { type: 'Кресло', name: 'Кресло', size: '85 × 85 × 78 см', material: 'Кожа', qty: 2, price: 1300000, image: null },
      { type: 'Комод', name: 'Комод', size: '180 × 50 × 85 см', material: 'Лак, латунь', qty: 1, price: 1900000, image: null },
    ],
  },
  {
    id: 'versace-baroque',
    name: 'Барокко',
    brand: 'Versace',
    room: 'Гостиная',
    description: 'Фото комплекта готовим. Приходите в шоурум, чтобы увидеть его вживую.',
    images: [],
    items: [
      { type: 'Диван', name: 'Диван', size: '250 × 95 × 82 см', material: 'Бархат, золочёный металл', qty: 1, price: 4500000, image: null },
      { type: 'Журнальный столик', name: 'Журнальный столик', size: 'Ø 100 × 40 см', material: 'Мрамор, металл', qty: 1, price: 1400000, image: null },
      { type: 'Панель', name: 'Стеновая панель', size: '300 × 270 см', material: 'Шпон, латунь', qty: 1, price: 2600000, image: null },
    ],
  },
  {
    id: 'cavalli-lounge',
    name: 'Лаунж',
    brand: 'Roberto Cavalli',
    room: 'Гостиная',
    description: 'Фото комплекта готовим. Приходите в шоурум, чтобы увидеть его вживую.',
    images: [],
    items: [
      { type: 'Диван', name: 'Диван', size: '270 × 105 × 76 см', material: 'Бархат', qty: 1, price: 4100000, image: null },
      { type: 'Кресло', name: 'Кресло', size: '90 × 90 × 80 см', material: 'Бархат', qty: 2, price: 1200000, image: null },
      { type: 'Тумба', name: 'ТВ-тумба', size: '220 × 50 × 55 см', material: 'Лак, сталь', qty: 1, price: 1600000, image: null },
    ],
  },
  {
    id: 'christopher-guy-library',
    name: 'Библиотека',
    brand: 'Christopher Guy',
    room: 'Кабинет',
    description: 'Фото комплекта готовим. Приходите в шоурум, чтобы увидеть его вживую.',
    images: [],
    items: [
      { type: 'Книжный шкаф', name: 'Книжный шкаф', size: '110 × 45 × 230 см', material: 'Шпон, стекло', qty: 2, price: 1800000, image: null },
      { type: 'Кресло', name: 'Кресло', size: '80 × 85 × 95 см', material: 'Кожа', qty: 1, price: 1150000, image: null },
      { type: 'Журнальный столик', name: 'Приставной столик', size: 'Ø 55 × 55 см', material: 'Мрамор, латунь', qty: 1, price: 450000, image: null },
    ],
  },
];

export const setTotal = (set) =>
  set.items.reduce((sum, item) => sum + item.price * item.qty, 0);

export const formatPrice = (value) =>
  new Intl.NumberFormat('ru-RU').format(value) + ' ₸';

// «Диван, 2 кресла, журнальный столик» — краткий состав для карточки.
const plural = {
  'Диван': ['диван', 'дивана', 'диванов'],
  'Кресло': ['кресло', 'кресла', 'кресел'],
  'Журнальный столик': ['журнальный столик', 'журнальных столика', 'журнальных столиков'],
  'Пуф': ['пуф', 'пуфа', 'пуфов'],
  'Тумба': ['тумба', 'тумбы', 'тумб'],
  'Комод': ['комод', 'комода', 'комодов'],
  'Панель': ['панель', 'панели', 'панелей'],
  'Книжный шкаф': ['книжный шкаф', 'книжных шкафа', 'книжных шкафов'],
  'Витрина': ['витрина', 'витрины', 'витрин'],
  'Буфет': ['буфет', 'буфета', 'буфетов'],
  'Обеденный стол': ['обеденный стол', 'обеденных стола', 'обеденных столов'],
  'Стул': ['стул', 'стула', 'стульев'],
};

const pick = (n, forms) => {
  const m10 = n % 10;
  const m100 = n % 100;
  if (m10 === 1 && m100 !== 11) return forms[0];
  if (m10 >= 2 && m10 <= 4 && (m100 < 12 || m100 > 14)) return forms[1];
  return forms[2];
};

export const setSummary = (set) => {
  const counts = new Map();
  set.items.forEach((i) => counts.set(i.type, (counts.get(i.type) || 0) + i.qty));
  const parts = [...counts].map(([type, n]) => {
    const forms = plural[type] || [type.toLowerCase(), type.toLowerCase(), type.toLowerCase()];
    return n === 1 ? forms[0] : `${n} ${pick(n, forms)}`;
  });
  const text = parts.join(', ');
  return text.charAt(0).toUpperCase() + text.slice(1);
};

export const itemCount = (set) => set.items.reduce((s, i) => s + i.qty, 0);

// На сайте показываем только комплекты с фото; остальные бренды — строкой «Также в шоуруме».
export const listedSets = sets.filter((s) => s.images.length > 0);
export const upcomingBrands = [...new Set(sets.filter((s) => !s.images.length).map((s) => s.brand))];
