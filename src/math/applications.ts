import { paths, odds, repeat, pair } from './quantum'
import { base, sweep, direct, assemble, type Arm } from './beam'
import { hybrid, sampled } from './solver'

// @show alignment
export function alignment(degrees: number, shots: number, seed: number) {
  const phi = (degrees * Math.PI) / 180
  const make = () => paths(phi).after
  const exact = odds(make())
  const counts = repeat(make, shots, seed, 301)
  const leakage = counts[1] / shots
  return { exact, counts, leakage, adjust: leakage > 0.01 }
}
// @end
// @show sourceCheck
export function sourceCheck(mixture: boolean, shots: number, seed: number) {
  function measurePair(x: boolean) {
    const make = () => pair(mixture, x)
    const counts = repeat(make, shots, seed, x ? 303 : 302)
    return { exact: odds(make()), counts, mismatches: counts[1] + counts[2] }
  }
  return { zz: measurePair(false), xx: measurePair(true) }
}
// @end
// @show audit
export function audit(arm: Arm, shots: number, seed: number) {
  const directTip = direct(assemble(arm))[16]
  const fit = hybrid(arm)
  if (!fit) return null
  const { x, z, estimate } = sampled(fit, shots, seed)
  const difference = estimate ? Math.abs(estimate.q[0] - directTip) : null
  return { x, z, directTip, ideal: fit.q[0], estimate, difference }
}
// @end
// @show printPlan
export function printPlan(shortfall: number) {
  const { nominal, robust } = sweep({ ...base, short: shortfall })
  return { nominal, robust, extraLayers: robust && nominal ? robust.n - nominal.n : null }
}
// @end
