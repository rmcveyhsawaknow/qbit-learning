const menu = document.querySelector('.menu')
const header = document.querySelector('header')
function expand(on) {
  header.classList.toggle('expanded', on)
  menu.setAttribute('aria-expanded', String(on))
  menu.setAttribute('aria-label', on ? 'Close navigation' : 'Open navigation')
  menu.querySelector('use').setAttribute('href', 'assets/icons.svg#' + (on ? 'X' : 'Menu'))
}
menu.hidden = false
menu.addEventListener('click', () => expand(!header.classList.contains('expanded')))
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
      document.querySelector('#feedback').textContent = commands ? 'Commands copied' : 'Gift link copied'
      clearTimeout(timer)
      timer = setTimeout(() => {
        label.textContent = initial
        document.querySelector('#feedback').textContent = ''
      }, 2500)
    } catch {
      window.prompt(commands ? 'Copy both commands' : 'Copy this gift link', value)
    }
  }
}
