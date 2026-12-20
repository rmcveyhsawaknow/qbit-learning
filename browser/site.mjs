import assert from 'node:assert/strict'
import { existsSync } from 'node:fs'
import { stat } from 'node:fs/promises'
import { chromium } from '@playwright/test'
import { preview } from 'vite'

const canonical = 'https://rmcveyhsawaknow.github.io/qbit-learning/'
const server = process.env.SITE_URL
  ? null
  : await preview({
      configFile: false,
      appType: 'mpa',
      publicDir: false,
      build: { outDir: '.cache/pages' },
      preview: { host: '127.0.0.1', port: 4494 },
    })
const url = process.env.SITE_URL || server.resolvedUrls.local[0] + 'qbit-learning/'
const browser = await chromium.launch({
  executablePath:
    process.env.CHROMIUM_PATH || (existsSync('/usr/bin/chromium') ? '/usr/bin/chromium' : undefined),
  args: ['--enable-unsafe-swiftshader'],
})
try {
  const page = await browser.newPage({
    permissions: ['clipboard-read', 'clipboard-write'],
    reducedMotion: 'reduce',
  })
  const issues = []
  page.on('pageerror', (e) => issues.push(e.message))
  page.on('response', (r) => {
    if (r.status() >= 400) issues.push(r.status() + ' ' + r.url())
  })
  page.on('console', (m) => {
    if (m.type() === 'error') issues.push(m.text().slice(0, 200))
  })
  const open = async () => {
    const response = await page.goto(url, { waitUntil: 'domcontentloaded' })
    assert.equal(response.status(), 200)
    await page.evaluate(() => document.fonts.ready)
  }
  await open()
  assert.equal(await page.locator('link[rel=canonical]').getAttribute('href'), canonical)
  assert.equal(
    await page.locator('meta[property="og:image"]').getAttribute('content'),
    canonical + 'holiday.jpg',
  )
  assert.deepEqual(
    await page.evaluate(async () => {
      const img = new Image()
      img.src = 'holiday.jpg'
      await img.decode()
      return [img.naturalWidth, img.naturalHeight]
    }),
    [1200, 630],
  )
  for (const width of [1920, 1366, 1024, 768, 390, 320]) {
    await page.setViewportSize({ width, height: 850 })
    assert(await page.evaluate(() => document.body.scrollWidth <= innerWidth), 'Overflow at ' + width)
    assert(
      await page.evaluate(() => {
        const h = document.querySelector('h1')
        return h.clientHeight < 2.2 * parseFloat(getComputedStyle(h).lineHeight)
      }),
      'Title wrapped at ' + width,
    )
  }
  await page.getByRole('button', { name: 'Open navigation' }).click()
  await page.locator('nav a[href="#quick-start"]').click()
  assert.equal(new URL(page.url()).hash, '#quick-start')
  assert.equal(await page.locator('.menu').getAttribute('aria-expanded'), 'false')
  for (const [key, expected] of [
    ['commands', 'npm ci\nnpm run dev -- --host 127.0.0.1 --port 5173 --strictPort'],
    ['link', canonical],
  ]) {
    await page.locator('[data-copy="' + key + '"]').click()
    await page.waitForFunction(async (value) => (await navigator.clipboard.readText()) === value, expected)
  }
  const [download] = await Promise.all([page.waitForEvent('download'), page.locator('.download').click()])
  assert.equal(download.suggestedFilename(), 'from-qubit-to-part.html')
  assert((await stat(await download.path())).size > 10000000)
  console.log('Page, mobile navigation, social image, clipboard and offline download passed.')
  for (const [scene, t, selector] of [
    ['film', 0, '#stage.webgl'],
    ['guide', 350, '.guide fieldset'],
    ['arm', 910, '#labels'],
    ['bench', 730, '#workshop [data-action="fit-0"]'],
  ]) {
    await page.setViewportSize({ width: scene === 'guide' || scene === 'bench' ? 390 : 1366, height: 850 })
    await open()
    if (scene === 'film') await page.getByRole('link', { name: 'Start learning' }).click()
    else {
      const panel = page.locator('[data-scene="' + scene + '"]')
      await panel.locator('summary').click()
      await page.waitForFunction(
        (name) => document.querySelector('.screen img').src.endsWith('/' + name + '.webp'),
        scene,
      )
      await page.locator('.screen').scrollIntoViewIfNeeded()
      await page.locator('.screen img').evaluate((img) => img.decode())
      assert.equal(
        await page.locator('.screen').evaluate((a) => a.href),
        await panel.locator('a').evaluate((a) => a.href),
      )
      await panel.locator('a').click()
    }
    await page.waitForSelector(selector)
    assert.equal(Number(await page.locator('#timeline').inputValue()), t)
    await page.locator('.brand img').evaluate((img) => img.decode())
    if (scene === 'film') {
      await page.getByRole('button', { name: 'Play', exact: true }).click()
      await page.waitForFunction(() => document.querySelector('#narration').currentTime > 0.1)
      await page.getByRole('button', { name: 'Pause', exact: true }).click()
    }
    if (scene === 'guide') {
      await page.locator('[data-do="answer-0"]').click()
      await page.waitForSelector('#explanation .feedback')
    }
    if (scene === 'bench') await page.locator(selector).first().click()
    console.log(scene + ' opened at ' + t + ' s')
  }
  assert.deepEqual(issues, [])
} finally {
  await browser.close()
  await server?.close()
}
