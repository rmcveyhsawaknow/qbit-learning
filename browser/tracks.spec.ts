import { test, expect, type Page } from '@playwright/test'
import { cues, industries, topics } from '../src/tracks/catalog'

const tr = (page: Page, name: string) => page.locator('[data-tr="' + name + '"]').first()
const errors: string[] = []
test.beforeEach(async ({ page }) => {
  errors.length = 0
  page.on('pageerror', (e) => errors.push(e.message))
  page.on('console', (m) => {
    if (m.type() === 'error') errors.push(m.text())
  })
})
test.afterEach(() => expect(errors).toEqual([]))

test('open from film, watch an industry lesson across audio cuts and return to the exact frame', async ({
  page,
}) => {
  await page.goto('/#t=330')
  await page.waitForSelector('#stage.webgl')
  const film = await page.locator('#labels').innerText()
  await page.getByRole('button', { name: 'Choose a learning track' }).click()
  await tr(page, 'industry').click()
  await expect(page.locator('.tr-entry')).toHaveCount(industries.length)
  await page.getByRole('searchbox').fill('scanner')
  await expect(page.locator('.tr-entry')).toHaveCount(1)
  await tr(page, 'open-health').click()
  await expect(page.locator('.tr-caption')).toContainText('hospital')
  const parts = cues('health')
  const sound = page.locator('#track-audio')
  await expect
    .poll(() => sound.evaluate((a) => (a as HTMLAudioElement).duration))
    .toBeCloseTo(cues('research').at(-1)!.audio + cues('research').at(-1)!.length, 0)
  const within = async (i: number) => {
    await page.waitForFunction(
      ([a, b]) => {
        const el = document.querySelector<HTMLAudioElement>('#track-audio')!
        return !el.paused && !el.seeking && el.currentTime >= a && el.currentTime < b
      },
      [parts[i].audio, parts[i].audio + parts[i].length],
    )
  }
  await within(0)
  await page.locator('#tr-speed').selectOption('1.5')
  await page.locator('#tr-time').fill(String(parts[0].end - 0.35))
  await within(1)
  await expect(page.locator('.tr-caption')).toHaveText(parts[1].text)
  await page.locator('#tr-time').fill(String(parts[5].end - 0.35))
  await within(6)
  await tr(page, 'play').click()
  await expect.poll(() => sound.evaluate((a) => (a as HTMLAudioElement).paused)).toBe(true)
  await page.locator('#tr-input').fill('90')
  await expect(page.locator('.tr-numbers strong')).toHaveText('100%')
  await tr(page, 'wrong').click()
  await expect(page.locator('.tr-feedback')).toContainText('Try again')
  await tr(page, 'right').click()
  await expect(page.locator('.tr-feedback')).toContainText('Correct')
  await page.locator('.tr-code summary').click()
  await expect(page.locator('.tr-code code')).toContainText('function slots')
  await page.locator('.tr-transcript summary').click()
  await tr(page, 'cue-2').click()
  await expect(page.locator('.tr-caption')).toHaveText(parts[2].text)
  await tr(page, 'industry').click()
  await expect(page.locator('.tr-entry')).toContainText('Checked')
  await page.keyboard.press('Escape')
  await expect(page.locator('#tracks')).toBeHidden()
  await expect(page.locator('#timeline')).toHaveValue('330')
  expect(await page.locator('#labels').innerText()).toBe(film)
  await expect(page.locator('#stage.webgl canvas')).toBeVisible()
  await expect(page).toHaveURL(/#t=330$/)
})
test('phone chooser, three routes, restored deep link, all practical lessons and lab handoff', async ({
  page,
}) => {
  await page.setViewportSize({ width: 375, height: 812 })
  await page.goto('/#track=all')
  const fits = async () =>
    expect(await page.locator('#tracks').evaluate((d) => d.scrollWidth <= d.clientWidth + 1)).toBe(true)
  await fits()
  await tr(page, 'foundation').click()
  await tr(page, 'open-basics').click()
  await expect(page.locator('.tr-model canvas')).toBeVisible()
  await page.locator('#tr-input').fill('180')
  await expect(page.locator('.tr-meter').last()).toContainText('100%')
  await tr(page, 'home').click()
  await tr(page, 'use-case').click()
  for (const topic of topics.slice(1)) {
    await tr(page, 'open-' + topic).click()
    await tr(page, 'play').click()
    await fits()
    await tr(page, 'next').click()
    await expect(page.locator('.tr-caption')).toHaveText(cues(topic)[1].text)
    await tr(page, 'previous').click()
    await expect(page.locator('.tr-caption')).toHaveText(cues(topic)[0].text)
    await tr(page, 'use-case').click()
  }
  await tr(page, 'home').click()
  await tr(page, 'industry').click()
  await tr(page, 'open-manufacturing').click()
  await page.reload()
  await expect(page.locator('#tr-title')).toHaveText('Printed bracket')
  await expect(tr(page, 'play')).toHaveAccessibleName('Play lesson')
  await page.locator('#tr-input').fill('31')
  await expect(page.locator('.tr-numbers')).toContainText('1.101 mm')
  await fits()
  await tr(page, 'lab').click()
  await expect(page.locator('#workshop')).toBeVisible()
  await expect(page.locator('#tracks')).toBeHidden()
  const act = async (key: string) =>
    page
      .locator('#workshop [data-action="' + key + '"]')
      .last()
      .click()
  for (const i of [0, 1, 0, 1, 1, 0]) await act('fit-' + i)
  await act('go-1')
  await page.locator('#opt-trim').selectOption('-30')
  await act('calibrate')
  await act('go-2')
  await expect(page.locator('#opt-layers')).toHaveValue('31')
  await act('close')
  await page.keyboard.press('t')
  await tr(page, 'use-case').click()
  await tr(page, 'open-alignment').click()
  await page.locator('#tr-input').fill('37')
  await tr(page, 'lab').click()
  await expect(page.locator('#opt-phase')).toHaveValue('37')
  await act('close')
  await page.keyboard.press('t')
  await tr(page, 'foundation').click()
  await tr(page, 'film').click()
  await expect(page.locator('[data-do=play]')).toHaveAccessibleName('Pause')
})
test('a whole industry lesson can play hands-free with silent captions and replay', async ({ page }) => {
  await page.clock.install({ time: new Date('2026-02-01T12:00:00Z') })
  await page.clock.pauseAt(new Date('2026-02-01T12:01:00Z'))
  await page.addInitScript(() => localStorage.setItem('qubit-part.voice.v1', 'silent'))
  await page.goto('/#track=industry&lesson=banking')
  await tr(page, 'play').dispatchEvent('click')
  const lines = cues('banking')
  let t = 0
  for (const c of lines) {
    if (c.start > 0) await page.clock.fastForward(Math.round((c.start - t) * 1000))
    await expect(page.locator('.tr-caption')).toHaveText(c.text)
    t = c.start
  }
  await page.clock.fastForward(Math.round(lines.at(-1)!.length * 1000) + 100)
  await expect(tr(page, 'play')).toHaveAccessibleName('Replay lesson')
  await tr(page, 'play').dispatchEvent('click')
  await expect(page.locator('.tr-caption')).toHaveText(lines[0].text)
})
