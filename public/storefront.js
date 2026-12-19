const language = document.querySelector('#language')
const pageTitle = document.title
language.hidden = false
language.addEventListener('click', () => {
  const nl = document.documentElement.lang === 'en'
  document.documentElement.lang = nl ? 'nl' : 'en'
  language.setAttribute('aria-label', nl ? 'Switch to English' : 'Naar Nederlands')
  document.title = nl ? pageTitle : 'Vormelivo — Social content for small businesses'
})

// An illustrative poll. Its state stays inside this page.
const options = document.querySelectorAll('.story button')
for (const option of options) {
  option.disabled = false
  option.addEventListener('click', () => {
    const select = option.getAttribute('aria-pressed') !== 'true'
    for (const other of options) {
      other.setAttribute('aria-pressed', String(select && other === option))
    }
  })
}

// Both sample files use one record per line, with optional quoted fields.
function parseRecord(line) {
  const parts = []
  let field = ''
  let quoted = false
  for (let i = 0; i < line.length; i++) {
    if (line[i] === '"') {
      if (quoted && line[i + 1] === '"') {
        field += '"'
        i++
      } else {
        quoted = !quoted
      }
    } else if (line[i] === ',' && !quoted) {
      parts.push(field)
      field = ''
    } else {
      field += line[i]
    }
  }
  return [...parts, field]
}

async function setupCalendar(card) {
  const entry = card.querySelector('.entry')
  const salon = entry.lang === 'nl-NL'
  const response = await fetch(card.querySelector('.download').href)
  if (!response.ok) return
  const lines = (await response.text()).trim().split(/\r?\n/).slice(1)
  const days = lines.map(parseRecord)
  const valid = days.every((row, i) => row.length === (salon ? 4 : 3) && Number(row[0]) === i + 1)
  if (!valid || days.length !== 14) return

  let day = salon ? 3 : 1
  const pager = document.querySelector('#pager').content.cloneNode(true)
  pager.querySelectorAll('button').forEach((button, index) => {
    button.addEventListener('click', () => {
      day = (day + (index ? 1 : -1) + days.length) % days.length
      const row = days[day]
      const number = row[0].padStart(2, '0')
      entry.querySelector('.entry-label').textContent = salon
        ? 'Dag ' + number + '  /  ' + row[1] : 'Day ' + number
      entry.querySelector('blockquote').textContent = row.at(-2)
      entry.querySelector('.idea').textContent = (salon ? 'Beeldidee · ' : 'Visual idea · ') + row.at(-1)
    })
  })
  card.querySelector('.sample-actions').append(pager)
}

// When one file is unavailable the other example and static links remain usable.
document.querySelectorAll('.sample').forEach(card => {
  setupCalendar(card).catch(() => {})
})

const motion = matchMedia('(prefers-reduced-motion: no-preference)')
const stage = document.querySelector('.stage')
stage.addEventListener('pointermove', event => {
  if (!motion.matches || event.pointerType !== 'mouse') return
  const box = stage.getBoundingClientRect()
  stage.style.setProperty('--ry', ((event.clientX - box.left) / box.width - 0.5) * 14 + 'deg')
  stage.style.setProperty('--rx', (0.5 - (event.clientY - box.top) / box.height) * 12 + 'deg')
})
stage.addEventListener('pointerleave', () => {
  stage.style.removeProperty('--rx')
  stage.style.removeProperty('--ry')
})
if ('IntersectionObserver' in window) {
  const observer = new IntersectionObserver(entries => {
    for (const {target, isIntersecting} of entries) {
      if (!isIntersecting) continue
      observer.unobserve(target)
      if (motion.matches && target.animate) target.animate(
        [{opacity:.2, transform:'translateY(26px)'},{opacity:1,transform:'translateY(0)'}],
        {duration:680, easing:'cubic-bezier(.15,.7,.2,1)'})
    }
  }, {threshold:.1})
  document.querySelectorAll('.plans, .copy, .phone, .sample').forEach(item => observer.observe(item))
}
