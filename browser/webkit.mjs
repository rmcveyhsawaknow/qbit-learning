import { mkdirSync } from 'node:fs'
import { webkit, devices } from '@playwright/test'
import assert from 'node:assert/strict'
import timings from '../src/tracks/times.json' with { type: 'json' }
mkdirSync('test-results', { recursive: true })
const browser = await webkit.launch({ executablePath: webkit.executablePath(), timeout: 90000 })
try {
  const p = await browser.newPage({ ...devices['iPhone 13'], deviceScaleFactor: 1 })
  p.setDefaultTimeout(60000)
  const errors = []
  const recordings = []
  p.on('request', (request) => {
    const url = new URL(request.url())
    if (url.pathname.endsWith('.mp3') && !url.searchParams.has('import')) recordings.push(url.pathname)
  })
  p.on('pageerror', (e) => {
    console.log(e.message)
    errors.push(e.message)
  })
  p.on('console', (msg) => {
    if (msg.type() === 'error') console.log(msg.text().slice(0, 150))
  })
  await p.goto(process.env.APP_URL || 'http://127.0.0.1:5173/')
  await p.waitForSelector('#stage.webgl, #stage.fallback')
  await p.evaluate(() => document.fonts.ready)
  console.log('renderer', await p.locator('#stage').getAttribute('class'))
  await p.screenshot({ path: 'test-results/webkit-start.png' })
  const button = (op) => p.locator('[data-do="' + op + '"]').first()
  // Cold tap, including on WebKit builds that defer preload until a gesture.
  await p.evaluate(() => {
    const audio = document.querySelector('#narration')
    window.seeks = []
    audio.addEventListener('seeking', () => window.seeks.push(audio.currentTime))
  })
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
      rate: a.playbackRate,
      t: a.currentTime,
      error: a.error?.message,
      duration: a.duration,
      caption: document.getElementById('sound-status').textContent,
    }))
  const first = await check()
  console.log('first', first)
  assert.equal(first.rate, 1)
  await progress(0.5)
  const initialSeeks = await p.evaluate(() => window.seeks.length)
  await progress(8.3)
  assert.equal(await p.evaluate(() => window.seeks.length), initialSeeks)
  assert.match(await p.locator('#caption').innerText(), /two runs/)
  const menu = p.locator('#voice-choice')
  const firstSource = await p.locator('#narration').evaluateHandle((a) => ({ url: a.currentSrc }))
  await menu.selectOption('male')
  await p.waitForFunction((first) => {
    const a = document.querySelector('#narration')
    return a.currentSrc && a.currentSrc !== first.url && a.readyState >= 2 && !a.seeking
  }, firstSource)
  await firstSource.dispose()
  await progress(8.5)
  assert(recordings.some((url) => url.includes('narration-male')))
  assert.equal(await p.locator('audio').count(), 1)
  await p.locator('#timeline').fill('740')
  await progress(740.1)
  const seek = await check()
  console.log('seek', seek)
  await button('guide').tap()
  assert((await check()).playing === false)
  await button('answer-2').tap()
  assert.match(await p.locator('#explanation').innerText(), /That’s right/)
  await button('workshop').tap()
  assert.equal(await p.locator('#lab-voice').inputValue(), 'male')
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
  assert.equal(await p.locator('#tr-voice').inputValue(), 'male')
  await tr('open-health')
  await p.waitForFunction(([start, length]) => {
    const a = document.querySelector('#track-audio')
    return (
      a.readyState >= 2 &&
      !a.paused &&
      !a.seeking &&
      a.currentTime > start &&
      a.currentTime < start + length
    )
  }, timings.health[0])
  assert(recordings.some((url) => url.includes('tracks-male')))
  await p.screenshot({ path: 'test-results/webkit-lesson.png' })
  await p.locator('#tr-voice').selectOption('silent')
  assert(await p.locator('#track-audio').evaluate((a) => a.paused))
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
  assert.equal(await menu.inputValue(), 'silent')
  await p.reload()
  assert.equal(await menu.inputValue(), 'silent')
  await button('voice').tap()
  assert.equal(await menu.inputValue(), 'male')
  assert.deepEqual(errors, [])
  console.log('WebKit completed the touch guide, calibration, arm job and industry lesson.')
  assert(
    first.playing && first.t > 0 && seek.playing && seek.t >= 740,
    'Recording playback or seeking failed',
  )
} finally {
  await browser.close()
}
