// Символы ↗ ↓ ✳ на iPhone и других устройствах Apple превращаются в цветные эмодзи.
// Поэтому после отрисовки страницы заменяем их на SVG-иконки: они выглядят одинаково везде.

const svg = (viewBox, body, extra = '') => `
  <svg class="icon" ${extra} viewBox="${viewBox}" width="1em" height="1em" fill="none"
    stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"
    aria-hidden="true" focusable="false">${body}</svg>`

const ICONS = {
  // стрелка вверх-вправо
  '↗': svg('0 0 24 24', '<path d="M6 18L18 6"></path><path d="M8.5 6H18v9.5"></path>', 'data-glyph="arrow-ne"'),
  // стрелка вниз
  '↓': svg('0 0 24 24', '<path d="M12 4v16"></path><path d="M6 14.5l6 6 6-6"></path>', 'data-glyph="arrow-down"'),
  // восьмилучевая звезда
  '✳': svg('0 0 24 24', '<path d="M12 2v20"></path><path d="M2 12h20"></path><path d="M5 5l14 14"></path><path d="M19 5L5 19"></path>', 'data-glyph="star"')
}

const GLYPHS = new RegExp(`[${Object.keys(ICONS).join('')}]`, 'g')

export function replaceGlyphs(root = document.body) {
  const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT)
  const nodes = []

  while (walker.nextNode()) {
    const node = walker.currentNode
    if (GLYPHS.test(node.nodeValue)) nodes.push(node)
    GLYPHS.lastIndex = 0
  }

  nodes.forEach(node => {
    const fragment = document.createDocumentFragment()
    node.nodeValue.split(/([↗↓✳])/).forEach(part => {
      if (ICONS[part]) {
        const holder = document.createElement('span')
        holder.innerHTML = ICONS[part].trim()
        fragment.append(holder.firstElementChild)
      } else if (part) {
        fragment.append(document.createTextNode(part))
      }
    })
    node.replaceWith(fragment)
  })
}
