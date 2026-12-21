import { counter } from './counters.js?v=2'

// Both Pages documents use one widget and one browser-wide choice. A cached
// older lesson may not have the widget yet.
const stats = document.getElementById('usage')
if (stats) init()

function init() {
  const lesson = !!document.getElementById('app')
  const page = lesson ? 'lesson' : 'welcome'
  const path = lesson ? /^\/qbit-learning\/learn\/(index\.html)?$/ : /^\/qbit-learning\/(index\.html)?$/
  const live = location.origin === 'https://rmcveyhsawaknow.github.io' && path.test(location.pathname)
  const preference = 'qbit-learning.usage.v1'
  const include = stats.querySelector('#count-me')
  const save = stats.querySelector('#save-status')
  const load = stats.querySelector('#read-counts')
  const status = stats.querySelector('#read-status')
  const quick = document.getElementById('quick-count')
  const totals = [...stats.querySelectorAll('[data-count]')]
  let attempted = false
  let outcome = ''
  let localOptOut = false

  function preferenceState() {
    if (localOptOut) return 'Counting is off for this page. This browser could not save the opt-out.'
    try {
      const saved = localStorage.getItem(preference)
      if (saved === 'off') return 'Counting is off for this browser on both the welcome page and lessons.'
      if (saved !== 'on' && (navigator.globalPrivacyControl || navigator.doNotTrack === '1'))
        return 'Counting is off because of your browser’s privacy settings.'
      return ''
    } catch {
      return 'Counting is off. Browser storage is unavailable.'
    }
  }

  const enabled = () => live && !preferenceState()
  function sync() {
    const reason = preferenceState()
    include.checked = !reason
    document.documentElement.dataset.counting = reason ? 'off' : 'on'
    if (quick) {
      quick.hidden = false
      quick.querySelector('[data-reason]').textContent = reason
    }
    save.textContent = reason || outcome || 'Clear the checkbox to opt out of future counts.'
  }

  // Navigation can start immediately after a click. Send each write once
  // with keepalive. A lost response may already have incremented the counter.
  const pending = new Map()
  const versions = new Map()
  function count(name) {
    if (!enabled() || (name !== 'download' && attempted)) return
    if (name !== 'download') attempted = true
    const el = totals.find((item) => item.dataset.count === name)
    save.textContent = 'Waiting for count confirmation…'
    const version = (versions.get(name) ?? 0) + 1
    versions.set(name, version)
    const write = counter(name, 'hit')
      .then((value) => {
        // Repeated download clicks can finish out of order.
        if (version === versions.get(name) || value > Number(el.textContent.replaceAll(',', '')))
          el.textContent = value.toLocaleString('en-US')
        outcome =
          name === 'download'
            ? 'Download click counted.'
            : 'This ' + (lesson ? 'lesson' : 'welcome page') + ' view was counted.'
      })
      .catch(() => {
        outcome =
          'Could not confirm this count. Refresh totals to check the service. Your lesson still works.'
      })
      .finally(() => {
        if (pending.get(name) === write) pending.delete(name)
        if (enabled()) save.textContent = outcome
      })
    pending.set(name, write)
  }

  async function refresh(manual = false) {
    if (load.disabled || (!manual && !enabled())) return
    load.disabled = true
    status.textContent = 'Checking public totals…'
    const results = await Promise.allSettled(
      totals.map(async (el) => {
        const { count: name } = el.dataset
        // Never overwrite a more recent confirmation with an earlier read.
        if (pending.has(name)) await pending.get(name)
        if (!manual && !enabled()) return
        const version = versions.get(name)
        const value = await counter(name, 'get')
        if (version === versions.get(name)) el.textContent = value.toLocaleString('en-US')
      }),
    )
    status.textContent = results.every((result) => result.status === 'fulfilled')
      ? 'Totals checked at ' + new Date().toLocaleTimeString() + '.'
      : 'Some totals are unavailable. Previous figures are retained. A dash means no figure is available.'
    load.textContent = 'Refresh totals'
    load.disabled = false
  }

  function choose(on) {
    try {
      localStorage.setItem(preference, on ? 'on' : 'off')
      localOptOut = false
    } catch {
      if (!on) localOptOut = true
      sync()
      if (on) save.textContent = 'Your browser could not save this preference. Counting is unchanged.'
      return
    }
    sync()
    if (on) {
      count(page)
      void refresh()
    }
  }

  if (status.textContent) load.textContent = 'Refresh totals'
  load.hidden = false
  load.addEventListener('click', () => refresh(true))
  if (!live) {
    save.textContent = 'This preview does not contribute to public counts.'
    return
  }

  include.parentElement.hidden = false
  include.addEventListener('change', () => choose(include.checked))
  document.addEventListener('click', (event) => {
    if (event.target.closest('[data-opt-out]')) choose(false)
  })
  document.querySelector('.download')?.addEventListener('click', () => count('download'))
  window.addEventListener('storage', (event) => {
    if (event.key === preference || event.key === null) sync()
  })
  // History restores the same document, not a new visit.
  window.addEventListener('pageshow', (event) => {
    if (event.persisted) sync()
  })
  sync()
  const visit = () => count(page)
  if (document.prerendering) document.addEventListener('prerenderingchange', visit, { once: true })
  else visit()
  // Fetch all three figures when someone actually looks at them. Readers
  // who opt out can still explicitly refresh or read the release snapshot.
  if (lesson) stats.addEventListener('show-totals', () => refresh())
  else if ('IntersectionObserver' in window) {
    new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) void refresh()
    }).observe(stats)
  }
}
