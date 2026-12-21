import { mkdirSync } from 'node:fs'
import { webkit, devices } from '@playwright/test'
import assert from 'node:assert/strict'
mkdirSync('test-results', { recursive: true })
const browser = await webkit.launch({ executablePath: webkit.executablePath(), timeout: 90000 })
try {
  const p = await browser.newPage({ ...devices['iPhone 13'], deviceScaleFactor: 1 })
  p.setDefaultTimeout(60000)
  const errors = []
  p.on('pageerror', (e) => {
    console.log(e.message)
    errors.push(e.message)
  })
  p.on('console', (msg) => {
    if (msg.type() === 'error') console.log(msg.text().slice(0, 150))
  })
  await p.goto('http://127.0.0.1:5173/')
  await p.waitForSelector('#stage.webgl, #stage.fallback')
  await p.evaluate(() => document.fonts.ready)
  console.log('renderer', await p.locator('#stage').getAttribute('class'))
  await p.screenshot({ path: 'test-results/webkit-start.png' })
  const button = (op) => p.locator('[data-do="' + op + '"]').first()
  await p
    .waitForFunction(() => document.querySelector('#narration').readyState >= 1, undefined, {
      timeout: 30000,
    })
    .catch(() => console.log('preload deferred'))
  await button('play').tap()
  const progress = async (t) =>
    p.waitForFunction(
      (t) => {
        const a = document.getElementById('narration')
        return a.readyState >= 2 && !a.paused && !a.seeking && a.currentTime > t
      },
      t,
      { timeout: 30000 },
    )
  await progress(0.1)
  const check = async () =>
    p.locator('#narration').evaluate((a) => ({
      playing: !a.paused,
      t: a.currentTime,
      error: a.error?.message,
      duration: a.duration,
      caption: document.getElementById('sound-status').textContent,
    }))
  const first = await check()
  console.log('first', first)
  await p.locator('#timeline').fill('740')
  await progress(740.1)
  const seek = await check()
  console.log('seek', seek)
  await button('guide').tap()
  assert((await check()).playing === false)
  await button('answer-2').tap()
  assert.match(await p.locator('#explanation').innerText(), /That’s right/)
  await button('workshop').tap()
  const act = async (key) =>
    p
      .locator('[data-action="' + key + '"]')
      .last()
      .tap()
  for (const v of [0, 1, 0, 1, 1, 0]) await act('fit-' + v)
  await act('go-1')
  await act('calibrate')
  await p.locator('#opt-trim').selectOption('-30')
  await act('calibrate')
  await act('go-2')
  await p.locator('#opt-layers').selectOption('31')
  await p.screenshot({ path: 'test-results/webkit-job.png' })
  await act('run')
  assert.match(await p.locator('#workshop').innerText(), /1.101414 mm/)
  await act('close')
  await button('tracks').tap()
  const tr = async (name) =>
    p
      .locator('[data-tr="' + name + '"]')
      .first()
      .tap()
  await tr('industry')
  await p.locator('#tracks input[type=search]').fill('health')
  // WebKit can wait for a tap before decoding metadata. Wait for the actual
  // local source, then verify playback at the selected industry's offset.
  await p.waitForFunction(() => document.querySelector('#track-audio').src.startsWith('blob:'))
  await tr('open-health')
  await p.waitForFunction(() => {
    const a = document.querySelector('#track-audio')
    return a.readyState >= 2 && !a.paused && !a.seeking && a.currentTime > 0
  })
  await p.locator('#tr-input').fill('90')
  assert.equal(await p.locator('.tr-numbers strong').innerText(), '100%')
  await tr('right')
  await tr('home')
  await tr('use-case')
  await tr('open-audit')
  await p.locator('#tr-input').fill('50')
  await tr('lab')
  assert.equal(await p.locator('#opt-position').inputValue(), '0.5')
  assert.equal(await p.locator('#opt-layers').inputValue(), '25')
  await act('close')
  assert.deepEqual(errors, [])
  console.log('WebKit completed the touch guide, calibration, arm job and industry lesson.')
  assert(
    first.playing && first.t > 0 && seek.playing && seek.t >= 740,
    'Recording playback or seeking failed',
  )
} finally {
  await browser.close()
}
