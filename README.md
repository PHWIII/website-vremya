# Время — сайт фотостудии

Vite + vanilla JS + SCSS. Многостраничный сайт с онлайн-бронированием.

## Запуск

```bash
npm install
npm run dev      # разработка
npm run build    # сборка в /dist
```

## Структура

```
index.html, halls.html, booking.html,
photographers.html, about.html, admin.html   — точки входа страниц
public/assets/                               — изображения, логотипы
src/main.js                                  — запуск, меню, анимации
src/js/
  data.js          — залы, фотографы, слоты времени
  utils.js         — форматирование, localStorage, уведомления
  components.js    — шапка, подвал, карточки залов и фотографов, слайдер
  slider.js        — слайдер фотографов на главной (мобильная версия)
  booking.js       — календарь, слоты, форма бронирования
  admin.js         — панель администратора
  pages/           — шаблоны страниц (по файлу на страницу)
src/styles/
  main.scss        — только подключает остальные файлы
  _variables.scss, _mixins.scss, _base.scss
  _buttons.scss, _header.scss, _footer.scss
  _hero.scss, _intro.scss, _card.scss, _halls.scss
  _band.scss, _people.scss, _quote.scss
  _page-hero.scss, _about.scss, _booking.scss, _admin.scss
```

Каждый блок сайта правится в своём SCSS-файле; адаптив (планшет/мобильная версия)
лежит внутри того же файла через миксины `tablet` и `mobile`.

Данные бронирований хранятся в localStorage браузера (демо-режим).

## Шрифты

Подключены как файлы проекта (`src/styles/fonts/`), без внешних сервисов:

- **Gatchina** (заголовки, цитаты, цифры) — Regular, Italic, Bold, Bold Italic.
  Автор: Dmitri Antonov / Blue Curve Designstudio, лицензия CC BY 4.0 — при использовании нужно
  указать автора. Тексты лицензий лежат в `public/fonts-licenses/`.
- **Manrope** (основной текст) — вариативный шрифт, жирность от 200 до 800. Лицензия SIL OFL 1.1.

## Иконки

Символы ↗ ↓ ✳ в тексте автоматически заменяются на SVG (`src/js/icons.js`), потому что на iPhone
эти символы превращаются в цветные эмодзи.
