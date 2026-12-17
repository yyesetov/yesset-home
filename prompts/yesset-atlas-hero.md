# YESSET home — герой «Коллекции» · Build Spec

> Вставьте весь документ как бриф. Стройте ровно то, что описано, — не больше и не меньше.
> Это адаптация спецификации «Perihelio Atlas» под мебельный шоурум YESSET home: та же механика героя-карусели,
> но вместо 3D-планет — фотографии коллекций мебели, вместо космоса — светлая штукатурка.
> Значения в разделах 5–10 точные. Данные в Приложении A — каркас: всё, что помечено `ЗАГЛУШКА`, заполняет владелец.

═══════════════════════════════════════════════════════════════════════════════
## 1 · ОБЗОР / КОНЦЕПЦИЯ
═══════════════════════════════════════════════════════════════════════════════

**YESSET home** — шоурум мебели в стиле современной классики в ТЦ Ncity, Астана. Это не интернет-магазин: покупка и
подбор — в шоуруме. Эта страница — **«Коллекции»**: один полноэкранный герой на светло-сером фоне цвета бетона/штукатурки,
который показывает пять коллекций (**Zara → Lux → Lola → Bentley → Minotti**) как карусель крупных фотографий.
Одна коллекция стоит большим кадром по центру, обрезанным нижним краем экрана; две соседние выглядывают из-за левого и
правого края; остальные ждут за экраном. Над кадром — огромное название коллекции тонкими прописными, поверх кадра —
кнопка-пилюля «Смотреть комплект», внизу — «приборная панель» из шести ячеек с мини-графиками
(состав, цена, отделка, обивка, размер, срок).

**Главное взаимодействие (одной фразой):** при переключении коллекции — стрелками, клавиатурой, кликом по боковому
кадру, свайпом или автопрокруткой раз в 9 с — все кадры плавно переезжают в новые позиции, весь интерфейс
перекрашивается в акцентный цвет коллекции, а буквы названия собираются из размытия по одной.

- Документ: `<html lang="ru">`, `<title>YESSET home — коллекции мебели современной классики в ТЦ Ncity</title>`.
- **Весь видимый текст — на русском, ровно как здесь написано.** Названия коллекций — латиницей, как есть.
- Главные правила: **фон — светлая штукатурка `#D8D7D4`, никогда белая вспышка и никогда чёрная** · **один экран, без
  прокрутки страницы** (кроме высоты ниже 560 px) · **только фотографии из `/images/collections/` — никаких стоковых
  картинок, 3D, WebGL и сгенерированных изображений.**

═══════════════════════════════════════════════════════════════════════════════
## 2 · СТЕК / ПОДГОТОВКА
═══════════════════════════════════════════════════════════════════════════════

- **Один самодостаточный `index.html`.** Без сборки, фреймворка и бандлера. (Если герой встраивается в существующий
  проект Vite + React YESSET home — компонент `CollectionsHero` с той же разметкой и тем же контроллером; см. §13.)
- Весь CSS — в одном `<style>` в `<head>`. Весь JS — в одном `<script type="module">` перед `</body>`, плюс крошечный
  блокирующий скрипт входа в `<head>` (§9).
- **Никаких внешних JS-библиотек.** Ни Three.js, ни GSAP, ни Swiper. Движение — CSS-переходы и Web Animations API.
- Организация кода внутри модуля:
  1. Данные + форматтеры — **Приложение A**.
  2. `createCarousel(el, opts)` — раскладка кадров по слотам, переходы, ввод (§10a).
  3. Контроллер интерфейса — render / switch / вход / автопрокрутка / ввод (§9–§10).
- Объект `CONFIG` в начале модуля:
  ```js
  const CONFIG = { autoplay: true, startCollection: 'Bentley', parallax: 1 }; // parallax: 0–2, шаг 0.1
  ```
  `startCollection` — одно из пяти названий; неизвестное значение → индекс 3 (Bentley).

═══════════════════════════════════════════════════════════════════════════════
## 3 · ШРИФТЫ
═══════════════════════════════════════════════════════════════════════════════

Одно семейство — **Jost** (геометрический гротеск, родственный буквам логотипа YESSET, поддерживает кириллицу).
```html
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Jost:wght@300;400;500;600&display=swap" rel="stylesheet">
```

| Роль | Начертание | Резерв |
|---|---|---|
| **Название коллекции** (огромное) | Jost 300, прописные | `'Jost','Helvetica Neue',Arial,sans-serif` |
| **Крупные значения** в ячейках | Jost 300 | то же |
| **Интерфейс** — меню, подписи, единицы, примечания, кнопки (прописные, разрядка .08em) | Jost 400/500 | то же |

Знак минуса и тире — типографские: «—» (U+2014) в тексте, «–» (U+2013) в диапазонах «6–8». Тысячи — неразрывный
пробел (U+00A0): `10 280 000 ₸`.

═══════════════════════════════════════════════════════════════════════════════
## 4 · ФАЙЛЫ / ФОТОГРАФИИ
═══════════════════════════════════════════════════════════════════════════════

**Используйте только эти файлы — не подменяйте и не придумывайте другие.** Все лежат в `public/images/collections/`
(в разметке путь `/images/collections/...`). Первый файл каждой коллекции — её **обложка** (центральный кадр).

| Коллекция | Обложка | Остальные кадры | Что на фото |
|---|---|---|---|
| Zara | `zara/zara-1.jpg` | `zara-2…zara-5.jpg` | столовая: две витрины, буфет; орех + чёрный рифлёный лак, латунные наконечники |
| Lux | `lux1/lux1-1.jpg` | `lux1-2, lux1-3.jpg` | гостиная: прямой диван, кресла, восьмиугольный журнальный стол; орех, светлый велюр, латунь |
| Lola | `lola/lola-1.jpg` | `lola-2…lola-5.jpg` | классика: изогнутый диван с резной спинкой, овальный стол на гнутых ножках; орех, жаккард, золочёный декор |
| Bentley | `bentley/bentley-1.jpg` | `bentley-2…bentley-12.jpg` | диваны и кресла в шпоне корня ореха и эбена макассар, мраморная стена с подсветкой |
| Minotti | `minotti/minotti-1.jpg` | `minotti-2…minotti-5.jpg` | модульный диван на подиуме из ореха с мраморной полкой |

Фото Zara, Lux и Lola — вертикальные 900×1600 (конвертированы из HEIC), Bentley и Minotti — разных пропорций.
Кадр всегда `object-fit: cover` со своим `object-position` из данных (Приложение A, поле `pos`).

