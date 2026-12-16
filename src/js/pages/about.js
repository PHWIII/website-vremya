import { ASSETS } from '../data.js'

export const aboutPage = () => `
  <section class="page-hero compact">
    <div class="section-kicker"><b>ФОТОСТУДИЯ «ВРЕМЯ»</b> <span></span> <b>С 2026</b></div>
    <h1>Пространство<br>для <em>настоящего</em></h1>
    <p>Мы создали место, в котором комфортно работать, творить и пробовать новое — от съёмки товара до личной фотосессии</p>
    <img src="${ASSETS}камера.png" alt="" class="page-object camera-object">
  </section>

  <section class="about-story section-pad">
    <div class="about-image">
      <img src="${ASSETS}зал 1.jpg" alt="Светлый зал фотостудии">
    </div>
    <div class="about-copy">
      <div class="section-kicker">01 <span></span> НАША ИДЕЯ</div>
      <h2>Больше времени<br><em>на творчество</em></h2>
      <p>Мы верим, что организация съёмки не должна отнимать силы у самой съёмки. Поэтому собрали в одном месте красивые залы, понятные условия, команду фотографов и простой календарь свободного времени.</p>
      <p>Вы сами выбираете пространство и удобный час — без звонков и ожидания ответа. А мы готовим всё, чтобы вы могли сосредоточиться на результате.</p>
    </div>
  </section>

  <section class="rules-section section-pad" id="rules">
    <div class="section-kicker">02 <span></span> ПЕРЕД СЪЁМКОЙ</div>
    <h2>Просто и <em>прозрачно</em></h2>
    <div class="rules-grid">
      <article>
        <b>01</b>
        <h3>Бронирование</h3>
        <p>Выберите зал, дату и свободное время в календаре. Бронь появится в системе после подтверждения формы.</p>
      </article>
      <article>
        <b>02</b>
        <h3>Оплата</h3>
        <p>Стоимость указана за один час аренды. Итоговая сумма рассчитывается автоматически до отправки заявки.</p>
      </article>
      <article>
        <b>03</b>
        <h3>Подготовка</h3>
        <p>Пожалуйста, приходите за несколько минут до начала. Время аренды включает подготовку и сбор оборудования.</p>
      </article>
      <article>
        <b>04</b>
        <h3>Перенос и отмена</h3>
        <p>Если планы изменились, свяжитесь с нами заранее по телефону. Мы поможем подобрать другое время.</p>
      </article>
    </div>
  </section>

  <section class="contact-section section-pad">
    <div>
      <div class="section-kicker">03 <span></span> МЫ НА СВЯЗИ</div>
      <h2>До встречи<br><em>в студии</em></h2>
      <p>Чита, ул. Бабушкина, 125, 2 этаж</p>
      <a href="tel:+79245205813" class="contact-phone">+7 (924) 520-58-13</a>
      <a href="mailto:hello@vremya.studio" class="text-link">hello@vremya.studio <span>↗</span></a>
    </div>
    <div class="map-card">
      <div class="map-lines"></div>
      <div class="map-pin">V</div>
      <span>ФОТОСТУДИЯ «ВРЕМЯ»</span>
      <small>ЧИТА · БАБУШКИНА, 125</small>
    </div>
  </section>
`
