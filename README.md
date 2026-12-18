# Ольга Вагнер — сайт-визитка

Персональный сайт-портфолио: модель, актриса, ведущая. Светлая «журнальная» вёрстка, типографика Cormorant Garamond + Manrope,
без неона и градиентного «ИИ-стиля».

**Стек:** Next.js 16 (App Router) · React 19 · TypeScript · Tailwind CSS 4 · next/font (Google Fonts, self-hosted при сборке).

---

## Быстрый старт

```bash
npm install
npm run dev        # http://localhost:3000
```

Production-сборка:

```bash
npm run build
npm start          # http://localhost:3000
npm run lint       # проверка типов: tsc --noEmit
```

Нужен Node.js 20+.

---

## Что на сайте

| Блок | Что внутри |
|------|------------|
| Шапка | фиксированная, прячется при скролле вниз, полоска прогресса чтения, полноэкранное меню на мобильных |
| Первый экран | имя, роли, параметры (30 лет, 176 см, 42–44/S, РФ), портрет с параллаксом, вращающийся бейдж «открыта к предложениям» |
| Бегущая строка | Модель · Актриса · Ведущая · Аниматор · Хостес · Учитель |
| 01 Обо мне | текст, 4 направления, «Model card» с параметрами и образованием |
| 02 Опыт | таймлайн: Китай 2019, школа, модельный контракт, реклама и клипы, проекты 2026 |
| 03 Видеовизитка | постер + кнопка воспроизведения; видео грузится только по клику |
| 04 Портфолио | галерея-«мозаика» с лайтбоксом: стрелки, клавиатура ← → Esc, свайп на телефоне |
| 05 Личные качества | 5 пунктов из анкеты |
| 06 Контакты | телефон, Telegram, почта, кнопки «Позвонить», «Визитка 2026 · PDF», копирование в буфер |
| Подвал | контакты, ссылка наверх |

---

## Как менять содержимое

Почти весь текст, контакты и ссылки — в одном файле **`src/content/site.ts`**:

- `CONTACTS` — телефон (`phoneDisplay`, `phoneHref`), почта, Telegram;
- `LINKS.visitka` — ссылка на визитку 2026 (Яндекс Диск);
- `LINKS.portfolio` — ссылка на полное портфолио (Яндекс Диск);
- `EXPERIENCE`, `QUALITIES`, `DIRECTIONS`, `MODEL_CARD`, `HERO_STATS` — блоки страницы;
- `GALLERY` — фото галереи (путь, размеры, alt, подпись, тег);
- `SITE.description`, `SITE.title`, `SITE.url` — SEO-тексты и адрес сайта.

> **Telegram.** Username не был указан, поэтому в `CONTACTS.telegramHref` стоит ссылка по номеру телефона:
> `https://t.me/+79833914877` (открывается в приложении Telegram, если номер привязан к аккаунту).
> Когда появится @username — замените ссылку на `https://t.me/username` и поправьте `telegramDisplay` / `telegramNote`.

### Медиа

```
public/images/portrait.webp        портрет для первого экрана (904×1280)
public/images/summer.webp          фото в голубом платье (650×778)
public/images/studio.webp          студийное фото на стуле (720×1280)
public/images/still-1..3.webp      кадры из видео для галереи (1100×619)
public/images/video-poster.webp    постер видеовизитки (1280×720)
public/video/vizitka.mp4           видеовизитка, 55 с, 1280×720, H.264 + AAC (~4,9 МБ)
public/og.jpg                      превью для соцсетей (1200×630)
```

Чтобы заменить фото — положите файл с тем же именем (или поменяйте путь в `GALLERY`) и укажите реальные `width`/`height`.

---

## SEO — что уже сделано

- `metadata` в `src/app/layout.tsx`: title, description, keywords, canonical, authors, Open Graph, Twitter Card, robots + `googleBot`
  (`max-image-preview: large`, `max-snippet: -1`, `max-video-preview: -1`);
