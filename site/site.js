const menu = document.querySelector('.menu')
const header = document.querySelector('header')
function expand(on) {
  header.classList.toggle('expanded', on)
  menu.setAttribute('aria-expanded', String(on))
  menu.setAttribute('aria-label', on ? 'Close navigation' : 'Open navigation')
  menu.querySelector('use').setAttribute('href', 'assets/icons.svg#' + (on ? 'X' : 'Menu'))
}
menu.hidden = false
menu.addEventListener('click', (event) => {
  const opening = !header.classList.contains('expanded')
  expand(opening)
  if (opening && !event.detail) header.querySelector('.site-links a').focus()
})
document.addEventListener('click', (e) => {
  if (!menu.contains(e.target)) expand(false)
})
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && header.classList.contains('expanded')) {
    expand(false)
    menu.focus()
  }
})
const screenLink = document.querySelector('.screen')
const photo = screenLink.querySelector('img')
for (const section of document.querySelectorAll('[data-scene]')) {
  section.addEventListener('toggle', () => {
    if (!section.open) return
    for (const sibling of document.querySelectorAll('[data-scene]'))
      if (sibling !== section) sibling.open = false
    photo.src = 'assets/' + section.dataset.scene + '.webp'
    screenLink.href = section.querySelector('a').href
    photo.alt =
      section.querySelector('a').textContent.trim() +
      ' · ' +
      section.querySelector('summary').lastChild.textContent
  })
}
for (const button of document.querySelectorAll('[data-copy]')) {
  button.hidden = false
  const label = button.querySelector('span'),
    initial = label.textContent
  let timer
  button.onclick = async () => {
    const commands = button.dataset.copy === 'commands'
    const value = commands
      ? document.querySelector('pre code').textContent
      : document.querySelector('link[rel=canonical]').href
    try {
      await navigator.clipboard.writeText(value)
      label.textContent = commands ? 'Copied' : 'Link copied'
      document.querySelector('#copy-status').textContent = commands ? 'Commands copied' : 'Gift link copied'
      clearTimeout(timer)
      timer = setTimeout(() => {
        label.textContent = initial
        document.querySelector('#copy-status').textContent = ''
      }, 2500)
    } catch {
      window.prompt(commands ? 'Copy both commands' : 'Copy this gift link', value)
    }
  }
}

// The built page includes every link. Filtering is an enhancement for long lists.
const finder = document.querySelector('.finder')
const cards = [...document.querySelectorAll('#industry-list li')]
const search = finder.querySelector('input')
const choices = finder.querySelectorAll('button')
const statusLine = document.querySelector('.result')
const words = (s) =>
  s
    .toLowerCase()
    .replaceAll('-', '')
    .split(/[^a-z0-9]+/)
    .filter(Boolean)
const index = cards.map((item) => {
  const description = [...item.querySelectorAll('h3, p, .scenario span')].map((el) => el.textContent)
  return words([...description, item.dataset.terms].join(' '))
})
let group = history.state?.industries?.group || 'featured'
search.value = history.state?.industries?.query || ''

function filterIndustries() {
  const terms = words(search.value)
  const searching = terms.length > 0
  let count = 0
  cards.forEach((card, i) => {
    card.hidden = searching
      ? !terms.every((term) => index[i].some((word) => word.startsWith(term)))
      : group === 'featured' && !card.hasAttribute('data-featured')
    if (!card.hidden) count++
  })
  for (const choice of choices) {
    choice.setAttribute('aria-pressed', String(!searching && group === choice.value))
  }
  statusLine.textContent = count
    ? `${count} ${count === 1 ? 'industry' : 'industries'} shown`
    : 'No matches. Try “health”, “loan” or “pump”, or select All industries.'
  statusLine.classList.toggle('sr', count > 0)
}

search.addEventListener('input', filterIndustries)
for (const choice of choices) {
  choice.addEventListener('click', () => {
    group = choice.value
    search.value = ''
    filterIndustries()
  })
}
// Keep the chosen list and search when coming back from a lesson.
document.querySelector('#industry-list').addEventListener('click', (e) => {
  if (!e.target.closest('a')) return
  history.replaceState({ ...history.state, industries: { group, query: search.value } }, '')
})
finder.hidden = false
filterIndustries()