- Логотип — словесный знак YESSET home, нарисованный в HTML/CSS (буква E — три бруска без стойки), разметка в §6.
- Иконка вкладки — SVG data URI: три бруска «E» на графитовом квадрате:
  ```html
  <link rel="icon" href="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 32 32'%3E%3Crect width='32' height='32' fill='%23000'/%3E%3Cpath d='M8 9h16M8 16h16M8 23h16' stroke='%23D8D7D4' stroke-width='2.4'/%3E%3C/svg%3E">
  ```

═══════════════════════════════════════════════════════════════════════════════
## 5 · ДИЗАЙН-СИСТЕМА — ПАЛИТРА · ТОКЕНЫ · СЛОИ
═══════════════════════════════════════════════════════════════════════════════

### 5.1 Палитра (`:root`)
```css
:root{
  --bg:#D8D7D4;                 /* фон: бетон / штукатурка */
  --bg-deep:#CDCCC8;            /* подложка под фото, пока оно грузится */
  --ink:#000000;                /* текст, логотип, линии */
  --ink-soft:#2E2E2D;           /* абзацы */
  --muted:#4E4D4A;              /* подписи, единицы, примечания (4.5:1 на фоне) */
  --hair:rgba(0,0,0,.18);       /* верхняя линия ячейки, рамки */
  --track:rgba(0,0,0,.12);      /* пустые дорожки графиков */
  --ring:rgba(0,0,0,.45);       /* рамка круглых кнопок, пустая точка */
  --seg-2:rgba(0,0,0,.55);      /* сегмент состава 2 */
  --seg-3:rgba(0,0,0,.28);      /* сегмент состава 3 */
  --glass:rgba(216,215,212,.72);/* заливка кнопки поверх фото (+ blur 8px) */
  --accent:#8A4B1C;             /* ЖИВОЙ — меняет JS по коллекции */
  --accent-soft:#8A4B1C33;      /* ЖИВОЙ — accent + альфа "33" */
  --ease-expo:cubic-bezier(.16,1,.3,1);
  --gutter:clamp(16px,4vw,56px);
  --gutter-wide:clamp(16px,6vw,96px);
  --font:'Jost','Helvetica Neue',Arial,sans-serif;
  /* фактура штукатурки: мелкое зерно + крупные разводы (SVG feTurbulence, без файлов) */
  --grain:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='240' height='240'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.85' numOctaves='2' stitchTiles='stitch'/%3E%3CfeColorMatrix values='0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 .1 0'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E");
}
```

### 5.2 Акценты коллекций (весь интерфейс перекрашивается из этой таблицы)
Цвета взяты из материалов на фото и затемнены до контраста ≥ 3:1 на `#D8D7D4`.

| # | Коллекция | Акцент | Откуда цвет |
|---|---|---|---|
| 01 | Zara | `#7E6418` | латунь наконечников |
| 02 | Lux | `#7B4A2E` | орех каркаса |
| 03 | Lola | `#7A5C2C` | золочёный декор на орехе |
| 04 | **Bentley (по умолчанию)** | `#8A4B1C` | корень ореха под лаком |
| 05 | Minotti | `#4E5F61` | серый мрамор стены |

При каждом переключении JS ставит **только** `hero.style.setProperty('--accent', a)` и `--accent-soft` = `a + '33'`.
Каждый потребитель акцента читает переменную и имеет свой переход (§7). Никогда не красьте элементы по отдельности.

### 5.3 Без вспышки (все три способа обязательны)
```css
html,body{background:#D8D7D4 !important;color:#000}           /* ПЕРВОЕ правило таблицы стилей */
html,body{background-color:var(--bg);background-image:var(--grain);margin:0;-webkit-font-smoothing:antialiased;overflow-x:clip}
```
плюс `<body style="background:#D8D7D4;color:#000">` инлайном, плюс подложка `--bg-deep` у каждого кадра, пока фото
грузится. Первая отрисовка — ровный светло-серый экран с уже стоящим интерфейсом.

### 5.4 Слои (сзади → вперёд, внутри `.hero`)
| Слой | Элемент | z-index | Примечание |
|---|---|---|---|
| 0 | `.hero` фон `--bg` + зерно | — | `position:relative; overflow:hidden` |
| 1 | `.stage` с пятью `.frame` | auto | `inset:0`, принимает клик/свайп/перетаскивание |
| 2 | `.scrim` нижний градиент | auto | `pointer-events:none`, в цвет фона — чтобы панель читалась поверх фото |
| 3 | `.title-wrap` | 2 | `pointer-events:none` |
| 3 | `.side` ×2, `.orb` ×2 | 2 | настоящие кнопки |
| 3 | `.dock` (кнопка + панель) | 2 | `pointer-events:none`; кнопка и сетка включают `auto` |
| 4 | `.header` | 3 | |
| 5 | `.nav` как открытое меню (≤759 px) | 4 | |

═══════════════════════════════════════════════════════════════════════════════
## 6 · РАЗМЕТКА (точный DOM)
═══════════════════════════════════════════════════════════════════════════════

**ВАЖНО: разметка поставляется заполненной состоянием Bentley**, чтобы первая отрисовка была полной до запуска JS;
`render(i)` затем идемпотентно её перезаписывает.

