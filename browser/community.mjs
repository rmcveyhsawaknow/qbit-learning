import assert from 'node:assert/strict'
import { readFile } from 'node:fs/promises'

// Serve the actual Pages documents at their production URLs inside an isolated
// browser context. No checks should ever increment real public counters.
export async function checkCommunity(browser) {
  const root = 'https://rmcveyhsawaknow.github.io/qbit-learning/'
  const api = 'https://countapi.mileshilliard.com/api/v1/'
  const site = '.cache/pages/qbit-learning/'
  const context = await browser.newContext({ reducedMotion: 'reduce', serviceWorkers: 'block' })
  const page = await context.newPage()
  const hits = []
  const requests = []
  let failure = false
  const errors = []
  page.on('pageerror', (e) => errors.push(e.message))
  await context.route('**/*', async (route) => {
    const request = route.request()
    const url = request.url()
    if (url.startsWith(api)) {
      const [action, key] = url.slice(api.length).split('/')
      const name = key.split('.').at(-1)
      requests.push({ url, referrer: request.headers().referer, cookie: request.headers().cookie })
      if (action === 'hit') hits.push(name)
      const headers = { 'Access-Control-Allow-Origin': '*' }
      if (failure) return route.fulfill({ status: 503, headers, json: { error: 'Unavailable' } })
      if (name === 'download' && action === 'get')
        return route.fulfill({ status: 404, headers, json: { error: 'Key not found' } })
      return route.fulfill({ headers, json: { key, value: action === 'hit' ? '1201' : 1200 } })
    }
    if (!url.startsWith(root)) return route.abort()
    const path = url.slice(root.length)
    if (path === '' || path === 'learn/')
      return route.fulfill({ path: site + path + 'index.html', contentType: 'text/html' })
    if (['site.js', 'usage.js', 'counters.js', 'style.css'].includes(path))
      return route.fulfill({ path: site + path })
    // Skip heavyweight media and the WebGL player. This suite only needs its HTML entry.
    return route.fulfill({
      status: 200,
      body: '',
      contentType: path.endsWith('.js') ? 'text/javascript' : 'text/plain',
    })
  })
  try {
    await page.goto(root + '#usage')
    assert.equal(requests.length, 0)
    assert.equal(await page.isChecked('#count-me'), false)
    const form = await page.locator('#feedback .pill').getAttribute('href')
    assert.equal(form, 'https://github.com/rmcveyhsawaknow/qbit-learning/issues/new?template=feedback.yml')
    const formFile = await readFile('.github/ISSUE_TEMPLATE/feedback.yml', 'utf8')
    assert.match(formFile, /label: Your question or feedback/)
    const read = page.locator('#read-counts')
    const snapshot = await page.locator('#read-status').innerText()
    await read.click()
    await page.waitForFunction(() => !document.querySelector('#read-counts').disabled)
    assert.equal(requests.length, 3)
    assert.deepEqual(hits, [])
    const display = page.locator('[data-count]')
    assert.deepEqual(await display.allTextContents(), ['1,200', '1,200', '0'])
    failure = true
    await read.click()
    await page.waitForFunction(() => !document.querySelector('#read-counts').disabled)
    assert.match(await page.locator('#read-status').innerText(), /unavailable|could not refresh/)
    assert.deepEqual(await display.allTextContents(), snapshot ? ['1,200', '1,200', '0'] : ['—', '—', '—'])
    failure = false
    await page.check('#count-me')
    await page.waitForFunction(
      () => document.querySelector('[data-count="welcome"]').textContent === '1,201',
    )
    await page.uncheck('#count-me')
    await page.check('#count-me')
    await page.locator('.download').evaluate((a) => {
      a.addEventListener('click', (e) => e.preventDefault())
      a.click()
    })
    await page.waitForFunction(
      () => document.querySelector('[data-count="download"]').textContent === '1,201',
    )
    await page.goto(root + 'learn/#track=industry&lesson=health')
    await page.evaluate(() => {
      location.hash = 't=330'
    })
    await page.goto(root)
    assert.equal(await page.isChecked('#count-me'), true)
    await page.uncheck('#count-me')
    await page.goto(root + 'learn/')
    await page.goto(root)
    assert.deepEqual(hits, ['welcome', 'download', 'lesson', 'welcome'])
    for (const request of requests) {
      assert.equal(request.cookie, undefined)
      assert.equal(request.referrer, undefined)
      assert.match(
        request.url.slice(api.length),
        /^(get|hit)\/rmcveyhsawaknow\.qbit-learning\.(welcome|lesson|download)$/,
      )
    }
    const offline = await readFile(site + 'from-qubit-to-part.html', 'utf8')
    assert(!offline.includes('countapi.mileshilliard.com'))
    assert(offline.includes(await readFile('LICENSE', 'utf8')))
    assert.deepEqual(errors, [])
    console.log('Public reads, consent, privacy, failures, feedback and offline isolation passed.')
  } finally {
    await context.close()
  }
}
