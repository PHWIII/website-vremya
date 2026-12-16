import { ASSETS, halls, photographers } from '../data.js'
import { hallCard, peopleSlider } from '../components.js'

export const homePage = () => `
  <section class="hero">
    <div class="hero-copy">
      <span class="eyebrow gold-line">ФОТОСТУДИЯ · ЧИТА</span>
      <h1>У каждого<br>момента есть<br><em>своё время</em></h1>
      <p>Пространство для ваших идей, смелых кадров и историй, которые хочется сохранить</p>
      <div class="hero-actions">
        <a class="button" href="booking.html">Забронировать зал <span>↗</span></a>
        <a class="under-link" href="halls.html">Исследовать залы <span>↓</span></a>
      </div>
      <div class="hero-note"><span class="note-dot"></span> Онлайн-бронирование · 24/7</div>
    </div>
    <div class="hero-visual">
      <div class="hero-image">
        <img src="${ASSETS}зал 2.jpg" alt="Интерьер фотостудии Время">
      </div>
      <div class="hero-stamp"><small>МЕСТО<br>ДЛЯ ВАШЕЙ<br>ИСТОРИИ</small></div>
      <img class="decor decor-camera" src="${ASSETS}камера.png" alt="">
      <img class="decor decor-clock" src="${ASSETS}часы.png" alt="">
      <div class="hero-caption">01 — 04 <i></i> пространства для идей</div>
    </div>
    <div class="hero-bottom">
      <span>01 / 04</span>
      <span>СОЗДАВАЙТЕ СВОЁ</span>
      <span>SCROLL TO EXPLORE ↓</span>
    </div>
  </section>

  <section class="intro section-pad">
    <div class="section-kicker">01 <span></span> О ПРОСТРАНСТВЕ</div>
    <div class="intro-grid">
      <h2>Не просто зал.<br><em>Ваше настроение.</em></h2>
      <div>
        <p class="lead">«Время» — фотостудия, где всё готово к съёмке: продуманные интерьеры, профессиональное оборудование и возможность забронировать удобный час самостоятельно.</p>
        <a class="text-link" href="about.html">Познакомиться со студией <span>↗</span></a>
      </div>
    </div>
    <div class="intro-details">
      <div><b>04</b><span>уникальных зала</span></div>
      <div><b>06</b><span>профессиональных фотографов</span></div>
      <div><b>24/7</b><span>онлайн-бронирование</span></div>
      <div class="intro-object">
        <img src="${ASSETS}люстра.png" alt="Декоративная люстра">
      </div>
    </div>
  </section>

  <section class="halls-section section-pad">
    <div class="section-heading">
      <div>
        <div class="section-kicker">02 <span></span> ПРОСТРАНСТВА</div>
        <h2>Выберите свою<br><em>сцену</em></h2>
      </div>
      <a class="text-link" href="halls.html">Все залы <span>↗</span></a>
    </div>
    <div class="hall-grid">${halls.slice(0, 3).map(hallCard).join('')}</div>
  </section>

  <section class="booking-band">
    <div class="band-copy">
      <span class="eyebrow">ВАШ СЛЕДУЮЩИЙ КАДР НАЧИНАЕТСЯ ЗДЕСЬ</span>
      <h2>Время<br><em>забронировать</em></h2>
      <p>Выберите зал, дату и свободный час — всё остальное мы уже подготовили</p>
      <a class="button button-light" href="booking.html">Открыть календарь <span>↗</span></a>
    </div>
    <img src="${ASSETS}штатив.png" alt="" class="band-object">
  </section>

  <section class="people-section section-pad">
    <div class="section-heading">
      <div>
        <div class="section-kicker">03 <span></span> КОМАНДА</div>
        <h2>Люди за<br><em>кадром</em></h2>
      </div>
      <a class="text-link" href="photographers.html">Все фотографы <span>↗</span></a>
    </div>
    ${peopleSlider(photographers.slice(0, 3))}
  </section>

  <section class="quote-section">
    <p>«Хороший кадр — это не только свет.<br>Это <em>момент, который вы почувствовали</em>»</p>
    <span>ФИЛОСОФИЯ «ВРЕМЕНИ»</span>
  </section>
`
