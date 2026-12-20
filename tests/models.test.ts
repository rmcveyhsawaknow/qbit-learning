import { describe, test, expect } from 'vitest'
import {
  globalPhase,
  gate,
  H,
  Z,
  X,
  paths,
  probabilities as pr,
  prepare,
  odds,
  bloch,
  pair,
  mixed,
  inH,
  measure,
  repeat,
  fresh,
} from '../src/math/quantum'
import { assemble, base, direct, reference, shape, stress, sweep } from '../src/math/beam'
import { hybrid, recover, read, trial, sampled, direction } from '../src/math/solver'
const close = (a: number[], b: number[], places = 9) => {
  expect(a.length).toBe(b.length)
  a.forEach((v, i) => expect(v).toBeCloseTo(b[i], places))
}
describe('qubits', () => {
  test('norm, Bloch sphere, global phase and H²', () => {
    for (let i = 0; i < 40; i++) {
      const s = prepare(i / 13, i / 5)
      close([Math.hypot(...bloch(s)), pr(s).reduce((a, b) => a + b)], [1, 1])
      close(gate(gate(s, H), H).flat(), s.flat())
      close(bloch(globalPhase(s, i)), bloch(s))
      close(pr(gate(globalPhase(s, i), H)), pr(gate(s, H)))
    }
    close(pr(prepare(Math.PI / 3, 1)), [0.75, 0.25])
    close(pr(gate(fresh(), X)), [0, 1])
    close(pr(gate(gate(gate(fresh(), H), Z), H)), [0, 1])
  })
  test('paths and measurement', () => {
    for (const [i, p] of [1, 0.5, 0].entries()) {
      const phi = (i * Math.PI) / 2
      close(odds(paths(phi).before), [0.5, 0.5])
      close(odds(paths(phi).after), [p, 1 - p])
      close(odds(paths(phi, true).after), [0.5, 0.5])
    }
    close(odds(inH(mixed())), [0.5, 0.5])
    for (const r of [0.21, 0.8]) {
      const m = measure(gate(fresh(), H), r)
      expect(measure(m.state, 1 - r).value).toBe(m.value)
    }
    const make = () => paths(0).before
    const draws = (n: number) => repeat(make, n, 42, 1)
    expect(draws(256)).toEqual(draws(256))
    expect(draws(257)[0] - draws(256)[0]).toBeGreaterThanOrEqual(0)
    expect(draws(4096)[0]).toBeCloseTo(2048, -3)
  })
  test('joint bases and signed tips', () => {
    close(odds(pair(false, false)), [0.5, 0, 0, 0.5])
    close(odds(pair(true, false)), [0.5, 0, 0, 0.5])
    close(odds(pair(false, true)), [0.5, 0, 0, 0.5])
    close(odds(pair(true, true)), [0.25, 0.25, 0.25, 0.25])
    for (const sign of [1, -1]) {
      const s = trial(2 * Math.atan2(3 * sign, 2))
      close(pr(s), [4 / 13, 9 / 13])
      close(pr(gate(s, H)), sign === 1 ? [25 / 26, 1 / 26] : [1 / 26, 25 / 26])
    }
  })
})
describe('arm, condensation and independent hybrid', () => {
  test('units and nominal values', () => {
    const { I, peak, mass } = reference(base)
    close([I, peak, mass], [625 / 3, 3, 12.5])
    close(
      [0, 2.5, -2.5].map((z) => stress(base, 0, z)),
      [0, 3, -3],
    )
    close(direct(assemble(base)).slice(-2), [2, 0.03])
    close(hybrid(base)!.q, [2, 3])
    const half = { ...base, s: 0.5 }
    close(direct(assemble(half)).slice(-2), [0.625, 0.0075])
    close(hybrid(half)!.q, [0.625, 0.75])
    const z = { ...base, F: 0 }
    expect(hybrid(z)).toBeNull()
    close(direct(assemble(z)), Array(18).fill(0))
    expect(stress(z, 0, 1)).toBe(0)
    expect(() => hybrid({ ...base, E: NaN })).toThrow()
  })
  for (const s of [0.25, 0.5, 0.75, 1])
    test('load at ' + s, () => {
      for (const p of [
        { ...base, s },
        { ...base, s, h: 4, b: 16, L: 120, E: 1500, F: 4 },
        { ...base, s, h: 7, L: 90, b: 25, E: 3000, F: 0.1 },
      ]) {
        const { E, L, F, h } = p,
          { tip, slope, I } = reference(p)
        const sys = assemble(p),
          u = direct(sys),
          r = hybrid(p)!
        close(u.slice(0, 2), [0, 0])
        expect(sys.f[16 * s - 2]).toBe(F)
        close(u.slice(-2), [tip, slope])
        expect(r.residual).toBeLessThan(1e-6)
        expect(Math.abs(r.q[0] - tip)).toBeLessThan(1e-5)
        expect(r.evaluations).toBe(370)
        close(r.u, u, 7)
        close(
          r.system.A.flat(),
          [12, -6, -6, 4].map((x) => (x * E * I) / L ** 3),
          7,
        )
        close(r.system.d, [F * s * s * (3 - 2 * s), F * s * s * (s - 1)])
        for (let k = 0; k <= 32; k++) {
          const x = (L * k) / 32,
            q = shape(p, u, x)
          close([(E * q.curvature * h) / 2], [stress(p, x, h / 2)], 7)
          if (k % 4 === 0) close([q.w, q.slope], u.slice(k / 2, k / 2 + 2))
        }
      }
    })
  test('sign, scale and sampled fit', () => {
    const r = hybrid(base)!
    close(
      recover(
        r.system,
        r.best.v.map((v) => -v),
      ).q,
      r.q,
    )
    expect(recover(r.system, read(-r.best.angle).v).residual).toBeGreaterThan(0.1)
    expect(direction(0, 0)).toBeNull()
    expect(sampled(r, 512, 77)).toEqual(sampled(r, 512, 77))
    expect(sampled(r, 64, 12).estimate?.q).not.toEqual(r.q)
  })
  test('layer sweep and thresholds', () => {
    const { points, nominal, robust } = sweep(base)
    expect(nominal?.n).toBe(30)
    expect(robust?.n).toBe(31)
    close(
      [points[9].tip, points[10].tip, points[10].mass, points[10].thin, points[11].thin, points[11].mass],
      [1.281315, 1.157407, 15, 1.217262, 1.101414, 15.5],
      6,
    )
    expect(sweep({ ...base, target: 0.5 }).nominal).toBeUndefined()
  })
})
test('fixed position preserves direction and changes physical scale', () => {
  const h = hybrid(base)!
  for (const edit of [{ E: 1600 }, { F: 3 }, { h: 5.9 }]) {
    const other = hybrid({ ...base, ...edit })!
    close(h.best.v, other.best.v)
    expect(other.lambda).not.toBeCloseTo(h.lambda)
  }
  expect(h.best.v[0]).not.toBeCloseTo(hybrid({ ...base, s: 0.5 })!.best.v[0])
  const n = h.log.length
  expect(n).toBe(185)
  for (let j = 0; j < 128; j++) expect(h.log[j].angle).toBeCloseTo((2 * Math.PI * j) / 128, 11)
})