```html
<body style="background:#D8D7D4;color:#000">
<main class="hero" id="hero">

  <div class="stage" id="stage">
    <!-- 5 кадров, порядок = порядок коллекций. Классы слотов ставит JS; data-d — смещение от текущей (−2…2) -->
    <button type="button" class="frame" data-i="0" data-d="2"  aria-label="Коллекция Zara"><img src="/images/collections/zara/zara-1.jpg" alt="" style="object-position:50% 60%"></button>
    <button type="button" class="frame" data-i="1" data-d="-2" aria-label="Коллекция Lux"><img src="/images/collections/lux1/lux1-1.jpg" alt="" style="object-position:50% 62%"></button>
    <button type="button" class="frame" data-i="2" data-d="-1" aria-label="Коллекция Lola"><img src="/images/collections/lola/lola-1.jpg" alt="" style="object-position:50% 58%"></button>
    <button type="button" class="frame" data-i="3" data-d="0"  aria-label="Коллекция Bentley" tabindex="-1"><img src="/images/collections/bentley/bentley-1.jpg" alt="Гостиная Bentley: диваны в шпоне корня ореха на фоне мраморной стены" style="object-position:50% 62%" fetchpriority="high"></button>
    <button type="button" class="frame" data-i="4" data-d="1"  aria-label="Коллекция Minotti"><img src="/images/collections/minotti/minotti-1.jpg" alt="" style="object-position:40% 55%"></button>
  </div>
  <div class="scrim" aria-hidden="true"></div>

  <header class="header" id="header">
    <a class="brand" href="#" aria-label="YESSET home — на главную">
      <span class="wm" aria-hidden="true">Y<span class="wm-e"><i></i><i></i><i></i></span>SS<span class="wm-e"><i></i><i></i><i></i></span>T</span>
      <span class="wm-sub" aria-hidden="true">home</span>
    </a>
    <nav class="nav" id="site-nav" aria-label="Основное меню">          <!-- один набор ссылок; ≤759px — панель, не дублируется -->
      <a href="#" aria-current="page">Коллекции</a>
      <a href="#showroom">Шоурум</a>
      <a href="#contacts">Контакты</a>
    </nav>
    <button type="button" class="burger" id="burger" aria-label="Открыть меню" aria-controls="site-nav" aria-expanded="false">
      <span></span><span></span>
    </button>
  </header>

  <div class="title-wrap">
    <h1 class="title" id="title" aria-label="Bentley">
      <span data-l aria-hidden="true">B</span><span data-l aria-hidden="true">E</span><span data-l aria-hidden="true">N</span><span data-l aria-hidden="true">T</span><span data-l aria-hidden="true">L</span><span data-l aria-hidden="true">E</span><span data-l aria-hidden="true">Y</span>
    </h1>
    <p class="title-sub" id="title-sub">Гостиная · корень ореха и эбен макассар</p>
  </div>

  <!-- Боковые кнопки: подпись + круг с каждой стороны, ОБЕ вызывают go(±1) -->
  <button type="button" class="side side--prev" id="prev" aria-label="Предыдущая коллекция: Lola">
    <span class="side__num" id="prev-num">← 03</span>
    <span class="side__name" id="prev-name">Lola</span>
  </button>
  <button type="button" class="side side--next" id="next" aria-label="Следующая коллекция: Minotti">
    <span class="side__num" id="next-num">05 →</span>
    <span class="side__name" id="next-name">Minotti</span>
  </button>
  <button type="button" class="orb orb--prev" id="orb-prev" aria-label="Предыдущая коллекция">
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.3" aria-hidden="true"><path d="M13 8H3M7 4L3 8l4 4"/></svg>
  </button>
  <button type="button" class="orb orb--next" id="orb-next" aria-label="Следующая коллекция">
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.3" aria-hidden="true"><path d="M3 8h10M9 4l4 4-4 4"/></svg>
  </button>

  <div class="dock">
    <div class="cta-row">
      <a class="cta" href="#set/bentley" id="cta"><span id="cta-label">Смотреть комплект Bentley</span></a>
    </div>

    <div class="stats" id="stats">                                       <!-- 6 ячеек, этот порядок -->
      <!-- 1 · СОСТАВ — сегменты по типам (ВСЕГДА 3 узла; неиспользуемый = ширина 0%) -->
      <div class="stat">
        <div class="stat__label">Состав</div>
        <div class="stat__value" data-v><span class="stat__big" id="set-big">8</span><span class="stat__unit" id="set-unit">предметов</span></div>
        <div class="stat__viz"><div class="comp"><div class="comp__seg" style="width:50.00%"></div><div class="comp__seg" style="width:37.50%"></div><div class="comp__seg" style="width:12.50%"></div></div></div>
        <div class="stat__note" data-v id="set-note">Диван, 2 кресла, 2 столика, пуф, 2 тумбы</div>
      </div>
      <!-- 2 · ЦЕНА — маркер на дорожке от самой доступной до самой дорогой коллекции -->
      <div class="stat">
        <div class="stat__label">Цена комплекта</div>
        <div class="stat__value" data-v><span class="stat__big" id="price-big">10,3</span><span class="stat__unit">млн ₸</span></div>
        <div class="stat__viz"><div class="range"><div class="range__mark" id="price-mark" style="left:100%"></div></div></div>
        <div class="stat__note" data-v id="price-note">Предметы и по отдельности</div>
      </div>
      <!-- 3 · ОТДЕЛКА — точки вариантов отделки (до 6) -->
      <div class="stat">
        <div class="stat__label">Отделка</div>
        <div class="stat__value" data-v><span class="stat__big" id="wood-big">Орех</span></div>
        <div class="stat__viz"><div class="dots" id="wood-dots"><span class="dot"></span><span class="dot"></span><span class="dot" hidden></span><span class="dot" hidden></span><span class="dot" hidden></span><span class="dot" hidden></span></div></div>
        <div class="stat__note" data-v id="wood-note">Корень ореха и эбен макассар, лак</div>
      </div>
      <!-- 4 · ОБИВКА — точки вариантов ткани (до 8) + "+N" -->
      <div class="stat">
        <div class="stat__label">Обивка</div>
        <div class="stat__value" data-v><span class="stat__big" id="fabric-big">Велюр</span></div>
        <div class="stat__viz"><div class="dots" id="fabric-dots"><span class="dot"></span><span class="dot"></span><span class="dot"></span><span class="dot"></span><span class="dot" hidden></span><span class="dot" hidden></span><span class="dot" hidden></span><span class="dot" hidden></span><span class="dots__more" id="fabric-more"></span></div></div>
        <div class="stat__note" data-v id="fabric-note">4 цвета в шоуруме</div>
      </div>
      <!-- 5 · РАЗМЕР — длина главного предмета на шкале 0→450 см, отметка «обычный диван» 220 см -->
      <div class="stat">
        <div class="stat__label">Главный предмет</div>
        <div class="stat__value" data-v><span class="stat__big" id="size-big">280</span><span class="stat__unit">см</span></div>
        <div class="stat__viz"><div class="meter"><div class="meter__fill" id="size-fill" style="width:62.22%"></div><div class="meter__ref" title="Обычный диван, 220 см" style="left:48.89%"></div></div></div>
        <div class="stat__note" data-v id="size-note">Диван трёхместный</div>
      </div>
      <!-- 6 · СРОК — недели на шкале 0→16; «в наличии» = 0 -->
      <div class="stat">
        <div class="stat__label">Срок</div>
        <div class="stat__value" data-v><span class="stat__big" id="lead-big">В наличии</span><span class="stat__unit" id="lead-unit"></span></div>
        <div class="stat__viz"><div class="meter"><div class="meter__fill" id="lead-fill" style="width:0%"></div></div></div>
        <div class="stat__note" data-v id="lead-note">Стоит в шоуруме</div>
      </div>
    </div>
  </div>

  <p class="sr-only" id="collection-status" aria-live="polite"></p>   <!-- объявляет только переключения пользователем -->
</main>
</body>
```
Важное в разметке:
- `[data-v]` — 12 элементов, которые анимируются при переключении (строка значения + примечание каждой ячейки).
- `[data-l]` — буквы названия, пересобираются при каждом переключении (`[...name.toUpperCase()]`).
- Кадры — настоящие `<button>`: клик по боковому кадру выбирает коллекцию. Центральный кадр `tabindex="-1"` и
  `aria-hidden` для `alt` соседей (у соседей `alt=""` — их называет `aria-label` кнопки).
- Пустой `stat__unit` скрыт (`:empty`).

