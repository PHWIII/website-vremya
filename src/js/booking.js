import { halls, TIME_SLOTS, STATUS_LABEL } from './data.js'
import {
  money, getBookings, saveBookings, today, dateISO, fmtDate, toast
} from './utils.js'

const $ = selector => document.querySelector(selector)

export function initBooking() {
  const params = new URLSearchParams(location.search)
  let selectedHall = params.get('hall') || ''
  let selectedDate = ''
  let selectedTime = ''
  let month = new Date(today.getFullYear(), today.getMonth(), 1)

  const hallInputs = [...document.querySelectorAll('input[name="hall"]')]
  const photographerInputs = [...document.querySelectorAll('input[name="photographer"]')]
  const hallById = id => halls.find(h => h.id === id)
  const checkedPhotographer = () => $('input[name="photographer"]:checked')?.value || ''

  if (!hallInputs.some(i => i.value === selectedHall)) selectedHall = ''

  const isBusy = (hall, date, time) =>
    getBookings().some(b =>
      b.hall === hall && b.date === date && b.time === time && b.status !== 'cancelled'
    )

  function updateSummary() {
    const hall = hallById(selectedHall)
    $('#sum-hall').textContent = hall ? hall.name : 'Не выбран'
    $('#sum-date').textContent = selectedDate ? fmtDate(selectedDate) : 'Не выбрана'
    $('#sum-time').textContent = selectedTime || 'Не выбрано'
    $('#sum-photo').textContent = checkedPhotographer() || 'Не выбран'
    $('#sum-total').textContent = hall && selectedTime ? money(hall.price) : '— ₽'
  }

  function renderCalendar() {
    $('.calendar-title').textContent = month.toLocaleDateString('ru-RU', {
      month: 'long',
      year: 'numeric'
    })

    const grid = $('#calendar')
    const first = new Date(month.getFullYear(), month.getMonth(), 1)
    const offset = (first.getDay() + 6) % 7
    const daysInMonth = new Date(month.getFullYear(), month.getMonth() + 1, 0).getDate()

    grid.innerHTML = ['ПН', 'ВТ', 'СР', 'ЧТ', 'ПТ', 'СБ', 'ВС']
      .map(d => `<span class="weekday">${d}</span>`)
      .join('')

    for (let i = 0; i < offset; i++) {
      grid.insertAdjacentHTML('beforeend', '<span class="day-empty"></span>')
    }

    for (let d = 1; d <= daysInMonth; d++) {
      const date = new Date(month.getFullYear(), month.getMonth(), d)
      const iso = dateISO(date)
      const old = date < today
      const busy = selectedHall && TIME_SLOTS.every(t => isBusy(selectedHall, iso, t))

      grid.insertAdjacentHTML('beforeend', `
        <button type="button"
          class="calendar-day ${old ? 'is-old' : ''} ${busy ? 'is-full' : ''} ${selectedDate === iso ? 'is-selected' : ''}"
          data-date="${iso}" ${old || busy ? 'disabled' : ''}>
          ${d}${!old && !busy ? '<i></i>' : ''}
        </button>
      `)
    }

    grid.querySelectorAll('[data-date]').forEach(btn => {
      btn.addEventListener('click', () => {
        selectedDate = btn.dataset.date
        selectedTime = ''
        renderCalendar()
        renderSlots()
        updateSummary()
      })
    })
  }

  function renderSlots() {
    const box = $('#time-slots')
    $('.selected-date-label').textContent = selectedDate
      ? fmtDate(selectedDate)
      : 'Выберите дату в календаре'

    if (!selectedHall || !selectedDate) {
      box.innerHTML = '<p class="empty-hint">Сначала выберите зал и дату</p>'
      return
    }

    box.innerHTML = TIME_SLOTS.map(t => {
      const occupied = isBusy(selectedHall, selectedDate, t)
      return `
        <button type="button"
          class="time-slot ${occupied ? 'is-taken' : ''} ${selectedTime === t ? 'is-selected' : ''}"
          data-time="${t}" ${occupied ? 'disabled' : ''}>
          ${t}${occupied ? '<small>занято</small>' : ''}
        </button>
      `
    }).join('')

    box.querySelectorAll('[data-time]').forEach(btn => {
      btn.addEventListener('click', () => {
        selectedTime = btn.dataset.time
        renderSlots()
        updateSummary()
      })
    })
  }

  function renderMyBookings() {
    const box = $('#my-bookings-list')
    const list = getBookings()
      .filter(b => b.name || b.phone)
      .sort((a, b) => b.createdAt.localeCompare(a.createdAt))

    if (!list.length) {
      box.innerHTML = '<p class="empty-hint">Пока нет бронирований. Выберите зал и удобное время выше.</p>'
      return
    }

    box.innerHTML = list.map(b => `
      <article class="my-booking">
        <div>
          <b>${b.hallName}</b>
          <span>${fmtDate(b.date)} · ${b.time}</span>
          <small>${b.name} · ${b.phone}</small>
        </div>
        <strong>${money(b.price)}</strong>
        <span class="status status-${b.status}">${STATUS_LABEL[b.status]}</span>
        <button type="button" data-cancel="${b.id}" aria-label="Удалить бронь">×</button>
      </article>
    `).join('')

    box.querySelectorAll('[data-cancel]').forEach(btn => {
      btn.addEventListener('click', () => {
        if (!confirm('Удалить это бронирование?')) return
        saveBookings(getBookings().filter(b => b.id !== btn.dataset.cancel))
        renderMyBookings()
        renderCalendar()
        renderSlots()
        toast('Бронирование удалено')
      })
    })
  }

  // выбор зала
  hallInputs.forEach(input => {
    input.checked = input.value === selectedHall
    input.addEventListener('change', () => {
      selectedHall = input.value
      selectedDate = ''
      selectedTime = ''
      renderCalendar()
      renderSlots()
      updateSummary()
    })
  })

  // выбор фотографа
  photographerInputs.forEach(input => input.addEventListener('change', updateSummary))

  // переключение месяцев
  $('.month-prev').addEventListener('click', () => {
    month = new Date(month.getFullYear(), month.getMonth() - 1, 1)
    renderCalendar()
  })
  $('.month-next').addEventListener('click', () => {
    month = new Date(month.getFullYear(), month.getMonth() + 1, 1)
    renderCalendar()
  })

  // отправка формы
  const form = $('#booking-form')
  form.addEventListener('submit', e => {
    e.preventDefault()

    if (!selectedHall || !selectedDate || !selectedTime) {
      toast('Выберите зал, дату и свободное время')
      return
    }

    if (isBusy(selectedHall, selectedDate, selectedTime)) {
      toast('Это время уже занято. Выберите другое')
      renderSlots()
      return
    }

    const data = Object.fromEntries(new FormData(form))
    const hall = hallById(selectedHall)
    const list = getBookings()

    list.push({
      id: crypto.randomUUID(),
      ...data,
      hall: selectedHall,
      hallName: hall.name,
      photographer: checkedPhotographer(),
      date: selectedDate,
      time: selectedTime,
      price: hall.price,
      status: 'pending',
      createdAt: new Date().toISOString()
    })
    saveBookings(list)

    form.reset()
    selectedDate = ''
    selectedTime = ''
    renderCalendar()
    renderSlots()
    updateSummary()
    renderMyBookings()
    toast('Заявка создана! Администратор свяжется с вами для подтверждения.')
  })

  renderCalendar()
  renderSlots()
  updateSummary()
  renderMyBookings()

  // фотограф, выбранный на странице «Фотографы»
  const photographerParam = params.get('photographer')
  if (photographerParam) {
    const input = photographerInputs.find(i => i.value === photographerParam)
    if (input) input.checked = true
    updateSummary()
  }
}