- микроразметка **schema.org JSON-LD** (`Person`, `WebSite`, `ProfilePage`) в `src/components/JsonLd.tsx`: имя, должности, телефон,
  почта, фото, вуз, навыки;
- `src/app/sitemap.ts` → `/sitemap.xml`, `src/app/robots.ts` → `/robots.txt`, `src/app/manifest.ts` → `/manifest.webmanifest`;
- семантическая вёрстка: `header`, `nav`, `main`, `section`, `figure/figcaption`, `footer`, один `h1`, осмысленные `alt`;
- статическая генерация (SSG) — весь HTML есть сразу, без ожидания JS; `<noscript>`-стили открывают контент без JS;
- иконки: `src/app/icon.svg`, `src/app/apple-icon.png`;
- заголовки безопасности в `next.config.ts` (`X-Content-Type-Options`, `X-Frame-Options`, `Referrer-Policy`, `Permissions-Policy`).

### Перед публикацией

1. В `.env` (или в настройках хостинга) задайте свой домен:

   ```bash
   NEXT_PUBLIC_SITE_URL=https://ваш-домен.ru
   ```

   Без переменной используется `https://olga-wagner.ru` — он попадёт в canonical, sitemap, OG-ссылки и JSON-LD.

2. После деплоя добавьте сайт в **Яндекс.Вебмастер** и **Google Search Console**, укажите `sitemap.xml`.
3. Проверьте превью: `https://ваш-домен.ru/og.jpg`.
4. По желанию добавьте счётчик аналитики (Яндекс.Метрика) в `layout.tsx`.

---

## Деплой

**Vercel (проще всего):** импортировать репозиторий → Framework: Next.js → задать `NEXT_PUBLIC_SITE_URL` → Deploy.

**Свой сервер (Node 20+):**

```bash
npm ci
NEXT_PUBLIC_SITE_URL=https://ваш-домен.ru npm run build
npm start            # по умолчанию порт 3000
```

Далее Nginx: проксировать `/` на `127.0.0.1:3000`, отдать `/images`, `/video` напрямую (они с длинным кэшем).

**Статический экспорт** (если хостинг только со статикой): добавьте в `next.config.ts` `output: "export"`, соберите —
получится каталог `out/`. В этом режиме не работают `headers()` из `next.config.ts` и `next start`.

---

## Структура проекта

```
src/
  app/
    layout.tsx        шрифты, metadata, Open Graph, skip-link, зерно
    page.tsx          сборка секций
    globals.css       тема Tailwind v4, анимации, кнопки, reveal
    sitemap.ts  robots.ts  manifest.ts
    icon.svg  apple-icon.png
  components/
    Header.tsx        шапка + мобильное меню
    Hero.tsx          первый экран, параллакс, бейдж, бегущая строка
    Marquee.tsx  RotatingBadge.tsx  ScrollProgress.tsx
    About.tsx  Experience.tsx  VideoSection.tsx  VideoPlayer.tsx
    Portfolio.tsx     галерея + лайтбокс
    Qualities.tsx  Contact.tsx  ContactRow.tsx  CopyButton.tsx  Footer.tsx
    JsonLd.tsx  Reveal.tsx  SectionLabel.tsx  Monogram.tsx
  content/site.ts     ВЕСЬ контент и контакты
public/               изображения, видео, og.jpg
preview/              скриншоты страницы (desktop/mobile, первый экран и вся страница)
```

---

## Доступность и детали

- уважается `prefers-reduced-motion`: анимации отключаются;
- фокус видим (`:focus-visible`), есть ссылка «Перейти к содержимому»;
- лайтбокс: закрытие по Esc/клику по фону, стрелки ← →, свайп, возврат фокуса на фото;
- контраст мелких подписей проверен (≥ 4.5:1 на тёплом фоне);
- `lang="ru"`, мобильное меню блокирует прокрутку и закрывается по Escape.
