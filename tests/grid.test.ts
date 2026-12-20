import { test, expect } from 'vitest'
import { assemble, base, direct, reference } from '../src/math/beam'
import { hybrid } from '../src/math/solver'

test('full range of geometries and loads, independent direct and hybrid checks', () => {
  let worstDirect = 0,
    worstHybrid = 0,
    worstResidual = 0,
    cases = 0
  for (const s of [0.25, 0.5, 0.75, 1])
    for (const L of [90, 100, 120])
      for (const b of [16, 20, 25])
        for (const h of [4, 5, 7])
          for (const E of [1500, 2000, 3000])
            for (const F of [0.01, 2.5, 4]) {
              const arm = { ...base, L, b, h, E, F, s }
              const { tip, slope } = reference(arm)
              const u = direct(assemble(arm)),
                result = hybrid(arm)!
              worstDirect = Math.max(worstDirect, Math.abs(u[16] - tip), Math.abs(u[17] - slope) * L)
              worstHybrid = Math.max(
                worstHybrid,
                Math.abs(result.q[0] - tip),
                Math.abs(result.q[1] - L * slope),
              )
              worstResidual = Math.max(worstResidual, result.residual)
              cases++
            }
  console.info({ cases, worstDirect, worstHybrid, worstResidual })
  expect(cases).toBe(972)
  expect(worstDirect).toBeLessThan(1e-7)
  expect(worstHybrid).toBeLessThan(1e-5)
  expect(worstResidual).toBeLessThan(1e-6)
}, 60000)
