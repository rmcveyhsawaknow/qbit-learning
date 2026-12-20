import { test, expect } from 'vitest'
import { stations, equipment } from '../src/lab/bench'
import { calibrate, defaultJob, runJob } from '../src/lab/job'
import { base } from '../src/math/beam'
import { hybrid, sampled } from '../src/math/solver'
const kit: number[] = stations.map((s) => s.correct)
const job = defaultJob()
test('assembly and calibration prevent incompatible jobs', () => {
  for (let i = 0; i < kit.length; i++) {
    const wrong = kit.slice()
    wrong[i] = 1 - wrong[i]
    expect(() => equipment(wrong)).toThrow()
  }
  expect(() => runJob(kit, 0, job)).toThrow(/Calibrate/)
  expect(() => runJob(kit, -30, { ...job, shots: 0 })).toThrow()
  expect(calibrate(kit, 0).suggested).toBe(-30)
  for (let t = -90; t <= 90; t += 15) expect(calibrate(kit, t).pass).toBe(t === -30)
})
test('one optical rail tests both settings on freshly prepared photons', () => {
  const phase = { ...job, task: 'phase' as const }
  const plus = runJob(kit, -30, { ...phase, phase: 0 }),
    minus = runJob(kit, -30, phase)
  expect(plus.z?.exact[0]).toBeCloseTo(0.5)
  expect(minus.z?.exact[0]).toBeCloseTo(0.5)
  expect(plus.x?.counts).toEqual([512, 0])
  expect(minus.x?.counts).toEqual([0, 512])
  expect(minus.shotsUsed).toBe(1024)
})
test('the arm lab agrees with the independent film readout and preserves the sign experiment', () => {
  const pos = runJob(kit, -30, job),
    neg = runJob(kit, -30, { ...job, sign: -1 })
  expect(pos.x?.exact[0]).toBeCloseTo(25 / 26)
  expect(neg.x?.exact[0]).toBeCloseTo(1 / 26)
  expect(neg.z?.exact[0]).toBeCloseTo(4 / 13)
  expect(pos.engineering!.estimate!.residual).toBeLessThan(neg.engineering!.estimate!.residual)
  expect(pos.engineering!.lightest?.n).toBe(31)
  expect(pos.engineering!.selected.thin).toBeCloseTo(1.217262, 6)
  expect(runJob(kit, -30, { ...job, basis: 'Z' }).engineering!.estimate).toBeNull()
  for (const position of [0.25, 0.5, 0.75, 1]) {
    const settings = { ...job, position, layers: 25 },
      r = runJob(kit, -30, settings)
    const expected = sampled(hybrid({ ...base, s: position })!, job.shots, job.seed)
    expect(r.z?.counts).toEqual(expected.z)
    expect(r.x?.counts).toEqual(expected.x)
    expect(r.engineering!.estimate?.q).toEqual(expected.estimate?.q)
    expect(r).toEqual(runJob(kit, -30, settings))
  }
})
