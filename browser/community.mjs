import assert from 'node:assert/strict'
import { readFile } from 'node:fs/promises'

// Run the built app at the real Pages origin inside an isolated context.
// Intercept every request so no browser test ever contributes a public count.
export async function checkCommunity(browser) {
  const root = 'https://rmcveyhsawaknow.github.io/qbit-learning/'
  const api = 'https://countapi.mileshilliard.com/api/v1/'
  const site = '.cache/pages/qbit-learning/'
  const context = await browser.newContext({
    viewport: { width: 390, height: 844 },
    reducedMotion: 'reduce',
    serviceWorkers: 'block',
  })
  const page = await context.newPage()
  page.setDefaultTimeout(12000)
  const hits = []
  const requests = []
  const counts = { welcome: 1199, lesson: 0, download: 0 }
  let failure = false
  const errors = []
  page.on('pageerror', (e) => errors.push(e.message))
  await page.addInitScript(() => {
    const fetch = window.fetch
    window.fetch = (url, options) => {
      if (String(url).includes('/api/v1/hit/') && !options.keepalive)
        throw new Error('Counts must survive navigation')
      return fetch(url, options)
    }
  })
  await context.route('**/*', async (route) => {
    const request = route.request()
    const url = request.url()
    if (url.startsWith(api)) {
      const [action, key] = url.slice(api.length).split('/')
      const name = key.split('.').at(-1)
      requests.push({ url, referrer: request.headers().referer, cookie: request.headers().cookie })
      const headers = { 'Access-Control-Allow-Origin': '*' }
      if (action === 'hit') hits.push(name)
      if (failure) return route.fulfill({ status: 503, headers, json: { error: 'Unavailable' } })
      if (action === 'hit') counts[name]++
      if (!counts[name]) return route.fulfill({ status: 404, headers, json: { error: 'Key not found' } })
      return route.fulfill({
        headers,
        json: { key, value: action === 'hit' ? String(counts[name]) : counts[name] },
      })
    }
    if (!url.startsWith(root)) return route.abort()
    const path = url.slice(root.length).split('?')[0]
    return route.fulfill({ path: site + path + (path === '' || path.endsWith('/') ? 'index.html' : '') })
  })
  const read = page.locator('#read-counts')
  const display = page.locator('[data-count]')
  const saved = page.locator('#save-status')
  const finish = () => page.waitForFunction(() => !document.querySelector('#read-counts').disabled)
  const confirmed = () =>
    page.waitForFunction(() => document.querySelector('#save-status').textContent.includes('was counted'))
  const clickDownload = () =>
    page.locator('.download').evaluate((a) => {
      a.addEventListener('click', (e) => e.preventDefault(), { once: true })
      a.click()
    })
  const closeHelp = async () => {
    await page.keyboard.press('Escape')
    await page.locator('#support').waitFor({ state: 'hidden' })
  }
  try {
    await page.goto(root)
    await confirmed()
    assert.deepEqual(hits, ['welcome'])
    assert(await page.isChecked('#count-me'))
    assert(await page.isVisible('#quick-count [data-opt-out]'))
    assert.match(await page.locator('#quick-count').innerText(), /IP address/)
    for (const id of ['help', 'feedback', 'usage']) {
      for (const place of ['.site-links', '.hero-resources']) {
        assert.equal(await page.locator(place + ' a[href="#' + id + '"]').count(), 1)
      }
    }
    await page.locator('.menu').press('Enter')
    assert(await page.locator('.site-links a:first-child').evaluate((el) => el === document.activeElement))
    await page.locator('.site-links a[href="#help"]').click()
    await page.locator('#help summary').first().click()
    assert(await page.isVisible('#help details[open] p'))
    const form = await page.locator('#feedback .pill').getAttribute('href')
    assert.equal(form, 'https://github.com/rmcveyhsawaknow/qbit-learning/issues/new?template=feedback.yml')
    const formFile = await readFile('.github/ISSUE_TEMPLATE/feedback.yml', 'utf8')
    assert.match(formFile, /id: location/)
    assert.match(formFile, /label: Your question or feedback/)
    await page.locator('.hero-resources a[href="#usage"]').click()
    await page.waitForFunction(() =>
      document.querySelector('#read-status').textContent.includes('Totals checked'),
    )
    assert.deepEqual(await display.allTextContents(), ['1,200', '0', '0'])
    failure = true
    await read.click()
    await finish()
    assert.match(await page.locator('#read-status').innerText(), /unavailable/)
    assert.deepEqual(await display.allTextContents(), ['1,200', '0', '0'])
    failure = false
    await clickDownload()
    await clickDownload()
    await page.waitForFunction(() => document.querySelector('[data-count=download]').textContent === '2')
    assert.deepEqual(hits, ['welcome', 'download', 'download'])
    await page.locator('#quick-count [data-opt-out]').click()
    assert.equal(await page.isChecked('#count-me'), false)
    await clickDownload()
    const stopped = requests.length

    // Opt-out crosses documents. Opening Stats is offline until manual refresh.
    await page.goto(root + 'learn/#t=330')
    await page.locator('footer [data-resource=help]').click()
    await page.locator('#topic-help summary').first().click()
    assert(await page.isVisible('#topic-help details[open] p'))
    await page.locator('#support nav [data-topic=qa]').click()
    const ask = new URL(await page.locator('#ask-question').getAttribute('href'))
    assert.equal(ask.searchParams.get('location'), 'Interference · 05:30')
    assert.equal(ask.searchParams.get('template'), 'feedback.yml')
    await page.locator('#support nav [data-topic=usage]').click()
    assert(!(await page.isChecked('#count-me')))
    assert.equal(requests.length, stopped)
    await read.click()
    await finish()
    assert.equal(requests.length, stopped + 3)
    assert.deepEqual(await display.allTextContents(), ['1,200', '0', '2'])
    await page.check('#count-me')
    await confirmed()
    await finish()
    assert.deepEqual(await display.allTextContents(), ['1,200', '1', '2'])
    await page.uncheck('#count-me')
    await page.check('#count-me')
    await finish()
    await closeHelp()
    assert.equal(await page.locator('#timeline').inputValue(), '330')
    await page.locator('[data-do=index]').first().click()
    await page.locator('#panel [data-resource=usage]').click()
    await finish()
    assert(await page.isVisible('#usage'))
    await closeHelp()
    assert(await page.isVisible('#panel'))
    await page.keyboard.press('Escape')
    await page.locator('[data-do=workshop]').click()
    await page.locator('#workshop [data-resource=qa]').click()
    assert.equal(await page.locator('.support-context strong').textContent(), 'Photon lab')
    await closeHelp()
    await page.locator('#workshop [data-action=close]').click()
    assert.deepEqual(hits, ['welcome', 'download', 'download', 'lesson'])

    // Direct industry link, no previous choice. New document counts once.
    await page.evaluate(() => localStorage.removeItem('qbit-learning.usage.v1'))
    await page.goto(root + 'learn/index.html#track=industry&lesson=health')
    await confirmed()
    await page.locator('#tr-voice').selectOption('silent')
    await page.locator('[data-tr=play]').click()
    await page.waitForFunction(() => Number(document.querySelector('#tr-time').value) > 0)
    await page.locator('#tracks [data-resource=qa]').click()
    assert.match(await page.locator('.support-context strong').textContent(), /Scanner bookings/)
    const at = await page.locator('#tr-time').inputValue()
    await page.keyboard.press('ArrowRight')
    await closeHelp()
    assert.equal(await page.locator('#tr-time').inputValue(), at)
    await page.locator('#tracks [data-opt-out]').click()
    assert.equal(await page.evaluate(() => localStorage.getItem('qbit-learning.usage.v1')), 'off')
    await page.goto(root + '#usage')
    assert(!(await page.isChecked('#count-me')))
    await page.reload()
    assert(!(await page.isChecked('#count-me')))
    assert.deepEqual(hits, ['welcome', 'download', 'download', 'lesson', 'lesson'])

    // A failed write might have succeeded upstream. Never retry on a refresh.
    failure = true
    await page.check('#count-me')
    await finish()
    assert.match(await saved.textContent(), /Could not confirm/)
    failure = false
    await read.click()
    await finish()
    assert.equal(hits.length, 6)
    await page.reload()
    await confirmed()
    assert.equal(hits.length, 7)
    await page.evaluate(() => localStorage.removeItem('qbit-learning.usage.v1'))
    const before = requests.length
    await page.addInitScript(() =>
      Object.defineProperty(navigator, 'globalPrivacyControl', { value: true }),
    )
    await page.reload()
    assert.match(await saved.textContent(), /privacy settings/)
    await page.addInitScript(() =>
      Object.defineProperty(window, 'localStorage', {
        get() {
          throw new Error('Blocked')
        },
      }),
    )
    await page.reload()
    assert.match(await saved.textContent(), /storage is unavailable/)
    assert.equal(requests.length, before)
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
    console.log(
      'Automatic counts, privacy, opt-out, failures, in-app help, questions and offline isolation passed.',
    )
  } finally {
    await context.close()
  }
}
