// Слайдер фотографов на главной.
// На десктопе это обычная сетка, на мобильной виден только один фотограф:
// соседние карточки скрыты и плавно появляются при перелистывании.
export function initSlider(root) {
  if (!root) return

  const viewport = root.querySelector('.slider-viewport')
  const track = root.querySelector('.slider-track')
  const slides = [...track.children]
  const dots = [...root.querySelectorAll('.slider-dot')]
  const prev = root.querySelector('.slider-prev')
  const next = root.querySelector('.slider-next')
  let current = 0

  const goTo = index => {
    current = (index + slides.length) % slides.length
    track.style.setProperty('--slide', current)
    slides.forEach((slide, i) => slide.classList.toggle('is-current', i === current))
    dots.forEach((dot, i) => dot.classList.toggle('is-active', i === current))
  }

  prev.addEventListener('click', () => goTo(current - 1))
  next.addEventListener('click', () => goTo(current + 1))
  dots.forEach((dot, i) => dot.addEventListener('click', () => goTo(i)))

  // свайп пальцем влево / вправо
  let startX = 0
  let startY = 0
  viewport.addEventListener('touchstart', e => {
    startX = e.touches[0].clientX
    startY = e.touches[0].clientY
  }, { passive: true })
  viewport.addEventListener('touchend', e => {
    const dx = e.changedTouches[0].clientX - startX
    const dy = e.changedTouches[0].clientY - startY
    if (Math.abs(dx) < 40 || Math.abs(dx) < Math.abs(dy)) return
    goTo(current + (dx < 0 ? 1 : -1))
  }, { passive: true })

  goTo(0)
}
