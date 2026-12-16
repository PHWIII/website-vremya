export const money = n => new Intl.NumberFormat('ru-RU').format(n) + ' ₽'

export const getBookings = () => JSON.parse(localStorage.getItem('vremya-bookings') || '[]')
export const saveBookings = list => localStorage.setItem('vremya-bookings', JSON.stringify(list))
export const getViews = () => JSON.parse(localStorage.getItem('vremya-views') || '{}')
export const saveViews = views => localStorage.setItem('vremya-views', JSON.stringify(views))

export const page = document.body.dataset.page || 'home'

export const today = new Date()
today.setHours(0, 0, 0, 0)

export const dateISO = d => {
  const month = String(d.getMonth() + 1).padStart(2, '0')
  const day = String(d.getDate()).padStart(2, '0')
  return `${d.getFullYear()}-${month}-${day}`
}

export const fmtDate = s =>
  new Date(`${s}T12:00:00`).toLocaleDateString('ru-RU', {
    day: 'numeric',
    month: 'long',
    year: 'numeric'
  })

export const escapeHTML = (s = '') =>
  String(s).replace(/[&<>"']/g, c => ({
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#39;'
  }[c]))

export function toast(msg) {
  const el = document.querySelector('.toast')
  if (!el) return
  el.textContent = msg
  el.classList.add('show')
  setTimeout(() => el.classList.remove('show'), 3200)
}
