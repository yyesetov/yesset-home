const paths = {
  'Диван': 'M4 15v7h24v-7M7 15v-3.5A2.5 2.5 0 0 1 9.5 9h13a2.5 2.5 0 0 1 2.5 2.5V15M4 15a1.5 1.5 0 0 1 3 0v3.5h18V15a1.5 1.5 0 0 1 3 0M7 22v3M25 22v3',
  'Кресло': 'M8 15v7h16v-7M11 15v-3.5A2.5 2.5 0 0 1 13.5 9h5a2.5 2.5 0 0 1 2.5 2.5V15M8 15a1.5 1.5 0 0 1 3 0v3.5h10V15a1.5 1.5 0 0 1 3 0M10 22v3M22 22v3',
  'Журнальный столик': 'M4 16.5h24v2.5H4zM7 19v6M25 19v6M10 16.5c0-1.5 1-2.5 2.5-2.5',
  'Пуф': 'M9 12h14a3 3 0 0 1 3 3v6a3 3 0 0 1-3 3H9a3 3 0 0 1-3-3v-6a3 3 0 0 1 3-3zM6 17h20',
  'Тумба': 'M9 8h14v16H9zM9 16h14M15 12h2M15 20h2M10 24v2M22 24v2',
  'Комод': 'M5 8h22v16H5zM5 13.3h22M5 18.6h22M14 10.6h4M14 16h4M14 21.3h4M7 24v2M25 24v2',
  'Панель': 'M6 5h20v22H6zM9 8h14v8H9zM9 19h14v5H9z',
  'Витрина': 'M9 3h14v22H9zM11.5 5.5h9v15h-9zM9 21h14M11.5 13h9M10 25v3M22 25v3',
  'Буфет': 'M4 9h24v14H4zM12 9v14M20 9v14M10.5 16h-1M13.5 16h1M18.5 16h1M21.5 16h1M6 23v3M26 23v3',
  'Обеденный стол': 'M3 13h26v2.5H3zM6 15.5V27M26 15.5V27M9 15.5v4h14v-4',
  'Стул': 'M11 4h10v11H11zM10 15h12v3H10zM11 18v9M21 18v9',
  'Книжный шкаф': 'M8 4h16v24H8zM8 10h16M8 16h16M8 22h16M11 7v3M13 6.5v3.5M17 13v3M19 12.5v3.5M12 19v3',
};

export function ItemIcon({ type, className = '' }) {
  const d = paths[type] || paths['Тумба'];
  return (
    <svg className={`item-icon ${className}`} viewBox="0 0 32 32" aria-hidden="true">
      <path d={d} />
    </svg>
  );
}

export const Chevron = ({ dir = 'right' }) => (
  <svg className={`chevron chevron--${dir}`} viewBox="0 0 16 16" aria-hidden="true">
    <path d="M6 3l5 5-5 5" />
  </svg>
);

export const Close = () => (
  <svg className="close-icon" viewBox="0 0 16 16" aria-hidden="true">
    <path d="M3 3l10 10M13 3L3 13" />
  </svg>
);
