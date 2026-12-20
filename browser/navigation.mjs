import { chromium } from '@playwright/test'
import { existsSync } from 'node:fs'
import assert from 'node:assert/strict'
const browser = await chromium.launch({
  executablePath:
    process.env.CHROMIUM_PATH || (existsSync('/usr/bin/chromium') ? '/usr/bin/chromium' : undefined),
  args: ['--enable-unsafe-swiftshader'],
})
try {
  const p = await browser.newPage({ viewport: { width: 1280, height: 800 } })
  const errors = []
  p.on('pageerror', (e) => errors.push(e.message))
  await p.goto('http://127.0.0.1:5173')
  await p.waitForSelector('#stage.webgl', { timeout: 60000 })
  const click = (id) =>
    p
      .locator('[data-do="' + id + '"]')
      .first()
      .click()
  await p.keyboard.press('Tab')
  assert(await p.evaluate(() => !!document.querySelector(':focus-visible')))
  await p.keyboard.press('/')
  await p.locator('#results .row[data-time="730"]').click()
  assert.equal(await p.locator('#elapsed').innerText(), '12:10')
  await click('explore')
  await click('sign')
  assert.match(await p.locator('#labels').innerText(), /1\/26/)
  await click('sign')
  assert.match(await p.locator('#labels').innerText(), /25\/26/)
  await p.keyboard.press('Escape')
  await p.locator('#timeline').fill('534')
  await p.goto('http://127.0.0.1:5173')
  await p.reload()
  await p.waitForSelector('[data-do="resume"]', { timeout: 20000 })
  assert.match(await p.locator('#resume').innerText(), /08:54/)
  await click('resume')
  await click('play')
  assert(+(await p.locator('#timeline').inputValue()) >= 534)
  await click('full')
  await p.waitForFunction(() => !!document.fullscreenElement)
  await click('full')
  await p.waitForFunction(() => !document.fullscreenElement)
  await click('index')
  await click('restart')
  await click('play')
  assert(+(await p.locator('#timeline').inputValue()) < 8)
  assert.deepEqual(errors, [])
  console.log('Keyboard focus, transcript jump, two signs, resume, fullscreen and restart passed.')
} finally {
  await browser.close()
}
