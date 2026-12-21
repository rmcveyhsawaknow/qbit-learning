import { afterEach, beforeEach, expect, test, vi } from 'vitest'
import { Clock } from '../src/lesson/clock'
import { Soundtrack } from '../src/lesson/sound'

// Drive the browser's decoded position independently of requestAnimationFrame.
// A slow decoder should never receive a corrective seek in mid-sentence.
function player() {
  let position = 0
  const seeks: number[] = []
  const media = {
    play: vi.fn(async () => {}),
    pause: vi.fn(),
    setAttribute: vi.fn(),
    readyState: 4,
    duration: 960,
    ended: false,
    onloadedmetadata: null as (() => void) | null,
    ondurationchange: null as (() => void) | null,
    seeking: false,
    seekable: { length: 1, end: () => 960 },
    get currentTime() {
      return position
    },
    set currentTime(t: number) {
      seeks.push(t)
      position = t
    },
  }
  vi.stubGlobal('document', { createElement: () => media, body: { append() {} } })
  const sound = new Soundtrack(() => {})
  const clock = new Clock()
  clock.play()
  function advance(ms: number, audio: number) {
    vi.advanceTimersByTime(ms)
    position = audio
    sound.advance(clock)
  }
  return { media, sound, clock, advance, seeks }
}

beforeEach(() => {
  vi.useFakeTimers()
  vi.stubGlobal('window', {})
})
afterEach(() => {
  vi.useRealTimers()
  vi.unstubAllGlobals()
})

test('a late, stalled or rounded audio clock drives captions without chopping up the recording', () => {
  const { media, sound, clock, advance, seeks } = player()
  sound.tick(0, 1)
  for (const [ms, position, expected] of [
    [900, 0, 0],
    [500, 0.4, 0.4],
    [1800, 0.4, 0.4],
    [500, 0.39, 0.4],
    [2600, 3, 3],
    [5300, 8.3, 8.3],
  ]) {
    advance(ms, position)
    sound.tick(clock.t, 1)
    expect(clock.t).toBeCloseTo(expected)
  }
  expect(seeks).toEqual([])
  expect(media.play).toHaveBeenCalledTimes(1)
  // With a permanent stall, captions continue from the last word heard.
  advance(8100, 8.3)
  expect(sound.status(1)).toContain('captions')
  advance(1000, 8.3)
  expect(clock.t).toBeCloseTo(9.3)
  sound.reset()
  sound.tick(clock.t, 1)
  expect(seeks).toHaveLength(1)
  expect(seeks[0]).toBeCloseTo(9.3)
})

test('seeks at real edits in an industry lesson and plays through contiguous captions', () => {
  const { media, sound, clock, advance, seeks } = player()
  sound.use('lessons')
  const line = (at: number, audio: number) => ({ at, audio, end: at + 6, text: 'Test' })
  sound.tick(0, 1, line(0, 400))
  advance(6400, 406.05)
  expect(clock.t).toBeCloseTo(6.05)
  sound.tick(clock.t, 1, line(6, 30))
  advance(6400, 36.1)
  expect(clock.t).toBeCloseTo(12.1)
  sound.tick(clock.t, 1, line(12, 36))
  expect(seeks).toHaveLength(2)
  expect(seeks[1]).toBeCloseTo(30.05)
  expect(media.play).toHaveBeenCalledTimes(1)
})

test('late failures after changing voices cannot silence the new recording', async () => {
  const { media, sound } = player()
  media.play.mockRejectedValueOnce(new DOMException('Blocked', 'NotAllowedError'))
  sound.tick(0, 1)
  sound.choose('male')
  sound.tick(0, 1)
  await Promise.resolve()
  expect(sound.status(1)).toBe('')
  expect(media.play).toHaveBeenCalledTimes(2)
})

test('a temporary zero duration on WebKit cannot end the film or discard a deep link', () => {
  const { media, sound, clock, advance, seeks } = player()
  media.duration = 0
  media.ended = true
  clock.seek(740)
  sound.tick(740, 1)
  media.onloadedmetadata?.()
  advance(200, 0.01)
  expect(clock.t).toBe(740)
  expect(clock.playing).toBe(true)
  expect(seeks).toEqual([])
  media.duration = 960
  media.ondurationchange?.()
  expect(seeks).toEqual([740])
  advance(300, 740.3)
  expect(clock.t).toBeCloseTo(740.3)
})
