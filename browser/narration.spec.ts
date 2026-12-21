import { test, expect } from '@playwright/test'
import { cues } from '../src/tracks/catalog'

test('a cold tap plays in the gesture, even with a slow non-range MP3 response', async ({ page }) => {
  await page.addInitScript(() => {
    const play = HTMLMediaElement.prototype.play
    let inClick = false
    document.addEventListener(
      'click',
      () => {
        inClick = true
      },
      true,
    )
    window.addEventListener('click', () => {
      inClick = false
    })
    HTMLMediaElement.prototype.play = function () {
      this.dataset.firstPlay ??= inClick ? 'gesture' : 'late'
      return play.call(this)
    }
  })
  const files: string[] = []
  await page.route('**/*.mp3', async (route) => {
    files.push(route.request().url())
    await new Promise((resolve) => setTimeout(resolve, 500))
    const file = route.request().url().includes('male') ? 'narration-male' : 'narration'
    await route.fulfill({ path: 'src/assets/' + file + '.mp3', contentType: 'audio/mpeg' })
  })
  await page.goto('/#t=730')
  const audio = page.locator('#narration')
  await page.locator('[data-do=play]').click()
  await expect(audio).toHaveAttribute('data-first-play', 'gesture')
  await expect
    .poll(() => audio.evaluate((a: HTMLAudioElement) => a.currentTime), { timeout: 15000 })
    .toBeGreaterThan(730.1)
  expect(files.length).toBeGreaterThan(0)
  expect(files.every((url) => url.includes('narration') && !url.includes('male'))).toBe(true)
  expect(Number(await page.locator('#timeline').inputValue())).toBeGreaterThanOrEqual(730)
  const previous = await audio.evaluateHandle((a: HTMLAudioElement) => ({ url: a.currentSrc }))
  await page.locator('#voice-choice').selectOption('male')
  await page.waitForFunction((src) => {
    const a = document.querySelector('audio')!
    return a.currentSrc !== src.url && !a.paused && !a.seeking && a.currentTime > 730
  }, previous)
  await previous.dispose()
  expect(files.filter((url) => url.includes('male'))).toHaveLength(1)
})

test('the same voice follows the film, lessons, and lab, including reload and unmute', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 690 })
  await page.addInitScript(() => Object.defineProperty(window, 'speechSynthesis', { value: undefined }))
  await page.goto('/#t=50')
  const menu = page.locator('#voice-choice')
  const tr = page.locator('#tr-voice')
  const audio = page.locator('audio')
  await expect(menu.locator('option')).toHaveText([
    'Calm female',
    'Calm male',
    'System voice',
    'Captions only',
  ])
  await menu.selectOption('male')
  await page.locator('[data-do=play]').click()
  const at = (start: number) =>
    expect
      .poll(
        () =>
          audio.evaluate((a: HTMLAudioElement) =>
            a.readyState >= 2 && !a.paused && !a.seeking ? a.currentTime : 0,
          ),
        { timeout: 15000 },
      )
      .toBeGreaterThan(start)
  await at(50.05)
  await expect(audio).toHaveAttribute('src', /narration-male/)
  await page.locator('[data-do=tracks]').click()
  await expect(tr).toHaveValue('male')
  await page.locator('[data-tr=foundation]').click()
  await page.locator('[data-tr=open-basics]').click()
  await at(0.1)
  await expect(audio).toHaveAttribute('src', /tracks-male/)
  await page.locator('#tr-time').fill('10')
  await at(cues('basics')[0].audio + 10)
  await tr.selectOption('studio')
  await at(10)
  await expect(audio).toHaveAttribute('src', /tracks-[^-]+\.mp3$/)
  await expect(audio).toHaveCount(1)
  await tr.selectOption('device')
  await expect(audio).toHaveJSProperty('paused', true)
  await expect(page.locator('.tr-status')).toContainText('No local voice')
  await page.locator('[data-tr=close]').click()
  await expect(menu).toHaveValue('device')
  await page.locator('[data-do=workshop]').first().click()
  await expect(page.locator('#lab-voice')).toHaveValue('device')
  await page.locator('#lab-voice').selectOption('male')
  await page.locator('[data-action=close]').click()
  await expect(menu).toHaveValue('male')
  await page.locator('[data-do=cc]').click()
  await expect(page.locator('#caption')).toBeEmpty()
  await page.locator('[data-do=voice]').click()
  await expect(menu).toHaveValue('silent')
  await expect(page.locator('#caption')).not.toBeEmpty()
  await expect(page.locator('[data-do=cc]')).toBeDisabled()
  await page.reload()
  await expect(menu).toHaveValue('silent')
  await page.keyboard.press('m')
  await expect(menu).toHaveValue('male')
})

test('a blocked tap falls back to captions and the next play retries audio', async ({ page }) => {
  await page.addInitScript(() => {
    const play = HTMLMediaElement.prototype.play
    HTMLMediaElement.prototype.play = function () {
      HTMLMediaElement.prototype.play = play
      return Promise.reject(new DOMException('Denied', 'NotAllowedError'))
    }
  })
  await page.goto('/')
  const play = page.locator('[data-do=play]')
  await page.locator('[data-do=cc]').click()
  await play.click()
  await expect(page.locator('#sound-status')).toContainText('Pause and tap Play')
  await expect(page.locator('#caption')).not.toBeEmpty()
  await play.click()
  await play.click()
  await expect(page.locator('#sound-status')).toBeEmpty()
  await expect
    .poll(() => page.locator('audio').evaluate((a: HTMLAudioElement) => a.currentTime))
    .toBeGreaterThan(0.05)
})
