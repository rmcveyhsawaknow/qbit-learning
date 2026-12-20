import { mkdirSync } from 'node:fs'
mkdirSync('test-results', { recursive: true })
import { chromium } from '@playwright/test'
const browser = await chromium.launch({
  executablePath: '/usr/bin/chromium',
  args: ['--enable-unsafe-swiftshader'],
})
const p = await browser.newPage()
p.on('pageerror', (e) => console.log(e))
p.on('console', (m) => {
  if (m.type() === 'error' || m.type() === 'warning') console.log(m.text().slice(0, 400))
})
await p.goto('http://127.0.0.1:5173')
await p.waitForSelector('#stage.webgl', { timeout: 20000 })
await p.evaluate(() => document.fonts.ready)
for (const arg of process.argv.slice(2)) {
  const [screen, t, action] = arg.split('-')
  const [width, height] =
    screen === 'p' ? [390, 844] : screen === 'm' ? [360, 690] : screen === 's' ? [1280, 720] : [1440, 900]
  await p.setViewportSize({ width, height })
  await p.keyboard.press('Escape')
  await p.locator('#timeline').fill(t)
  if (action)
    for (const k of action.split('_'))
      await p
        .locator('[data-do="' + k + '"]')
        .first()
        .click()
  await p.waitForTimeout(330)
  await p.screenshot({ path: 'test-results/' + arg + '.png' })
  console.log(arg)
}
await browser.close()
