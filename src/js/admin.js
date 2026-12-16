import { STATUS_LABEL } from './data.js'
import {
  money, getBookings, saveBookings, getViews, fmtDate, escapeHTML, toast
} from './utils.js'

const $ = selector => document.querySelector(selector)

const VIEW_PAGES = [
  ['Главная', 'home'],
  ['Залы', 'halls'],
  ['Бронирование', 'booking'],
  ['Фотографы', 'photographers'],
  ['О студии', 'about']
]

export function initAdmin() {
  const listNode = $('#admin-bookings')
  const filter = $('#booking-filter')
  const dialog = $('#edit-dialog')
  const editForm = $('#edit-form')

  const dateText = new Date().toLocaleDateString('ru-RU', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric'
  })
  // «понедельник, 14 декабря 2026 г.» → с заглавной буквы только первое слово
  $('#admin-date').textContent = dateText.charAt(0).toUpperCase() + dateText.slice(1)

  function renderRow(b) {
    return `
      <tr>
        <td>
          <b>${escapeHTML(b.name)}</b>
          <small>${escapeHTML(b.phone)}</small>
          <small>${escapeHTML(b.email || '')}</small>
        </td>
        <td>
          <b>${escapeHTML(b.hallName)}</b>
          <small>${fmtDate(b.date)}</small>
        </td>
        <td>${b.time}</td>
        <td>${money(b.price)}</td>
        <td><span class="status status-${b.status}">${STATUS_LABEL[b.status]}</span></td>
        <td>
          <div class="table-actions">
            <button data-edit="${b.id}" title="Редактировать">Изменить</button>
            <button data-delete="${b.id}" title="Удалить">Удалить</button>
          </div>
        </td>
      </tr>
    `
  }

  function renderAdmin() {
    const list = getBookings()
    const views = getViews()

    $('#stat-total').textContent = list.length
    $('#stat-pending').textContent = list.filter(b => b.status === 'pending').length
    $('#stat-confirmed').textContent = list.filter(b => b.status === 'confirmed').length
    $('#stat-views').textContent = Object.values(views).reduce((a, b) => a + b, 0)

    const filtered = list
      .filter(b => filter.value === 'all' || b.status === filter.value)
      .sort((a, b) => (a.date + a.time).localeCompare(b.date + b.time))

    listNode.innerHTML = filtered.length
      ? filtered.map(renderRow).join('')
      : '<tr><td colspan="6" class="table-empty">Бронирований пока нет</td></tr>'

    const maxViews = Math.max(1, ...Object.values(views))
    $('#views-breakdown').innerHTML = VIEW_PAGES.map(([label, key]) => `
      <div class="view-row">
        <span>${label}</span>
        <div><i style="width:${Math.min(100, (views[key] || 0) / maxViews * 100)}%"></i></div>
        <b>${views[key] || 0}</b>
      </div>
    `).join('')

    listNode.querySelectorAll('[data-delete]').forEach(btn => {
      btn.addEventListener('click', () => {
        if (!confirm('Удалить бронирование без возможности восстановления?')) return
        saveBookings(getBookings().filter(b => b.id !== btn.dataset.delete))
        renderAdmin()
      })
    })

    listNode.querySelectorAll('[data-edit]').forEach(btn => {
      btn.addEventListener('click', () => openEdit(btn.dataset.edit))
    })
  }

  function openEdit(id) {
    const booking = getBookings().find(x => x.id === id)
    if (!booking) return

    const { name, phone, date, time, status } = booking
    Object.entries({ id, name, phone, date, time, status }).forEach(([key, value]) => {
      editForm.elements[key].value = value
    })
    dialog.showModal()
  }

  editForm.addEventListener('submit', e => {
    e.preventDefault()
    const data = Object.fromEntries(new FormData(editForm))
    saveBookings(getBookings().map(b => (b.id === data.id ? { ...b, ...data } : b)))
    dialog.close()
    renderAdmin()
    toast('Изменения сохранены')
  })

  $('.dialog-close').addEventListener('click', () => dialog.close())

  filter.addEventListener('change', renderAdmin)

  $('#export-bookings').addEventListener('click', () => {
    const header = ['Имя', 'Телефон', 'Email', 'Зал', 'Дата', 'Время', 'Фотограф', 'Стоимость', 'Статус']
    const rows = getBookings().map(b => [
      b.name, b.phone, b.email, b.hallName, b.date, b.time,
      b.photographer, b.price, STATUS_LABEL[b.status]
    ])
    const csv = '\ufeff' + [header, ...rows]
      .map(r => r.map(x => '"' + String(x ?? '').replaceAll('"', '""') + '"').join(';'))
      .join('\n')

    const a = document.createElement('a')
    a.href = URL.createObjectURL(new Blob([csv], { type: 'text/csv;charset=utf-8' }))
    a.download = 'vremya-bookings.csv'
    a.click()
    URL.revokeObjectURL(a.href)
  })

  renderAdmin()
}