═══════════════════════════════════════════════════════════════════════════════
## 7 · CSS — ТОЧНЫЕ ЗНАЧЕНИЯ
═══════════════════════════════════════════════════════════════════════════════

```css
a{color:var(--ink);text-decoration:none}
button{font:inherit;color:inherit}
.hero{position:relative;width:100%;height:100vh;min-height:560px;overflow:hidden;color:var(--ink);font-family:var(--font)}
@supports (height:100svh){ .hero{height:100svh} }

/* ── Кадры ──────────────────────────────────────────────────────────────── */
.stage{position:absolute;inset:0}
.frame{position:absolute;left:50%;top:0;padding:0;border:0;background:var(--bg-deep);cursor:pointer;overflow:hidden;
       width:var(--fw);aspect-ratio:3/4;transform-origin:50% 0;
       transform:translate(calc(-50% + var(--fx)), var(--fy)) scale(var(--fs));
       transition:transform .9s var(--ease-expo), opacity .6s ease, filter .9s var(--ease-expo)}
.frame img{display:block;width:100%;height:100%;object-fit:cover;transition:transform 1.2s var(--ease-expo)}
.frame[data-d="0"]{cursor:grab}
.frame.is-dragging{cursor:grabbing}
.frame.no-anim{transition:none}                 /* телепорт при перескоке через край, §10a */
.frame[data-d="1"],.frame[data-d="-1"]{filter:saturate(.85) brightness(.97)}
.frame[data-d="2"],.frame[data-d="-2"]{opacity:0;pointer-events:none}
@media (hover:hover){ .frame[data-d="1"]:hover img,.frame[data-d="-1"]:hover img{transform:scale(1.03)} }
.scrim{position:absolute;left:0;right:0;bottom:0;height:42%;pointer-events:none;
       background:linear-gradient(to top, rgba(216,215,212,.96) 18%, rgba(216,215,212,0))}

/* ── Шапка ──────────────────────────────────────────────────────────────── */
.header{position:absolute;top:0;left:0;right:0;z-index:3;display:flex;align-items:center;justify-content:space-between;
        gap:24px;padding:24px var(--gutter)}
.brand{display:inline-flex;align-items:baseline;gap:.8em;min-height:44px;align-items:center}
.wm{display:inline-flex;align-items:center;font-weight:400;font-size:21px;letter-spacing:.14em;line-height:1}
.wm-e{display:inline-flex;flex-direction:column;justify-content:space-between;width:.56em;height:.7em;margin-right:.14em}
.wm-e i{display:block;height:.085em;background:currentColor}
.wm-sub{font-size:14px;letter-spacing:.12em}
.nav{display:flex;align-items:center;gap:clamp(20px,3vw,40px)}
.nav a{position:relative;display:inline-flex;align-items:center;min-height:44px;font-size:12px;font-weight:500;
       letter-spacing:.08em;text-transform:uppercase;color:var(--ink-soft);transition:color .25s}
.nav a[aria-current="page"]{color:var(--ink)}
.nav a[aria-current="page"]::after{content:"";position:absolute;left:0;right:0;bottom:10px;height:1px;background:var(--accent);transition:background .6s}
.burger{display:flex;flex-direction:column;align-items:flex-end;gap:6px;background:none;border:0;padding:10px 0 10px 10px;cursor:pointer}
.burger span{display:block;height:1.5px;background:var(--ink);transition:transform .3s var(--ease-expo),width .3s var(--ease-expo)}
.burger span:nth-child(1){width:26px}
.burger span:nth-child(2){width:16px}

/* ── Название ───────────────────────────────────────────────────────────── */
.title-wrap{position:absolute;left:0;right:0;top:13%;z-index:2;display:flex;flex-direction:column;align-items:center;gap:10px;pointer-events:none}
.title{margin:0;display:flex;font-weight:300;
       font-size:clamp(min(64px, calc((100vw - 32px) / 4.6)), 13vw, 210px);   /* MINOTTI и BENTLEY влезают на 320px */
       line-height:.9;letter-spacing:-0.02em;text-transform:uppercase;color:var(--ink)}
.title [data-l]{display:inline-block}
.title-sub{margin:0;font-size:12px;font-weight:500;letter-spacing:.08em;text-transform:uppercase;color:var(--muted)}

/* ── Боковые кнопки ─────────────────────────────────────────────────────── */
.side{position:absolute;z-index:2;top:50%;transform:translateY(-50%);display:flex;flex-direction:column;gap:6px;
      background:none;border:0;padding:8px 0;cursor:pointer;color:var(--ink);transition:opacity .25s}
.side--prev{left:var(--gutter);align-items:flex-start;text-align:left}
.side--next{right:var(--gutter);align-items:flex-end;text-align:right}
.side__num{display:inline-block;padding:3px 8px;background:var(--glass);-webkit-backdrop-filter:blur(8px);backdrop-filter:blur(8px);
      font-size:12px;font-weight:500;letter-spacing:.08em}
.side__name{display:inline-block;padding:2px 8px;background:var(--glass);-webkit-backdrop-filter:blur(8px);backdrop-filter:blur(8px);
      font-weight:300;font-size:clamp(20px,2vw,28px);letter-spacing:-0.01em;text-transform:uppercase}
.orb{position:absolute;z-index:2;top:calc(50% + 52px);width:48px;height:48px;padding:0;border-radius:50%;
     border:1px solid var(--ring);background:var(--glass);color:var(--ink);display:grid;place-items:center;cursor:pointer;
     transition:background .25s,color .25s,border-color .25s}
.orb--prev{left:var(--gutter)}
.orb--next{right:var(--gutter)}
@media (hover:hover){
  .side:hover{opacity:.7}
  .orb:hover{background:var(--ink);color:var(--bg);border-color:var(--ink)}
  .nav a:hover{color:var(--ink)}
}

/* ── Док: кнопка + приборная панель ─────────────────────────────────────── */
.dock{position:absolute;z-index:2;left:var(--gutter-wide);right:var(--gutter-wide);bottom:clamp(20px,5vh,56px);
      display:flex;flex-direction:column;align-items:stretch;gap:clamp(20px,6vh,64px);pointer-events:none}
.cta-row{display:flex;justify-content:center}
.cta{pointer-events:auto;display:inline-flex;align-items:center;min-height:48px;padding:0 30px;
     border:1px solid var(--accent);background:var(--glass);-webkit-backdrop-filter:blur(8px);backdrop-filter:blur(8px);
     font-size:12px;font-weight:500;letter-spacing:.08em;text-transform:uppercase;color:var(--ink);
     transition:background .3s,color .3s,border-color .8s,transform .2s}
@media (hover:hover){ .cta:hover{background:var(--accent);color:#fff;transform:translateY(-2px)} }
.cta:active{transform:scale(.98)}
.stats{pointer-events:auto;display:grid;grid-template-columns:repeat(6,minmax(0,1fr));gap:28px clamp(16px,2.4vw,36px)}
.stat{position:relative;display:flex;flex-direction:column;gap:9px;min-width:0;padding-top:14px;border-top:1px solid var(--hair)}
.stat::before{content:"";position:absolute;left:0;top:-1px;width:26px;height:1px;background:var(--accent);transition:background .8s}
.stat__label{font-size:12px;font-weight:500;letter-spacing:.08em;text-transform:uppercase;color:var(--muted)}
.stat__value{display:flex;align-items:baseline;gap:6px;white-space:nowrap;min-width:0}
.stat__big{font-weight:300;font-size:clamp(26px,2.6vw,42px);line-height:.95;letter-spacing:-0.02em}
.stat__unit{font-size:13px;font-weight:500;color:var(--muted)}
.stat__unit:empty{display:none}
.stat__viz{position:relative;height:10px;display:flex;align-items:center}
.stat__note{font-size:13px;line-height:1.4;color:var(--ink-soft);text-wrap:pretty}

/* график 1 — состав */
.comp{flex:1;display:flex;height:4px;overflow:hidden;background:var(--track)}
.comp__seg{flex:none;height:100%;margin-right:2px;transition:width .9s var(--ease-expo),background .8s}
.comp__seg:nth-child(1){background:var(--accent)}
.comp__seg:nth-child(2){background:var(--seg-2)}
.comp__seg:nth-child(3){background:var(--seg-3)}
.comp__seg.is-empty{margin-right:0}
/* график 2 — цена на общей дорожке */
.range{position:relative;flex:1;height:4px;background:var(--track)}
.range__mark{position:absolute;top:-3px;width:3px;height:10px;margin-left:-1.5px;background:var(--accent);
       box-shadow:0 0 0 3px var(--accent-soft);transition:left .9s var(--ease-expo),background .8s}
/* графики 5/6 — шкала с опорной отметкой */
.meter{position:relative;flex:1;height:4px;background:var(--track)}
.meter__fill{position:absolute;left:0;top:0;bottom:0;background:var(--accent);transition:width .9s var(--ease-expo),background .8s}
.meter__ref{position:absolute;top:-3px;width:1.5px;height:10px;background:var(--ink)}
/* графики 3/4 — точки вариантов */
.dots{display:flex;align-items:center;gap:4px;overflow:hidden}
.dot{flex:none;width:6px;height:6px;border-radius:50%;box-sizing:border-box;background:var(--accent);border:1px solid var(--accent);transition:background .8s,border-color .8s}
.dot.is-none{background:transparent;border-color:var(--ring)}
.dot[hidden]{display:none}
.dots__more{font-size:12px;font-weight:500;color:var(--muted);margin-left:2px}

.sr-only{position:absolute;width:1px;height:1px;padding:0;margin:-1px;overflow:hidden;clip:rect(0 0 0 0);white-space:nowrap;border:0}
:focus-visible{outline:2px solid var(--ink);outline-offset:4px}
```
Все `:hover` — только внутри `@media (hover:hover)`.

