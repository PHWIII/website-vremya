import 'normalize.css/normalize.css'
import './styles/main.scss'

import { page, getViews, saveViews } from './js/utils.js'
import { shell } from './js/components.js'
import { initSlider } from './js/slider.js'
import { initBooking } from './js/booking.js'
import { initAdmin } from './js/admin.js'
import { replaceGlyphs } from './js/icons.js'

import { homePage } from './js/pages/home.js'
import { hallsPage } from './js/pages/halls.js'
import { bookingPage } from './js/pages/booking.js'
import { photographersPage } from './js/pages/photographers.js'
import { aboutPage } from './js/pages/about.js'
import { adminPage } from './js/pages/admin.js'

const templates = {
  home: homePage,
  halls: hallsPage,
  booking: bookingPage,
  photographers: photographersPage,
  about: aboutPage,
  admin: adminPage
}

// Рисуем страницу
document.querySelector('#app').innerHTML = shell((templates[page] || homePage)())

// Стрелки и звёздочка — SVG вместо символов (на iPhone символы становятся эмодзи)
replaceGlyphs(document.querySelector('#app'))

// Считаем просмотры страниц локально (для демо-админки)
const views = getViews()
views[page] = (views[page] || 0) + 1
saveViews(views)

// Мобильное меню
const menuButton = document.querySelector('.menu-toggle')
menuButton?.addEventListener('click', () => {
  document.body.classList.toggle('menu-open')
  menuButton.setAttribute('aria-expanded', String(document.body.classList.contains('menu-open')))
})
document.querySelectorAll('.nav a').forEach(link => {
  link.addEventListener('click', () => document.body.classList.remove('menu-open'))
})

// Плавное появление блоков
const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible')
      observer.unobserve(entry.target)
    }
  })
}, { threshold: 0.12 })
document.querySelectorAll('.reveal').forEach(el => observer.observe(el))

// Страницы с логикой
initSlider(document.querySelector('[data-slider]'))
if (page === 'booking') initBooking()
if (page === 'admin') initAdmin()
