import { chromium } from '@playwright/test'
import { existsSync, readFileSync } from 'node:fs'
import assert from 'node:assert/strict'
const browser = await chromium.launch({
  executablePath:
    process.env.CHROMIUM_PATH || (existsSync('/usr/bin/chromium') ? '/usr/bin/chromium' : undefined),
  args: ['--enable-unsafe-swiftshader'],
})
try {
  const p = await browser.newPage({ viewport: { width: 1440, height: 900 }, offline: true })
  const issues = []
  p.on('pageerror', (e) => issues.push(e.message))
  p.on('console', (m) => {
    if (m.type() === 'error') issues.push(m.text())
  })
  p.on('request', (r) => {
    if (r.url().startsWith('http')) issues.push('Network request: ' + r.url())
  })
  // Test the exact HTML payload without a server or access to the filesystem from Chrome.
  await p.setContent(readFileSync(new URL('../offline/from-qubit-to-part.html', import.meta.url), 'utf8'), {
    timeout: 90000,
  })
  await p.waitForSelector('#stage.webgl')
  await p.evaluate(() => document.fonts.ready)
  await p.screenshot({ path: 'offline/opening.png' })
  await p.locator('footer [data-resource=usage]').click()
  assert.match(await p.locator('#topic-usage').innerText(), /does not record activity/)
  assert.match(await p.locator('#topic-usage a').getAttribute('href'), /qbit-learning\/#usage$/)
  await p.locator('#support nav [data-topic=help]').click()
  await p.locator('#topic-help summary').first().click()
  assert(await p.isVisible('#topic-help details[open] p'))
  await p.locator('#close-support').click()
  await p.getByRole('button', { name: 'Play', exact: true }).click()
  await p.waitForFunction(() => document.querySelector('#narration').currentTime > 0.15)
  await p.locator('#voice-choice').selectOption('male')
  await p.waitForFunction(() => {
    const a = document.querySelector('#narration')
    return a.readyState >= 2 && !a.paused && !a.seeking && a.currentTime > 0.5
  })
  await p.getByRole('button', { name: 'Pause', exact: true }).click()
  const timeline = p.locator('#timeline')
  assert(Number(await timeline.inputValue()) > 0)
  for (const s of [330, 410, 730, 780, 910, 960]) {
    await timeline.fill(String(s))
    await timeline.blur()
    await p.evaluate(() => document.fonts.ready)
    assert((await p.locator('#labels').innerText()).length > 0)
    if (s === 410) assert(await p.locator('#labels .katex').count())
    if ([730, 960].includes(s)) await p.screenshot({ path: 'offline/frame-' + s + '.png' })
  }
  assert.match(await p.locator('#labels').innerText(), /31 layers/)
  await p.locator('[data-do="workshop"]').first().click()
  const action = async (id) =>
    p
      .locator('[data-action="' + id + '"]')
      .last()
      .click()
  for (const slot of [0, 1, 0, 1, 1, 0]) await action('fit-' + slot)
  await p.screenshot({ path: 'offline/photon-lab.png' })
  await action('go-1')
  await p.locator('#opt-trim').selectOption('-30')
  await action('calibrate')
  await action('go-2')
  await p.locator('#opt-layers').selectOption('31')
  await action('run')
  assert.match(await p.locator('#workshop').innerText(), /1.101414 mm/)
  await action('close')
  await p.locator('[data-do=tracks]').click()
  await p.locator('[data-tr=industry]').click()
  await p.locator('[data-tr=open-banking]').click()
  await p.waitForFunction(() => {
    const a = document.querySelector('#track-audio')
    return a.readyState >= 2 && !a.paused && a.currentTime > 0
  })
  assert.equal(await p.locator('#tr-voice').inputValue(), 'male')
  await p.locator('#tr-voice').selectOption('studio')
  await p.waitForFunction(() => {
    const a = document.querySelector('#track-audio')
    return a.readyState >= 2 && !a.paused && !a.seeking && a.currentTime > 0
  })
  await p.locator('#tr-input').fill('5')
  assert.match(await p.locator('.tr-numbers').innerText(), /\$600 average/)
  await p.locator('[data-tr=close]').click()
  assert.deepEqual(issues, [])
  console.log(
    'Offline HTML rendered with WebGL2, audio, fonts, math, learning tracks and the photon lab. No network requests or browser errors.',
  )
} finally {
  await browser.close()
}