═══════════════════════════════════════════════════════════════════════════════
## 8 · АДАПТИВ — УРОВНИ (порядок каскада важен)
═══════════════════════════════════════════════════════════════════════════════

Что обязано пережить любой уровень: **огромное название · центральный кадр снизу · соседи с номерами и названиями ·
кнопка «Смотреть комплект» · все шесть ячеек с графиками.**

**Уровень 1 — база, ≥760 px.** Всё из §7. Меню в строку. Бургер виден, но декоративен (JS: `aria-hidden="true"`,
`tabindex="-1"`; CSS `@media (min-width:760px){ .burger{cursor:default} }`).

**Уровень 2 — `@media (max-width:759px)`** — меню в бургер, панель 3 × 2.
```css
.nav{display:none}
.header[data-menu="open"] .nav{display:flex;position:absolute;z-index:4;top:calc(100% - 8px);right:var(--gutter);
   flex-direction:column;align-items:flex-start;gap:4px;padding:14px 22px;min-width:180px;
   background:rgba(216,215,212,.94);-webkit-backdrop-filter:blur(12px);backdrop-filter:blur(12px);border:1px solid var(--hair)}
.header[data-menu="open"] .burger span:nth-child(1){width:22px;transform:translateY(3.75px) rotate(45deg)}
.header[data-menu="open"] .burger span:nth-child(2){width:22px;transform:translateY(-3.75px) rotate(-45deg)}
.stats{grid-template-columns:repeat(3,minmax(0,1fr));gap:20px clamp(12px,2.6vw,36px)}
.stat__big{font-size:clamp(20px,6vw,28px)}
.stat__note{font-size:12px}
```

**Уровень 3 — боковые кнопки в ряд: `@media (max-width:759px), (max-aspect-ratio:4/5)`**
```css
.side--prev{left:calc(var(--gutter) + 58px)}
.side--next{right:calc(var(--gutter) + 58px)}
.orb{top:50%;transform:translateY(-50%)}
```

**Уровень 4 — портрет: `@media (max-aspect-ratio:4/5)`.** Карусель переходит на портретные слоты при том же пороге
(§10a): верх центрального кадра на 30 % высоты, соседи на ~36 %. Боковые кнопки — на соседние кадры:
```css
.side,.orb{top:36%}
```

**Уровень 5 — телефон: `@media (max-width:599px)`**
```css
.header{padding:16px var(--gutter)}
.title-wrap{top:max(76px,13%)}
.cta{padding:0 22px}
```

**Уровень 6 — низкие маленькие экраны: `@media (max-width:759px) and (max-height:739px)`**
```css
.stat__note{display:none}
.stats{row-gap:16px}
.title-sub{display:none}
```

**Уровень 7 — `prefers-reduced-motion: reduce`** — §11.

Жёсткие правила: **нет горизонтальной прокрутки от 320 до 2560 px**; на ≥1920 px название упирается в 210 px.
Проверить размеры, на каждом — **ноль наложений элементов управления** (название, боковые кнопки, кнопка, панель):
320×568 · 360×640 · 375×667 · 390×844 · 430×932 · 768×1024 · 844×390 · 1024×600 · 1280×720 · 1440×900 · 1920×1080 · 2560×1440.

═══════════════════════════════════════════════════════════════════════════════
## 9 · ВХОДНАЯ АНИМАЦИЯ (один раз, потом убирает за собой)
═══════════════════════════════════════════════════════════════════════════════

Две независимые части. **Текст никогда не ждёт фотографий.**

