import { test, expect, type Page } from '@playwright/test'
import { beats } from '../src/lesson/script'
const errors: string[] = []
test.beforeEach(async ({ page }) => {
  errors.length = 0
  page.on('pageerror', (e) => errors.push(e.message))
  page.on('console', (msg) => {
    if (msg.type() === 'error') errors.push(msg.text())
  })
})
test.afterEach(() => expect(errors).toEqual([]))
const open = async (page: Page, t = 0) => {
  await page.goto('/#t=' + t)
  await page.waitForSelector('#stage.webgl')
  await page.evaluate(() => document.fonts.ready)
}
const seek = (p: Page, t: number) => p.locator('#timeline').fill(String(t))
const click = (p: Page, id: string) =>
  p
    .locator('[data-do="' + id + '"]')
    .first()
    .click()
const snapshot = (p: Page) =>
  p.evaluate(() => ['h1', '#caption', '#labels', 'canvas'].map((q) => document.querySelector(q)!.outerHTML))
test('one Play through the entire WebGL film with deterministic seeks', async ({ page }) => {
  await page.clock.install({ time: new Date('2026-02-01T12:00:00Z') })
  await page.clock.pauseAt(new Date('2026-02-01T12:01:00Z'))
  await open(page)
  const checks = [135, 330, 740, 780, 843, 910, 960]
  const frames = new Map<number, string[]>()
  await page.locator('[data-do=play]').dispatchEvent('click')
  let t = 0
  for (const s of [...new Set([...beats.map((b) => b.at), ...checks])].sort((a, b) => a - b)) {
    if (s > 0) await page.clock.fastForward((s - t) * 1000)
    t = s
    const actual = await page.locator('#timeline').inputValue()
    expect(+actual, 'clock at ' + t).toBeCloseTo(t, 1)
    if (checks.includes(t)) frames.set(t, await snapshot(page))
    expect(await page.locator('#labels').innerHTML()).not.toBe('')
  }
  await expect(page.locator('#labels')).toContainText('31 layers')
  await expect(page.locator('#finish')).toContainText('Replay')
  for (const s of checks.reverse()) {
    await seek(page, s)
    const actual = await snapshot(page)
    expect(actual.map((a) => a.length)).toEqual(frames.get(s)!.map((a) => a.length))
    expect(actual).toEqual(frames.get(s))
  }
})
test('keyboard, transport, normal time, Explore and seeded repetitions', async ({ page }) => {
  await open(page, 345)
  await page.keyboard.press('Space')
  await page.waitForTimeout(850)
  await click(page, 'play')
  expect(+(await page.locator('#timeline').inputValue())).toBeGreaterThan(345)
  await page.keyboard.press('ArrowRight')
  expect(+(await page.locator('#timeline').inputValue())).toBeGreaterThan(355)
  for (const n of [0.5, 0.75, 1, 1.25, 1.5, 2, 4])
    await page.locator('.speed select').selectOption(String(n))
  await page.locator('.speed select').selectOption('1')
  await seek(page, 345)
  const before = await snapshot(page)
  await click(page, 'explore')
  await page.getByLabel('Relative phase φ').fill('180')
  await expect(page.locator('#stats')).toContainText('1 → 100%')
  await click(page, 'once')
  await click(page, 'again-state')
  await expect(page.locator('#stats')).toContainText('Observed 1 · measured 2')
  await click(page, 'shots-16')
  await click(page, 'repeat')
  await expect(page.locator('#stats')).toContainText('0 / 16')
  await click(page, 'ignored')
  await expect(page.locator('#stats')).toContainText('50%')
  await click(page, 'math')
  await expect(page.locator('.katex').first()).toBeVisible()
  await click(page, 'code')
  await expect(page.locator('pre').first()).toContainText('function paths')
  await click(page, 'return')
  await click(page, 'play')
  await seek(page, 345)
  expect(await snapshot(page)).toEqual(before)
  await click(page, 'next')
  await expect(page.locator('h1')).toHaveText('From a gate to code')
  await click(page, 'prev')
  await expect(page.locator('#elapsed')).toHaveText('05:00')
  await click(page, 'cc')
  await click(page, 'voice')
  await click(page, 'help')
  await expect(page.locator('aside')).toContainText('Space')
  await page.keyboard.press('Escape')
  await expect(page.locator('aside')).toBeHidden()
})
test('search, overlap, history and restored fragment', async ({ page }) => {
  await open(page)
  await page.keyboard.press('/')
  await page.getByRole('searchbox').fill('qbit')
  await page.locator('#results .row').first().click()
  await expect(page.locator('#elapsed')).toHaveText('01:40')
  await page.goBack()
  await expect(page.locator('#elapsed')).toHaveText('00:00')
  await click(page, 'index')
  await click(page, 'Overlap')
  await page.locator('.row[data-time="320"]').first().click()
  await expect(page.locator('#elapsed')).toHaveText('05:20')
  await page.locator('.row[data-time="730"]').first().click()
  await expect(page.locator('#elapsed')).toHaveText('12:10')
  await page.locator('#zoom').selectOption('4')
  await page.locator('#concept-a').selectOption('mechanics')
  await page.locator('#concept-b').selectOption('manufacturing')
  await expect(page.locator('aside')).toContainText('14:30')
  await click(page, 'Search')
  await page.getByRole('searchbox').fill('cancellation')
  await page.locator('[data-time="730"]').first().click()
  await expect(page).toHaveURL(/#t=730&concept=interference/)
  await page.reload()
  await expect(page.locator('#elapsed')).toHaveText('12:10')
  await expect(page.locator('#labels')).toContainText('25/26')
})
test('arm controls, ranking, export and sampling', async ({ page }) => {
  await open(page, 910)
  await click(page, 'explore')
  await page.locator('#ranking [data-layer="30"]').dispatchEvent('click')
  await expect(page.locator('#stats')).toContainText('1.1574074')
  await click(page, 'pin')
  await click(page, 's-0.5')
  await expect(page.locator('table')).toContainText('Pinned')
  await click(page, 'finite-64')
  await expect(page.locator('#sampled')).toContainText('64 shots')
  await page.getByLabel('Measured drop (mm)').fill('0.359')
  await expect(page.locator('#stats')).toContainText('Measured − predicted')
  await page.getByLabel('Force', { exact: true }).fill('0')
  await expect(page.locator('#stats')).toContainText('fit unnecessary')
  const download = page.waitForEvent('download')
  await click(page, 'export')
  const file = await download
  expect(file.suggestedFilename()).toMatch(/json$/)
  await click(page, 'reset')
  await expect(page.locator('#stats')).toContainText((250 / 6.2 ** 3).toFixed(7))
})
test('phone, reduced motion, no narration and SVG fallback', async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 812 })
  await page.emulateMedia({ reducedMotion: 'reduce', contrast: 'more' })
  await page.addInitScript(() => {
    Object.defineProperty(window, 'speechSynthesis', { value: undefined })
    const get = HTMLCanvasElement.prototype.getContext
    HTMLCanvasElement.prototype.getContext = function (this: HTMLCanvasElement, ...args: any[]) {
      return args[0] === 'webgl2' ? null : Reflect.apply(get, this, args)
    } as typeof get
  })
  await page.goto('/')
  await expect(page.locator('#stage')).toHaveClass(/fallback/)
  await page.locator('#voice-choice').selectOption('device')
  await expect(page.locator('#sound-status')).toContainText('No local voice')
  for (const t of [0, 330, 533, 740, 774, 910, 960]) {
    await seek(page, t)
    await expect(page.locator('#labels svg').first()).toBeVisible()
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(375)
  }
  await click(page, 'math')
  await expect(page.locator('aside')).toContainText('Flat print')
})
test('context restoration and phone WebGL checkpoints', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 })
  await open(page)
  const stage = page.locator('#stage')
  await expect(stage).toHaveClass(/webgl/)
  const lose = await page.evaluate(() => {
    const gl = document.querySelector('canvas')!.getContext('webgl2')!
    const ext = gl.getExtension('WEBGL_lose_context')
    if (ext) {
      Object.assign(window, { restore: () => ext.restoreContext() })
      ext.loseContext()
      return true
    }
    return false
  })
  expect(lose).toBeTruthy()
  await expect(stage).toHaveClass(/fallback/)
  await page.evaluate(() => (window as unknown as { restore: () => void }).restore())
  await expect(stage).toHaveClass(/webgl/)
  await click(page, 'compact')
  for (const t of [0, 225, 330, 475, 505, 652, 740, 780, 840, 910, 960]) {
    await seek(page, t)
    await expect(page.locator('#stage.webgl canvas')).toBeVisible()
    const clipped = await page.evaluate(() =>
      Array.from(document.querySelectorAll<HTMLElement>('#labels .place'))
        .filter((el) => {
          const b = el.getBoundingClientRect()
          return (
            b.left < -2 ||
            b.right > innerWidth + 2 ||
            b.top < document.querySelector('h1')!.getBoundingClientRect().bottom - 4 ||
            b.bottom > document.querySelector('footer')!.getBoundingClientRect().top + 1
          )
        })
        .map((el) => el.className),
    )
    expect.soft(clipped, 'clipped at ' + t).toEqual([])
  }
  await click(page, 'index')
  await click(page, 'Overlap')
  await expect(page.locator('#over-time')).toBeVisible()
  await click(page, 'code')
  await expect(page.locator('pre').first()).toBeVisible()
})

