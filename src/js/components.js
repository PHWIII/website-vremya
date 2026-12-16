import { ASSETS, halls } from './data.js'
import { money, page } from './utils.js'

// Страницы, на которых в подвале показана кнопка «Выбрать время»
const FOOTER_CTA_PAGES = ['home', 'halls', 'booking']

const navItems = [
  { key: 'home', href: 'index.html', label: 'Главная' },
  { key: 'halls', href: 'halls.html', label: 'Залы' },
  { key: 'booking', href: 'booking.html', label: 'Бронирование' },
  { key: 'photographers', href: 'photographers.html', label: 'Фотографы' },
  { key: 'about', href: 'about.html', label: 'О студии' }
]

export const header = () => `
  <header class="header">
    <a class="brand" href="index.html" aria-label="Время — главная">
      <img src="${ASSETS}логотип мини.svg" alt="Фотостудия Время">
    </a>
    <button class="menu-toggle" aria-label="Открыть меню" aria-expanded="false">
      <span></span>
      <span></span>
    </button>
    <nav class="nav">
      ${navItems.map(item => `
        <a href="${item.href}" class="${page === item.key ? 'active' : ''}">${item.label}</a>
      `).join('')}
    </nav>
    <a class="header-cta" href="booking.html">Забронировать <span>↗</span></a>
  </header>
`

export const footer = () => `
  <footer class="footer">
    <div class="footer-top">
      <a href="index.html">
        <img src="${ASSETS}логотип.svg" alt="Фотостудия Время" class="footer-logo">
      </a>
      <p>Пространство, в котором<br>рождаются истории</p>
      ${FOOTER_CTA_PAGES.includes(page) ? `
        <a class="button button-light" href="booking.html">Выбрать время <span>↗</span></a>
      ` : ''}
    </div>
    <div class="footer-bottom">
      <span>© 2026 Фотостудия «Время»</span>
      <span>Чита · ул. Бабушкина, 125, 2 этаж</span>
      <a href="tel:+79245205813">+7 (924) 520-58-13</a>
    </div>
  </footer>
`

export const shell = content => `
  ${header()}
  <main>${content}</main>
  ${footer()}
  <div class="toast" role="status" aria-live="polite"></div>
`

export const hallCard = h => `
  <article class="hall-card reveal">
    <a href="booking.html?hall=${h.id}" class="hall-photo">
      <img src="${ASSETS}${h.image}" alt="Интерьер зала ${h.name}">
      <span class="photo-index">0${halls.indexOf(h) + 1} / 04</span>
      <span class="round-arrow">↗</span>
    </a>
    <div class="hall-info">
      <div>
        <span class="eyebrow">${h.tag}</span>
        <h3>${h.name}</h3>
      </div>
      <p>${h.desc}</p>
      <div class="hall-meta">
        <span>${h.area}</span>
        <span>${h.capacity}</span>
        <strong>от ${money(h.price)} <small>/ час</small></strong>
      </div>
      <a class="text-link" href="booking.html?hall=${h.id}">Выбрать зал <span>↗</span></a>
    </div>
  </article>
`

export const photographerCard = (p, { reveal = true } = {}) => `
  <article class="person-card${reveal ? ' reveal' : ''}">
    <div class="person-photo">
      <img src="${ASSETS}${p.image}" alt="${p.name}">
    </div>
    <div class="person-copy">
      <span class="eyebrow">${p.role}</span>
      <h3>${p.name}</h3>
      <p>${p.about}</p>
      <a class="text-link" href="booking.html?photographer=${encodeURIComponent(p.name)}">Выбрать фотографа <span>↗</span></a>
    </div>
  </article>
`

// На десктопе — обычная сетка, на мобильном — слайдер со стрелками и точками
export const peopleSlider = list => `
  <div class="people-slider" data-slider>
    <button type="button" class="slider-arrow slider-prev" aria-label="Предыдущий фотограф"></button>
    <div class="slider-viewport">
      <div class="slider-track people-grid">
        ${list.map(p => photographerCard(p, { reveal: false })).join('')}
      </div>
    </div>
    <button type="button" class="slider-arrow slider-next" aria-label="Следующий фотограф"></button>
    <div class="slider-dots" role="tablist">
      ${list.map((p, i) => `
        <button type="button" class="slider-dot${i === 0 ? ' is-active' : ''}" aria-label="Фотограф ${i + 1}"></button>
      `).join('')}
    </div>
  </div>
`