### 9a · Кадры «собираются»
1. До загрузки обложки центральный кадр стоит в своём слоте с подложкой `--bg-deep` — без спиннера и процентов.
2. Когда обложка центральной коллекции загрузилась (`img.decode()`), кадр поднимается в слот с `translateY(+6vh)` и
   `opacity .4 → 1` за 1.2 с `var(--ease-expo)`. Затем соседи ±1 выезжают из-за краёв (`fx` от ±(50vw + ширина) до слота)
   с задержкой 150 мс. Остальные кадры просто встают в припаркованные слоты.
3. Порядок загрузки: центр → ±1 → ±2 (`loading="eager"` только у центра, у остальных `lazy` + ручная предзагрузка
   после `onReady`).

### 9b · Текст — буквы названия + значения панели
- **Взвести до первой отрисовки** — инлайн, блокирующе, в `<head>` ДО `<style>`:
  ```html
  <script>(function(){try{if(!matchMedia('(prefers-reduced-motion: reduce)').matches)document.documentElement.classList.add('anim')}catch(e){}})();</script>
  ```
  ```css
  .anim .title [data-l], .anim .stat [data-v]{opacity:0}
  ```
- **Драйвер** — как в оригинале: `await Promise.race([document.fonts.ready, 500 ms])`, двойной rAF, `animateText(+1)`,
  в `finally` — снять `.anim`.

| Элемент | Из → В | Длительность | Кривая | Задержка |
|---|---|---|---|---|
| Буква *k* | `opacity 0, translateY(45%), blur(12px)` → `opacity 1, none, blur(0)` | 900 мс | `cubic-bezier(.16,1,.3,1)` | `k × 50 мс` |
| `[data-v]` *k* (12 узлов) | `opacity 0, translateY(10px)` → `opacity 1, none` | 700 мс | та же | `300 + k × 60 мс` |

- Шапка, боковые кнопки, кнопка «Смотреть комплект», подписи и графики видны с первой отрисовки.
- Очистка: WAAPI без `fill:'forwards'`; после первого кадра `.anim` снят.

═══════════════════════════════════════════════════════════════════════════════
## 10 · ГЛАВНЫЙ МЕХАНИЗМ — КАРУСЕЛЬ КОЛЛЕКЦИЙ + ХОРЕОГРАФИЯ ПЕРЕКЛЮЧЕНИЯ
═══════════════════════════════════════════════════════════════════════════════

Прокрутки страницы нет. Движение — только вход (§9), переключение и лёгкий параллакс указателя.

### 10a · Карусель — `createCarousel(el, opts)`
- **Слоты** (`slot(d)`, d — смещение от текущей коллекции с переходом через край, ∈ [−2, 2]). Размеры в px от размеров
  `.hero` (W × H):
  - **Ландшафт** (`W/H > 0.8`): ширина центрального кадра `Fc = min(0.36W, 0.62H · 3/4)`; верх кадра на `0.34H`
    (низ обрезан краем экрана). Соседи ±1: ширина `Fs = 0.55Fc`, верх на `0.30H`, центр по X на `±(0.5W − 0.35Fs)`
    → видно ~⅔ кадра у края. ±2: припаркованы за экраном на `±(0.5W + 1.2Fs)`, `opacity 0`.
  - **Портрет** (`W/H ≤ 0.8`): `Fc = min(0.78W, 0.5H · 3/4)`, верх на `0.30H`; `Fs = 0.42Fc`, верх на `0.36H`,
    центр по X на `±(0.5W − 0.30Fs)`.
  - Каждый кадр получает CSS-переменные `--fw` (ширина = Fc для всех; размер соседа задаёт `--fs = Fs/Fc`), `--fx`, `--fy`.
    Пересчёт — `ResizeObserver` на `.hero`.
- **Переход:** смена слота = смена `--fx/--fy/--fs` → CSS-переход `transform .9s var(--ease-expo)`.
- **Защита перескока:** кадр, у которого новый слот на противоположной стороне на расстоянии ≥ 2, получает `.no-anim`,
  ставится сразу в новый слот, и через двойной rAF класс снимается — он никогда не пролетает через весь экран.
- **Кадр, приходящий в центр**, получает лёгкий «доводочный» зум картинки: `img` 1.06 → 1 за 1.2 с.
- **Параллакс:** `pointermove` по окну → `px, py ∈ [−1, 1]`, сглаживание `1 − e^(−2.5·dt)` в rAF; центральный кадр
  сдвигается на `(px·8·parallax, py·5·parallax)` px, картинка внутри — на `(−px·12·parallax, −py·8·parallax)` px
  (глубина без 3D). На тач-устройствах и при reduced motion параллакс 0.
- **Ввод на кадрах:** клик по кадру ±1 → `onSelect(i)`; свайп по сцене с |dx| > 50 px и |dx| > |dy| →
  `onSwipe(dx < 0 ? +1 : −1)`; перетаскивание мышью центрального кадра на > 80 px тоже листает. Каждый `pointerdown`
  вызывает `onInteract()` (сброс автопрокрутки).
- **API:** `{ goTo(k), setParallax(v), dispose() }`.

### 10b · Контроллер (значения точные)
```js
const $ = id => document.getElementById(id);
const hero = $('hero'), title = $('title'), stats = $('stats'), status = $('collection-status');
const N = COLLECTIONS.length;                       // 5
const startIndex = () => { const k = NAMES.indexOf(CONFIG.startCollection); return k < 0 ? 3 : k; };
const RM = matchMedia('(prefers-reduced-motion: reduce)').matches;
let cur = startIndex(), dir = 1, last = Date.now(), carousel = null;

function go(d, opts){ goTo((cur + d + N) % N, d, opts); }
function goTo(k, d, { auto = false } = {}){
  if (k === cur) return;
  dir = d ?? ((k - cur + N) % N <= N / 2 ? 1 : -1);
  last = Date.now();
  cur = k;
  render(k);
  carousel?.goTo(k);
  if (!RM) animateText(dir);
  if (!auto) status.textContent = `${COLLECTIONS[k].name} · коллекция ${k + 1} из ${N}`;
}
// animateText(dir) — как в оригинале: буквы из translateY(±45%) + blur(12px), значения из translateY(10px).
```
**`render(i)`** — синхронно, идемпотентно, при запуске и на каждом переключении:
1. `--accent` и `--accent-soft` на `hero`.
2. Название: `aria-label = name`; по одному `<span data-l aria-hidden="true">` на символ `name.toUpperCase()`;
   подзаголовок `title-sub` = `room · материалы`.
3. Соседи `pi = (i+N−1)%N`, `ni = (i+1)%N`: `prev-num = "← " + pad(pi+1)`, `next-num = pad(ni+1) + " →"`, названия,
   `aria-label` кнопок.
4. Кнопка: текст `Смотреть комплект ${name}`, `href = '#set/' + slug`.
5. Панель из `statVals(DATA[i])` (Приложение A): тексты, ширины сегментов (`is-empty` при `'0%'`), `left` маркера цены,
   заливки шкал, точки (показать `filled`, остальные `[hidden]`; при 0 — одна точка `.is-none`), `+N`.
