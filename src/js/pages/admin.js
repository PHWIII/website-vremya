import { TIME_SLOTS } from '../data.js'

export const adminPage = () => `
  <section class="admin-page section-pad">
    <div class="admin-heading">
      <div>
        <div class="section-kicker">УПРАВЛЕНИЕ СТУДИЕЙ <span></span> PRIVATE</div>
        <h1>Панель<br><em>администратора</em></h1>
      </div>
      <div class="admin-date" id="admin-date"></div>
    </div>

    <div class="admin-stats">
      <article><span>Всего бронирований</span><b id="stat-total">0</b><small>За всё время</small></article>
      <article><span>Ожидают подтверждения</span><b id="stat-pending">0</b><small>Требуют внимания</small></article>
      <article><span>Подтверждено</span><b id="stat-confirmed">0</b><small>Активные записи</small></article>
      <article><span>Просмотры страниц</span><b id="stat-views">0</b><small>На этом устройстве</small></article>
    </div>

    <div class="admin-toolbar">
      <div>
        <h2>Бронирования</h2>
        <p>Просмотр, изменение статуса и редактирование записей</p>
      </div>
      <div class="admin-filters">
        <select id="booking-filter">
          <option value="all">Все записи</option>
          <option value="pending">Ожидают</option>
          <option value="confirmed">Подтверждены</option>
          <option value="cancelled">Отменены</option>
        </select>
        <button class="button button-small" id="export-bookings">Экспорт CSV ↗</button>
      </div>
    </div>

    <div class="admin-table-wrap">
      <table class="admin-table">
        <thead>
          <tr>
            <th>Клиент</th>
            <th>Зал / дата</th>
            <th>Время</th>
            <th>Сумма</th>
            <th>Статус</th>
            <th>Действия</th>
          </tr>
        </thead>
        <tbody id="admin-bookings"></tbody>
      </table>
    </div>

    <div class="admin-views">
      <div>
        <div class="section-kicker">АНАЛИТИКА</div>
        <h2>Просмотры <em>страниц</em></h2>
      </div>
      <div id="views-breakdown" class="views-breakdown"></div>
    </div>

    <div class="admin-note">Демонстрационная панель: данные хранятся в localStorage браузера. Для реального запуска с несколькими пользователями понадобится серверная база данных и авторизация администратора.</div>
  </section>

  <dialog class="edit-dialog" id="edit-dialog">
    <form method="dialog" id="edit-form">
      <div class="dialog-head">
        <h3>Редактирование брони</h3>
        <button type="button" class="dialog-close" aria-label="Закрыть">×</button>
      </div>
      <input type="hidden" name="id">
      <label>Имя клиента<input name="name" required></label>
      <label>Телефон<input name="phone" required></label>
      <label>Дата<input name="date" type="date" required></label>
      <label>Время
        <select name="time">${TIME_SLOTS.map(t => `<option>${t}</option>`).join('')}</select>
      </label>
      <label>Статус
        <select name="status">
          <option value="pending">Ожидает</option>
          <option value="confirmed">Подтверждена</option>
          <option value="cancelled">Отменена</option>
        </select>
      </label>
      <button class="button" type="submit">Сохранить изменения</button>
    </form>
  </dialog>
`
