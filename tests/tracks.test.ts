import { describe, it, expect } from 'vitest'
import { slots, energy, loss } from '../src/math/tracks'
import { cues, industries, lessons, topics, searchIndustry, subject } from '../src/tracks/catalog'
import { demonstrate, energyY } from '../src/tracks/experiments'
import { Clock } from '../src/lesson/clock'
import sentences from '../src/tracks/script.json'
import timings from '../src/tracks/times.json'
import { readFileSync } from 'node:fs'

describe('recorded learning tracks', () => {
  it('links every caption to a contiguous recording and every industry to a lesson', () => {
    let end = 0
    for (const key of Object.keys(sentences) as Array<keyof typeof sentences>) {
      expect(timings[key].length).toBe(sentences[key].length)
      for (const [start, duration] of timings[key]) {
        expect(start).toBeCloseTo(end, 6)
        expect(duration).toBeGreaterThan(1)
        end += duration
      }
    }
    // Constant-rate 64 kbps mono narration, including ID3 and MP3 padding.
    for (const suffix of ['', '-male']) {
      const recording = readFileSync('src/assets/tracks' + suffix + '.mp3')
      expect(Math.abs(recording.length / 8000 - end)).toBeLessThan(0.4)
    }
    expect(industries.length).toBe(32)
    for (const key of [...topics, ...industries]) {
      const lines = cues(key)
      expect(lines[0].start).toBe(0)
      expect(lines.length).toBe(subject(key) === key ? 5 : 7)
      const topic = lessons[subject(key)]
      for (const [i, line] of lines.entries()) {
        expect(line.start).toBe(i === 0 ? 0 : lines[i - 1].end)
        expect(line.end - line.start).toBeCloseTo(line.length, 6)
        const frame = demonstrate(key, line.step, 0.5, null)
        expect(frame.scene || frame.diagram).toBeTruthy()
        expect([frame.result, frame.caption, frame.meters, frame.diagram].join()).not.toMatch(
          /NaN|undefined|Infinity/,
        )
        expect(frame.value).toBeGreaterThanOrEqual(topic.values[0])
        expect(frame.value).toBeLessThanOrEqual(topic.values[1])
      }
    }
  })
  it('accepts field terms and keeps independent clocks bounded at each lesson end', () => {
    expect(searchIndustry('scanner')).toContain('health')
    expect(searchIndustry('Loan')).toContain('banking')
    expect(searchIndustry('ecommerce')).toContain('retail')
    expect(searchIndustry('loading dock')).toContain('logistics')
    const c = new Clock(6.3)
    c.play(0)
    c.setRate(2, 1000)
    c.tick(6000)
    expect(c.t).toBe(6.3)
    expect(c.playing).toBe(false)
    c.play(7000)
    expect(c.t).toBe(0)
  })
})
describe('practical circuits', () => {
  it('phase alone preserves bookings, the ideal mixer eliminates conflicts at 90°', () => {
    for (let angle = 0; angle <= 180; angle += 5) {
      for (const p of slots(angle, 0).p) expect(p).toBeCloseTo(0.25, 12)
      const r = slots(angle)
      expect(r.p.reduce((a, b) => a + b)).toBeCloseTo(1, 12)
      expect(r.separate).toBeCloseTo((1 + Math.sin((Math.PI * angle) / 180)) / 2, 12)
    }
    expect(slots(90).separate).toBeCloseTo(1, 12)
    expect(slots(0).separate).toBeCloseTo(0.5, 12)
  })
  it('measures signed energy and plots the minimum below higher points', () => {
    expect(energy(135).value).toBeCloseTo(-Math.SQRT2, 12)
    expect(energy(135).z).toBeCloseTo(energy(225).z, 12)
    expect(energy(225).value).toBeCloseTo(0, 12)
    expect(energyY(135)).toBeGreaterThan(energyY(225))
  })
  it('separates expected cost from deterministic finite shots', () => {
    expect(loss(0, 450).estimate).toBe(0)
    expect(loss(100, 450).estimate).toBe(450)
    expect(loss(5, 1200).exact).toBe(60)
    expect(loss(5, 1200)).toEqual(loss(5, 1200))
    expect(demonstrate('banking', 3, 1, null).result).toContain('$480')
  })
})
