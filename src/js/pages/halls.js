import { ASSETS, halls } from '../data.js'
import { hallCard } from '../components.js'

export const hallsPage = () => `
  <section class="page-hero compact">
    <div class="section-kicker"><b>КОЛЛЕКЦИЯ ПРОСТРАНСТВ</b> <span></span> <b>01—04</b></div>
    <div class="hero-title">
      <h1>Залы для<br><em>ваших историй</em></h1>
      <img src="${ASSETS}штора.png" alt="" class="page-object curtain-object">
    </div>
    <p>Четыре характера, четыре настроения — выберите пространство, которое подходит именно вашей задумке</p>
  </section>

  <section class="all-halls section-pad">
    <div class="hall-list">${halls.map(hallCard).join('')}</div>
    <div class="equipment-note">
      <div class="equipment-symbol">✳</div>
      <div>
        <h3>Всё необходимое уже здесь</h3>
        <p>В каждом зале есть базовое оборудование. Дополнительный свет и реквизит можно уточнить при бронировании.</p>
      </div>
      <a class="text-link" href="about.html#rules">Условия аренды <span>↗</span></a>
    </div>
  </section>
`
