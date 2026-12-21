import { counter } from './counters.js'

// This file is loaded by the two Pages documents only. Switching tracks is not a new visit.
;(() => {
  const home = document.getElementById('usage')
  const live =
    location.origin === 'https://rmcveyhsawaknow.github.io' &&
    (home ? /^\/qbit-learning\/(index\.html)?$/ : /^\/qbit-learning\/learn\/(index\.html)?$/).test(
      location.pathname,
    )
  const storage = 'qbit-learning.usage.v1'
  const enabled = () => {
    try {
      return live && localStorage.getItem(storage) === 'on'
    } catch {
      return false
    }
  }

  const contributed = new Set()
  function count(name) {
    if (!enabled() || (name !== 'download' && contributed.has(name))) return
    contributed.add(name)
    // No retries for writes. An interrupted response may have already incremented the total.
    counter(name, 'hit')
      .then((value) => {
        if (home)
          home.querySelector('[data-count="' + name + '"]').textContent = value.toLocaleString('en-US')
      })
      .catch(() => {
        if (home)
          document.getElementById('save-status').textContent =
            'Could not confirm this count. Your lesson still works.'
      })
  }

  if (!home) {
    count('lesson')
    return
  }

  const load = document.getElementById('read-counts')
  const status = document.getElementById('read-status')
  const save = document.getElementById('save-status')
  const consent = document.getElementById('count-me')
  const totals = [...home.querySelectorAll('[data-count]')]
  const snapshot = status.textContent
  if (snapshot) load.textContent = 'Refresh totals'
  load.hidden = false
  load.addEventListener('click', async () => {
    load.disabled = true
    status.textContent = 'Checking the three public counters…'
    const results = await Promise.allSettled(totals.map((el) => counter(el.dataset.count, 'get')))
    results.forEach((result, i) => {
      if (result.status === 'fulfilled') totals[i].textContent = result.value.toLocaleString('en-US')
      else if (!snapshot) totals[i].textContent = '—'
    })
    status.textContent = results.every((r) => r.status === 'fulfilled')
      ? 'Totals checked at ' + new Date().toLocaleTimeString() + '.'
      : snapshot
        ? 'Some figures could not refresh. ' + snapshot
        : 'A dash means the count is unavailable. Please try again later.'
    load.textContent = 'Refresh totals'
    load.disabled = false
  })

  if (!live) {
    save.textContent = 'This preview does not contribute to public counts.'
    return
  }
  consent.parentElement.hidden = false
  consent.checked = enabled()
  window.addEventListener('pageshow', () => {
    consent.checked = enabled()
  })
  window.addEventListener('storage', () => {
    consent.checked = enabled()
  })
  consent.addEventListener('change', () => {
    try {
      if (consent.checked) localStorage.setItem(storage, 'on')
      else localStorage.removeItem(storage)
      save.textContent = consent.checked ? 'Counting enabled on this browser.' : 'Counting is off.'
      if (consent.checked) count('welcome')
    } catch {
      consent.checked = enabled()
      save.textContent = 'Your browser could not save this preference.'
    }
  })
  document.querySelector('.download').addEventListener('click', () => count('download'))
  count('welcome')
})()
