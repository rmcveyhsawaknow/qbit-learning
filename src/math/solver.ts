import { assemble, check, dot, factor, mv, subtract, type Arm, type Matrix } from './beam'
import { zero, gate, H, ry, probabilities, repeat, tau } from './quantum'
// @show condense
export function reduce(p: Arm) {
  const { K, f } = assemble(p)
  const interior = K.slice(0, 14)
  const solve = factor(interior.map((r) => r.slice(0, 14)))
  const Kir = interior.map((r) => r.slice(14)),
    fi = f.slice(0, 14)
  const kr = K.slice(14),
    Kri = kr.map((r) => r.slice(0, 14))
  const g = subtract(f.slice(14), mv(Kri, solve(fi)))
  const S = kr.map((r, i) => r.slice(14).map((x, j) => x - dot(Kri[i], solve(Kir.map((row) => row[j])))))
  const T = [1, 1 / p.L]
  const A = S.map((r, i) => r.map((x, j) => x * T[i] * T[j]))
  const d = g.map((x, i) => x * T[i])
  function reconstruct(q: number[]) {
    const ur = [q[0], q[1] / p.L]
    return [0, 0, ...solve(subtract(fi, mv(Kir, ur))), ...ur]
  }
  return { A, d, S, g, reconstruct }
}
// @end
export type Reduced = ReturnType<typeof reduce>
export const trial = (angle: number) => gate(zero(), ry(angle))
// @show read
export function direction(X: number, Z: number) {
  if (!X && !Z) return null
  const eta = Math.atan2(X, Z)
  return [Math.cos(eta / 2), Math.sin(eta / 2)]
}
function expectation([p0, p1]: number[]) {
  return p0 - p1
}
export function read(angle: number) {
  const Z = expectation(probabilities(trial(angle)))
  const X = expectation(probabilities(gate(trial(angle), H)))
  return { X, Z, v: direction(X, Z)! }
}
// @end
// @show cost
export function evaluate(A: Matrix, d: number[], angle: number) {
  const { v, X, Z } = read(angle)
  const y = mv(A, v)
  const cost = (d[0] * y[1] - d[1] * y[0]) ** 2 / (dot(d, d) * dot(y, y))
  return { angle, v, X, Z, cost }
}
export function fit({ A, d }: Reduced) {
  const log: ReturnType<typeof evaluate>[] = []
  const step = tau / 128
  function test(angle: number) {
    const result = evaluate(A, d, angle)
    log.push(result)
    return result
  }
  const best = () => log.reduce((a, b) => (a.cost <= b.cost ? a : b))
  for (let i = 0; i < 128; i++) test(i * step)
  const center = best().angle
  // Extend periodically across the 0 / 2π seam.
  let a = center - step,
    b = center + step
  const ratio = (Math.sqrt(5) - 1) / 2
  let left = test(b - ratio * (b - a)),
    right = test(a + ratio * (b - a))
  for (let i = 0; i < 55; i++) {
    if (left.cost < right.cost) {
      b = right.angle
      right = left
      left = test(b - ratio * (b - a))
    } else {
      a = left.angle
      left = right
      right = test(a + ratio * (b - a))
    }
  }
  return { log, best: best() }
}
// @end
// @show recover
export function recover({ A, d, reconstruct }: Reduced, v: number[]) {
  const y = mv(A, v)
  const lambda = dot(y, d) / dot(y, y)
  const q = v.map((x) => lambda * x)
  const residual = Math.hypot(...subtract(mv(A, q), d)) / Math.hypot(...d)
  return { lambda, q, u: reconstruct(q), residual }
}
// @end
export function hybrid(p: Arm) {
  check(p)
  if (!p.F) return null
  const system = reduce(p),
    { log, best } = fit(system)
  return { ...recover(system, best.v), system, log, best, evaluations: 2 * log.length }
}
export type Hybrid = NonNullable<ReturnType<typeof hybrid>>
// @show sample
export function sampled(h: Hybrid, shots: number, seed: number) {
  const make = () => trial(h.best.angle)
  const z = repeat(() => [make()], shots, seed, 81)
  const x = repeat(() => [gate(make(), H)], shots, seed, 82)
  const v = direction(expectation(x) / shots, expectation(z) / shots)
  return { z, x, estimate: v ? recover(h.system, v) : null }
}
// @end
