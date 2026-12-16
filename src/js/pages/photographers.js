import { ASSETS, photographers } from '../data.js'
import { photographerCard } from '../components.js'

export const photographersPage = () => `
  <section class="page-hero compact">
    <div class="section-kicker"><b>ТЕ, КТО ВИДЯТ БОЛЬШЕ</b> <span></span> <b>06 СПЕЦИАЛИСТОВ</b></div>
    <h1>За каждым кадром<br><em>есть человек</em></h1>
    <p>Познакомьтесь с фотографами студии. Выберите того, чей взгляд ближе вашей истории</p>
    <img src="${ASSETS}софтбокс .png" alt="" class="page-object softbox-object">
  </section>

  <section class="all-people section-pad">
    <div class="people-grid people-grid-full">${photographers.map(photographerCard).join('')}</div>
    <div class="people-cta">
      <span>НЕ УВЕРЕНЫ, КОГО ВЫБРАТЬ?</span>
      <p>Оставьте выбор открытым — можно забронировать только зал, а фотографа добавить позже</p>
      <a class="button" href="booking.html">Перейти к бронированию <span>↗</span></a>
    </div>
  </section>
`
