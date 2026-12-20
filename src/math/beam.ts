export interface Arm {
  L: number
  b: number
  h: number
  E: number
  F: number
  s: number
  target: number
  short: number
  measured: number | null
}
export const base: Arm = {
  L: 100,
  b: 20,
  h: 5,
  E: 2000,
  F: 2.5,
  s: 1,
  target: 1.2,
  short: 0.1,
  measured: null,
}
export const density = 0.00125,
  layer = 0.2
export type Matrix = number[][]
export type System = { K: Matrix; f: number[] }
export const dot = (a: number[], b: number[]) => a.reduce((s, v, i) => s + v * b[i], 0)
export const mv = (A: Matrix, x: number[]) => A.map((row) => dot(row, x))
export const subtract = (a: number[], b: number[]) => a.map((v, i) => v - b[i])
export const inertia = ({ b, h }: Arm) => (b * h ** 3) / 12
export function check(p: Arm) {
  if (
    ![p.L, p.b, p.h, p.E, p.F, p.s, p.target, p.short].every(Number.isFinite) ||
    Math.min(p.L, p.b, p.h, p.E, p.target) <= 0 ||
    p.F < 0 ||
    ![0.25, 0.5, 0.75, 1].includes(p.s) ||
    p.short < 0 ||
    p.short >= 4
  )
    throw new RangeError('Check dimensions, material and applied force.')
}
// @show reference
export function reference(p: Arm) {
  const { L, b, h, E, F, s } = p,
    a = L * s,
    I = inertia(p)
  return {
    tip: (F * a * a * (3 * L - a)) / (6 * E * I),
    slope: (F * a * a) / (2 * E * I),
    peak: (6 * F * a) / (b * h * h),
    mass: density * L * b * h,
    I,
  }
}
export function stress(p: Arm, x: number, z: number) {
  // z is the physical height above the neutral axis in mm.
  const moment = p.F * Math.max(p.s * p.L - x, 0)
  return (moment * z) / inertia(p)
}
// @end
// @show assemble
export function element(l: number) {
  return [
    [12, 6 * l, -12, 6 * l],
    [6 * l, 4 * l * l, -6 * l, 2 * l * l],
    [-12, -6 * l, 12, -6 * l],
    [6 * l, 2 * l * l, -6 * l, 4 * l * l],
  ]
}
export function assemble(p: Arm): System {
  check(p)
  const l = p.L / 8,
    factor = (p.E * inertia(p)) / l ** 3
  const K: Matrix = Array.from({ length: 18 }, () => Array(18).fill(0))
  const f = Array(18).fill(0)
  for (let j = 0; j < 8; j++)
    element(l).forEach((row, i) =>
      row.forEach((v, k) => {
        K[2 * j + i][2 * j + k] += factor * v
      }),
    )
  f[2 * 8 * p.s] = p.F
  return { K: K.slice(2).map((row) => row.slice(2)), f: f.slice(2) }
}
// @end
// @show solve
// Cholesky factorization of a symmetric positive definite block
export function factor(K: Matrix) {
  const L = K.map((row) => row.slice())
  for (let i = 0; i < L.length; i++)
    for (let j = 0; j <= i; j++) {
      let x = K[i][j]
      for (let k = 0; k < j; k++) x -= L[i][k] * L[j][k]
      if (i === j && !(x > 0)) throw Error('Singular stiffness')
      L[i][j] = i === j ? Math.sqrt(x) : x / L[j][j]
    }
  return (f: number[]) => {
    const u = f.slice()
    for (let i = 0; i < u.length; i++) {
      for (let j = 0; j < i; j++) u[i] -= L[i][j] * u[j]
      u[i] /= L[i][i]
    }
    for (let i = u.length - 1; i >= 0; i--) {
      for (let j = i + 1; j < u.length; j++) u[i] -= L[j][i] * u[j]
      u[i] /= L[i][i]
    }
    return u
  }
}
export function direct({ K, f }: System) {
  return [0, 0, ...factor(K)(f)]
}
// @end
// @show shape
export function shape(p: Arm, u: number[], x: number) {
  const l = p.L / 8,
    i = Math.min(7, Math.floor(x / l)),
    t = x / l - i
  const w = u[2 * i],
    r = u[2 * i + 1],
    W = u[2 * i + 2],
    R = u[2 * i + 3]
  const c = 3 * (W - w) - l * (2 * r + R),
    d = 2 * (w - W) + l * (r + R)
  return {
    w: w + t * (l * r + t * (c + t * d)),
    slope: r + (2 * c * t + 3 * d * t * t) / l,
    curvature: (2 * c + 6 * d * t) / l ** 2,
  }
}
// @end
// @show sweep
export function sweep(p: Arm) {
  check(p)
  const points = Array.from({ length: 16 }, (_, i) => {
    const n = i + 20,
      h = n * layer
    const { mass, tip } = reference({ ...p, h })
    const thin = reference({ ...p, h: h - p.short }).tip
    return { n, h, tip, thin, mass }
  })
  return {
    points,
    nominal: points.find((v) => v.tip <= p.target),
    robust: points.find((v) => v.tip <= p.target && v.thin <= p.target),
  }
}
// @end
