import { ASSETS, halls, photographers } from '../data.js'
import { money } from '../utils.js'

const hallChoice = h => `
  <label class="hall-choice">
    <input type="radio" name="hall" value="${h.id}">
    <span class="choice-image"><img src="${ASSETS}${h.image}" alt=""></span>
    <span class="choice-copy">
      <b>${h.name}</b>
      <small>${h.area} · ${h.tag}</small>
    </span>
    <strong>${money(h.price)}<small> / час</small></strong>
    <i></i>
  </label>
`

const photographerChoice = p => `
  <label>
    <input type="radio" name="photographer" value="${p.name}">
    <span>${p.name}</span>
  </label>
`

export const bookingPage = () => `
  <section class="page-hero booking-hero">
    <div class="section-kicker"><b>ОНЛАЙН-БРОНИРОВАНИЕ</b> <span></span> <b>24/7</b></div>
    <h1>Ваше время.<br><em>Ваш кадр.</em></h1>
    <p>Выберите пространство и свободный час. Остальное займёт всего пару минут</p>
    <img src="${ASSETS}часы.png" alt="" class="page-object clock-object">
  </section>

  <section class="booking-layout section-pad">
    <div class="booking-main">
      <div class="booking-step">
        <span>01</span>
        <div>
          <h2>Выберите зал</h2>
          <p>Стоимость аренды за 1 час</p>
        </div>
      </div>
      <div class="hall-choices">${halls.map(hallChoice).join('')}</div>

      <div class="booking-step">
        <span>02</span>
        <div>
          <h2>Дата и время</h2>
          <p>Зелёные отметки — есть свободные часы</p>
        </div>
      </div>
      <div class="calendar-wrap">
        <div class="calendar-head">
          <button type="button" class="month-prev" aria-label="Предыдущий месяц">←</button>
          <h3 class="calendar-title"></h3>
          <button type="button" class="month-next" aria-label="Следующий месяц">→</button>
        </div>
        <div class="calendar-grid" id="calendar"></div>
        <div class="calendar-legend">
          <span><i class="legend-free"></i> Есть места</span>
          <span><i class="legend-full"></i> Нет мест</span>
          <span><i class="legend-selected"></i> Выбрано</span>
        </div>
      </div>
      <div class="time-panel">
        <div class="time-panel-head">
          <h3>Свободное время</h3>
          <span class="selected-date-label">Выберите дату в календаре</span>
        </div>
        <div class="time-slots" id="time-slots">
          <p class="empty-hint">Сначала выберите дату</p>
        </div>
      </div>

      <div class="booking-step">
        <span>03</span>
        <div>
          <h2>Добавить фотографа</h2>
          <p>Необязательно — можно забронировать только зал</p>
        </div>
      </div>
      <div class="photographer-select">
        <label>
          <input type="radio" name="photographer" value="" checked>
          <span>Без фотографа</span>
        </label>
        ${photographers.map(photographerChoice).join('')}
      </div>

      <div class="booking-step">
        <span>04</span>
        <div>
          <h2>Контактные данные</h2>
          <p>Чтобы мы могли подтвердить вашу бронь</p>
        </div>
      </div>
      <form class="booking-form" id="booking-form">
        <div class="form-row">
          <label>Ваше имя
            <input name="name" placeholder="Как к вам обращаться" required minlength="2">
          </label>
          <label>Телефон
            <input name="phone" type="tel" placeholder="+7 (___) ___-__-__" required>
          </label>
        </div>
        <label>E-mail
          <input name="email" type="email" placeholder="name@example.com" required>
        </label>
        <label>Комментарий <span class="optional">необязательно</span>
          <textarea name="comment" rows="3" placeholder="Расскажите о вашей задумке или пожеланиях"></textarea>
        </label>
        <label class="check-label">
          <input type="checkbox" required>
          <span>Согласен(на) с условиями бронирования и обработкой персональных данных</span>
        </label>
        <button class="button submit-booking" type="submit">Подтвердить бронирование <span>↗</span></button>
        <p class="form-note">Нажимая кнопку, вы отправляете заявку на бронирование. Администратор свяжется с вами для подтверждения.</p>
      </form>
    </div>

    <aside class="booking-summary">
      <div class="summary-top">
        <span class="eyebrow">ВАША БРОНЬ</span>
        <div class="summary-clock" aria-hidden="true">
          <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round">
            <path d="M12 12V5.5"></path>
            <path d="M12 12l4.6 2.7"></path>
            <circle cx="12" cy="12" r="1" fill="currentColor" stroke="none"></circle>
          </svg>
        </div>
        <h3>План съёмки</h3>
        <p>Здесь появятся детали выбранного времени</p>
      </div>
      <div class="summary-details">
        <div><span>Зал</span><b id="sum-hall">Не выбран</b></div>
        <div><span>Дата</span><b id="sum-date">Не выбрана</b></div>
        <div><span>Время</span><b id="sum-time">Не выбрано</b></div>
        <div><span>Фотограф</span><b id="sum-photo">Не выбран</b></div>
      </div>
      <div class="summary-total">
        <span>Итого</span>
        <strong id="sum-total">— ₽</strong>
      </div>
      <div class="summary-foot">Минимальное время аренды — 1 час. Стоимость фотографа уточняется отдельно.</div>
    </aside>
  </section>

  <section class="my-bookings section-pad">
    <div class="section-heading">
      <div>
        <div class="section-kicker">ВАШИ ЗАПИСИ</div>
        <h2>Мои <em>брони</em></h2>
      </div>
      <span class="my-bookings-caption">Бронирования сохраняются на этом устройстве</span>
    </div>
    <div id="my-bookings-list" class="my-bookings-list"></div>
  </section>
`