Менять только `style.width/left` и текст — переходы CSS делают движение. DOM панели не пересобирать.

**Запуск:**
```js
render(cur);
entrance();
carousel = createCarousel($('stage'), {
  index: cur, parallax: RM ? 0 : CONFIG.parallax, reducedMotion: RM,
  onSelect: k => goTo(k), onSwipe: d => go(d),
  onReady: () => hero.classList.add('is-ready'),
  onInteract: () => { last = Date.now(); },
});
```

### 10c · Автопрокрутка, клавиатура, меню
- **Автопрокрутка:** `setInterval(…, 500)`; `go(+1, { auto:true })` при `CONFIG.autoplay && !RM && !document.hidden &&
  !hero.querySelector(':focus-visible') && Date.now() − last > 9000`. При возврате на вкладку — сброс `last`.
- **Клавиатура:** `ArrowRight → go(+1)`, `ArrowLeft → go(−1)`; игнорировать при модификаторах и в полях ввода.
- **Кнопки:** `#prev`, `#orb-prev` → `go(−1)`; `#next`, `#orb-next` → `go(+1)`.
- **Бургер (≤759 px):** `header.dataset.menu = 'open'`, `aria-expanded`, `aria-label` («Открыть меню» / «Закрыть меню»).
  Закрывается кликом вне, кликом по ссылке, `Escape` (фокус — на бургер). При ≥760 px — закрыть и сделать декоративным.

═══════════════════════════════════════════════════════════════════════════════
## 11 · ДОСТУПНОСТЬ
═══════════════════════════════════════════════════════════════════════════════

- **`prefers-reduced-motion: reduce`:** нет `.anim`, переключение мгновенное (без букв и сдвигов), автопрокрутка выкл.,
  параллакс 0, кадры встают в слоты без перехода, и
  ```css
  @media (prefers-reduced-motion: reduce){ *,*::before,*::after{transition-duration:0s !important;animation:none !important} }
  ```
- Название озвучивается через `aria-label`, буквы скрыты. Переключения объявляются в `#collection-status` **только по
  действию пользователя**.
- Все элементы управления — настоящие `<button type="button">` или ссылки, с подписями; фокус виден
  (`2px solid var(--ink)`, отступ 4 px). Все цели касания ≥ 44 px.
- Слои `.scrim`, `.title-wrap`, `.dock` — `pointer-events:none`, кроме кнопки и панели.
- Контраст: текст на фоне и на полупрозрачных подложках `--glass` ≥ 4.5:1; акценты ≥ 3:1.

═══════════════════════════════════════════════════════════════════════════════
## 12 · ПРОВЕРКА ПРИЁМКИ / ЗАПРЕЩЕНО
═══════════════════════════════════════════════════════════════════════════════

### Проверка
1. **Первая отрисовка** — ровный `#D8D7D4` с шапкой, боковыми кнопками, кнопкой и подписями панели. Никогда белый или чёрный.
2. **Старт на Bentley:** название `BENTLEY`; слева `← 03 / Lola`; справа `05 → / Minotti`; кнопка
   `Смотреть комплект Bentley`; панель — значения Bentley из Приложения A.
3. Пять нажатий → возвращают на Bentley с тем же интерфейсом; ← роняет буквы сверху; клик по боковому кадру выбирает
   коллекцию; свайп 50 px переключает.
4. При переключении все потребители акцента (линия меню, рамка кнопки, метки ячеек, сегменты, шкалы, точки, маркер цены)
   перекрашиваются вместе; шкалы едут `.9s` expo; ничего не мигает и не прыгает.
5. Кадр, приходящий в центр, никогда не пролетает через весь экран с противоположного края.
6. Автопрокрутка через 9 с бездействия; любой ввод перезапускает отсчёт; пауза на скрытой вкладке и при фокусе с клавиатуры.
7. После входа: нет `.anim`, и `document.getAnimations().length === 0` после последнего появления.
8. Нет горизонтальной прокрутки 320–2560 px; ноль наложений на всех размерах из §8; MINOTTI и BENTLEY влезают на 320 px.
9. Reduced motion: всё видно и неподвижно с первого кадра, переключение мгновенное.
10. Если фото не загрузилось — кадр показывает подложку `--bg-deep`, интерфейс продолжает работать.

### Запрещено
- Переводить или «улучшать» русский текст; придумывать цены, размеры и сроки — только из Приложения A.
- Подменять фотографии стоком, 3D-рендерами или сгенерированными картинками; ставить на фото текст, кроме боковых подписей
  на подложке `--glass`.
- Добавлять секции, подвал, прокручиваемый контент, карточки, спиннер, проценты загрузки, точки-пагинатор.
- Подключать библиотеки (Three.js, GSAP, Swiper и т. п.); делать тёмный фон, неоновые свечения, фиолетовые градиенты.
- Анимировать при загрузке шапку, боковые кнопки и кнопку «Смотреть комплект».
- Красить акцентом элементы по отдельности — только `--accent` / `--accent-soft` на `.hero`.
- Пересобирать DOM панели при переключении; использовать `100dvh`.

═══════════════════════════════════════════════════════════════════════════════
## 13 · РЕШЕНИЯ (отличия от исходной спецификации)
═══════════════════════════════════════════════════════════════════════════════

1. **Фотографии вместо 3D-планет.** Три.js, процедурные текстуры, звёзды и сэмплирование тона убраны: подписи соседей
   стоят на полупрозрачной подложке `--glass`, поэтому читаются на любом фото без анализа пикселей.
2. **Светлая штукатурка вместо почти чёрного космоса** — продолжение стиля сайта YESSET home («Штукатурка»).
3. **Пять коллекций вместо девяти планет**; смещения −2…2; стартовая — Bentley.
4. **Приборная панель переосмыслена под мебель:** состав, цена, отделка, обивка, главный предмет, срок.
5. **Один шрифт Jost** (кириллица, родство с логотипом) вместо трёх.
6. Встраивание в текущий проект Vite + React: тот же DOM в компоненте `CollectionsHero`, фото уже лежат в
   `public/images/collections/`, клик по кадру/кнопке открывает существующую боковую панель комплекта (`#set/<slug>`).

═══════════════════════════════════════════════════════════════════════════════
## ПРИЛОЖЕНИЕ A · ДАННЫЕ + ФОРМАТТЕРЫ
═══════════════════════════════════════════════════════════════════════════════

Всё, что помечено `ЗАГЛУШКА`, — заменить реальными данными шоурума перед публикацией. Состав взят с фотографий.

