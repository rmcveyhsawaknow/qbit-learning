import { expect, test } from 'vitest'
import { Clock, duration } from '../src/lesson/clock'
import { chapters, beats, atTime } from '../src/lesson/script'
import { concepts, findConcept, intersect, search } from '../src/lesson/manifest'
import { authored, snapshot } from '../src/lesson/state'
import { sources } from '../src/view/references'
test('half-open intersections', () => {
  expect(intersect([[0, 4]], [[4, 9]])).toEqual([])
  expect(intersect([[1, 7]], [[2, 3]])).toEqual([[2, 3]])
  expect(intersect([[1, 7]], [[8, 10]])).toEqual([])
  expect(
    intersect(
      [
        [2, 4],
        [7, 20],
      ],
      [
        [1, 3],
        [8, 11],
      ],
    ),
  ).toEqual([
    [2, 3],
    [8, 11],
  ])
  expect(intersect(findConcept('phase').spans, findConcept('measurement').spans)).toEqual([
    [320, 345],
    [730, 755],
  ])
  expect(intersect(findConcept('mechanics').spans, findConcept('manufacturing').spans)).toContainEqual([
    870, 935,
  ])
})
test('contiguous sixteenth minute and resolved links', () => {
  expect(duration).toBe(960)
  expect(chapters.map((c) => c.start)).toEqual([
    0, 45, 100, 160, 225, 300, 390, 455, 505, 560, 635, 710, 795, 870, 935,
  ])
  expect(new Set(beats.map((b) => b.id)).size).toBe(beats.length)
  beats.forEach((b, j) => {
    expect((beats[j + 1]?.at ?? duration) - b.at).toBeGreaterThan(0)
    expect(b.text.length).toBeGreaterThan(10)
    expect(sources[b.code]?.body).toBeTruthy()
    expect(chapters.find((c) => c.id === b.chapter)).toBeDefined()
    expect(b.camera).toBeGreaterThan(0)
  })
  concepts.forEach((c) => {
    expect(c.spans.length).toBeGreaterThanOrEqual(2)
    c.needs.forEach((k) => expect(findConcept(k)).toBeDefined())
    c.returns.forEach(({ at, end, beat }) => {
      expect(at).toBeLessThan(end)
      expect(end).toBeLessThanOrEqual(duration)
      expect(atTime(at).id).toBe(beat)
    })
  })
  for (let j = 0; j <= 960; j++) expect(atTime(j).chapter).toBe(chapters.findLast((c) => c.start <= j)?.id)
})
test('aliases and equations', () => {
  for (const s of [
    '|ψ⟩',
    'qbit',
    'superposition',
    'phase',
    'cancellation',
    'H',
    'entanglement',
    'Born rule',
    'measurement',
    'FEM',
    'FEA',
    'slope',
    'stress',
    'FDM',
    'FFF',
    'layer height',
    'tolerance',
    'cos²(φ/2)',
    'one over square root of two',
  ])
    expect(search(s).length, s).toBeGreaterThan(0)
  expect(search('H')[0].id).toBe('h')
})
test('same snapshots by play, reverse seek and direct seek', () => {
  const clock = new Clock()
  clock.play(0)
  for (const t of [3, 20, 26, 135, 330, 740, 780, 849, 910, 960]) {
    expect(clock.tick(t * 1000)).toBe(t)
    const a = snapshot(authored(t))
    const second = new Clock()
    second.seek(950)
    second.seek(t)
    const b = snapshot(authored(second.t))
    expect(a.i).toEqual(b.i)
    expect(a.q).toEqual(b.q)
    expect(a.beam.tip).toBe(b.beam.tip)
  }
  expect(clock.playing).toBe(false)
  clock.play(0)
  clock.setRate(4, 1000)
  clock.pause(2000)
  expect(clock.tick(8000)).toBe(5)
})