test('recorded narration follows playback without an installed voice', async ({ page }) => {
  await page.addInitScript(() => Object.defineProperty(window, 'speechSynthesis', { value: undefined }))
  await open(page)
  const audio = page.locator('#narration')
  await expect(page.locator('#voice-choice')).toHaveValue('studio')
  await click(page, 'play')
  await expect.poll(() => audio.evaluate((a: HTMLAudioElement) => a.currentTime)).toBeGreaterThan(0.1)
  await seek(page, 730)
  await expect
    .poll(() => audio.evaluate((a: HTMLAudioElement) => a.currentTime))
    .toBeGreaterThanOrEqual(730)
  await page.locator('.speed select').selectOption('1.5')
  await expect(audio).toHaveJSProperty('playbackRate', 1.5)
  await page.locator('.speed select').selectOption('4')
  await expect(audio).toHaveJSProperty('paused', true)
  await expect(page.locator('#sound-status')).toContainText('captions only')
  await page.locator('#voice-choice').selectOption('silent')
  await expect(page.locator('#caption')).not.toBeEmpty()
  await page.reload()
  await expect(page.locator('#voice-choice')).toHaveValue('silent')
})

test('guided playback pauses for a check and returns to hands-free mode', async ({ page }) => {
  await page.clock.install({ time: new Date('2026-02-01T12:00:00Z') })
  await page.clock.pauseAt(new Date('2026-02-01T12:01:00Z'))
  await page.setViewportSize({ width: 375, height: 812 })
  await open(page, 43)
  const tap = (id: string) =>
    page
      .locator('[data-do="' + id + '"]')
      .first()
      .dispatchEvent('click')
  await page.keyboard.press('g')
  await page.locator('#auto-check').dispatchEvent('click')
  await tap('guide-resume')
  await page.clock.fastForward(2300)
  await expect(page.locator('.guide legend')).toHaveText('Quick check')
  await expect(page.locator('#elapsed')).toHaveText('00:44')
  await tap('answer-0')
  await expect(page.locator('#explanation')).toContainText('Try another answer')
  await tap('retry')
  await tap('answer-1')
  await expect(page.locator('.guide')).toContainText('1 of 15 correct')
  await tap('guide-try')
  await expect(page.locator('.guide-task')).toBeVisible()
  await tap('mode-pure')
  await tap('guide')
  await tap('guide-next')
  await page.clock.fastForward(55000)
  await expect(page.locator('.guide h3').first()).toContainText('A bit')
  await page.locator('#auto-check').dispatchEvent('click')
  await page.keyboard.press('Escape')
  await tap('play')
  await page.clock.fastForward(61000)
  await expect(page.locator('#elapsed')).toHaveText('02:41')
  await page.reload()
  await tap('guide')
  await expect(page.locator('.guide')).toContainText('1 of 15 correct')
  await tap('guide-clear')
  await expect(page.locator('.guide')).toContainText('0 of 15 correct')
})