```js
const COLLECTIONS = [
  { name: 'Zara',    slug: 'zara',    accent: '#7E6418', room: 'Столовая', materials: 'орех и чёрный лак',
    cover: '/images/collections/zara/zara-1.jpg',       pos: '50% 60%' },
  { name: 'Lux',     slug: 'lux',     accent: '#7B4A2E', room: 'Гостиная', materials: 'орех и светлый велюр',
    cover: '/images/collections/lux1/lux1-1.jpg',       pos: '50% 62%' },
  { name: 'Lola',    slug: 'lola',    accent: '#7A5C2C', room: 'Гостиная', materials: 'орех, жаккард, золочение',
    cover: '/images/collections/lola/lola-1.jpg',       pos: '50% 58%' },
  { name: 'Bentley', slug: 'bentley', accent: '#8A4B1C', room: 'Гостиная', materials: 'корень ореха и эбен макассар',
    cover: '/images/collections/bentley/bentley-1.jpg', pos: '50% 62%' },
  { name: 'Minotti', slug: 'minotti', accent: '#4E5F61', room: 'Гостиная', materials: 'орех, мрамор, нубук',
    cover: '/images/collections/minotti/minotti-1.jpg', pos: '40% 55%' },
];
const NAMES = COLLECTIONS.map(c => c.name);

// groups: [мягкая мебель, столы, корпус] — штук в каждой группе (для сегментов «Состав»)
const DATA = [
  { items: 'Буфет, 2 витрины, стол, 6 стульев', groups: [6, 1, 3],          // ЗАГЛУШКА: проверить состав
    price: 7_400_000,                                                        // ЗАГЛУШКА
    wood: 'Орех', woodNote: 'Глянцевый лак, рифлёный чёрный, латунь', woodOptions: 2,
    fabric: 'Велюр', fabricNote: 'Обивка стульев на выбор', fabricOptions: 6, // ЗАГЛУШКА
    size: 200, sizeNote: 'Буфет',                                            // ЗАГЛУШКА, см
    lead: 0, leadNote: 'Стоит в шоуруме' },                                  // ЗАГЛУШКА, недель (0 = в наличии)
  { items: 'Диван, 2 кресла, журнальный стол', groups: [3, 1, 0],
    price: 4_800_000,                                                        // ЗАГЛУШКА
    wood: 'Орех', woodNote: 'Каркас под лаком, латунные ножки', woodOptions: 1,
    fabric: 'Велюр', fabricNote: 'Светло-серый', fabricOptions: 5,           // ЗАГЛУШКА
    size: 230, sizeNote: 'Диван трёхместный',                                // ЗАГЛУШКА
    lead: 6, leadNote: 'Под заказ в вашей обивке' },                         // ЗАГЛУШКА
  { items: 'Диван, журнальный и приставной столы', groups: [1, 2, 0],
    price: 5_600_000,                                                        // ЗАГЛУШКА
    wood: 'Орех', woodNote: 'Резьба и золочёный декор', woodOptions: 1,
    fabric: 'Жаккард', fabricNote: 'Цвет слоновой кости', fabricOptions: 3,  // ЗАГЛУШКА
    size: 240, sizeNote: 'Диван с резной спинкой',                           // ЗАГЛУШКА
    lead: 8, leadNote: 'Под заказ' },                                        // ЗАГЛУШКА
  { items: 'Диван, 2 кресла, 2 столика, пуф, 2 тумбы', groups: [4, 3, 1],
    price: 10_280_000,                                                       // ЗАГЛУШКА (из каталога сайта)
    wood: 'Орех', woodNote: 'Корень ореха и эбен макассар, лак', woodOptions: 2,
    fabric: 'Велюр', fabricNote: '4 цвета в шоуруме', fabricOptions: 4,     // ЗАГЛУШКА
    size: 280, sizeNote: 'Диван трёхместный',                                // ЗАГЛУШКА
    lead: 0, leadNote: 'Стоит в шоуруме' },                                  // ЗАГЛУШКА
  { items: 'Угловой диван, журнальный стол, стеллаж', groups: [1, 1, 1],
    price: 10_200_000,                                                       // ЗАГЛУШКА (из каталога сайта)
    wood: 'Орех', woodNote: 'Подиум с веерным шпоном, мрамор', woodOptions: 1,
    fabric: 'Нубук', fabricNote: 'Песочный', fabricOptions: 3,               // ЗАГЛУШКА
    size: 420, sizeNote: 'Угловой модульный диван',                          // ЗАГЛУШКА
    lead: 10, leadNote: 'Под заказ' },                                       // ЗАГЛУШКА
];

// ── Форматтеры ──────────────────────────────────────────────────────────────
const NB = ' ';
const fmt = n => String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g, NB);
const mln = n => (n / 1e6).toFixed(1).replace('.', ',');                    // 10 280 000 → "10,3"
const pct = v => `${Math.max(0, Math.min(100, v)).toFixed(2)}%`;
const pad = n => String(n).padStart(2, '0');
const plural = (n, f) => f[(n % 10 === 1 && n % 100 !== 11) ? 0 : (n % 10 >= 2 && n % 10 <= 4 && (n % 100 < 12 || n % 100 > 14)) ? 1 : 2];
const EASE = 'cubic-bezier(.16,1,.3,1)';
const SIZE_MAX = 450, SIZE_REF = 220, LEAD_MAX = 16, MAXD = 8;
const PMIN = Math.min(...DATA.map(d => d.price)), PMAX = Math.max(...DATA.map(d => d.price));
const REF = { size: pct((SIZE_REF / SIZE_MAX) * 100) };                     // отметка «обычный диван» 48.89%

function statVals(D) {
  const total = D.groups.reduce((a, b) => a + b, 0);
  return {
    set:    { big: String(total), unit: plural(total, ['предмет', 'предмета', 'предметов']), note: D.items,
              segs: [0, 1, 2].map(k => (D.groups[k] ? pct((D.groups[k] / total) * 100) : '0%')) },
    price:  { big: mln(D.price), unit: 'млн ₸', note: 'Предметы и по отдельности',
              left: pct(PMAX === PMIN ? 50 : ((D.price - PMIN) / (PMAX - PMIN)) * 100) },
    wood:   { big: D.wood, note: D.woodNote, filled: Math.min(D.woodOptions, 6) },
    fabric: { big: D.fabric, note: D.fabricNote, filled: Math.min(D.fabricOptions, MAXD),
              more: D.fabricOptions > MAXD ? `+${D.fabricOptions - MAXD}` : '' },
    size:   { big: fmt(D.size), unit: 'см', note: D.sizeNote, fill: pct((D.size / SIZE_MAX) * 100) },
    lead:   D.lead === 0
              ? { big: 'В наличии', unit: '', note: D.leadNote, fill: '0%' }
              : { big: `${D.lead}–${D.lead + 2}`, unit: 'недель', note: D.leadNote, fill: pct((D.lead / LEAD_MAX) * 100) },
  };
}
```
