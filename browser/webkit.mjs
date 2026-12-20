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
    p
      .locator('#narration')
      .evaluate((a) => ({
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
  assert.deepEqual(errors, [])
  console.log('WebKit completed the touch guide, calibration and arm job.')
  assert(
    first.playing && first.t > 0 && seek.playing && seek.t >= 740,
    'Recording playback or seeking failed',
  )
} finally {
  await browser.close()
}
