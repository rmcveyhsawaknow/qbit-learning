// Pure vectors are indexed in ket order. Wire 0 is the most significant bit.
export type Complex = [number, number]
export type State = Complex[]
export type Gate = [Complex, Complex, Complex, Complex]
export type Ensemble = State[] // equal statistical weights
export const tau = 2 * Math.PI
const real = (x: number): Complex => [x, 0]
export const zero = (): State => [real(1), real(0)]
export const fresh = (bit = 0) => (bit ? gate(zero(), X) : zero())
export const add = ([a, b]: Complex, [c, d]: Complex): Complex => [a + c, b + d]
export const mul = ([a, b]: Complex, [c, d]: Complex): Complex => [a * c - b * d, a * d + b * c]
const r = Math.SQRT1_2
export const X: Gate = [real(0), real(1), real(1), real(0)]
// @show gates
export const H: Gate = [real(r), real(r), real(r), real(-r)]
export const Z: Gate = [real(1), real(0), real(0), real(-1)]
export const phase = (p: number): Gate => [real(1), real(0), real(0), [Math.cos(p), Math.sin(p)]]
export function ry(g: number): Gate {
  const c = Math.cos(g / 2),
    s = Math.sin(g / 2)
  return [real(c), real(-s), real(s), real(c)]
}
export function gate(state: State, matrix: Gate, wire = 0): State {
  const mask = state.length >> (wire + 1)
  return state.map((_, i) => {
    const row = i & mask ? 2 : 0
    return add(mul(matrix[row], state[i & ~mask]), mul(matrix[row + 1], state[i | mask]))
  })
}
// @end
export function globalPhase(state: State, p: number) {
  return state.map((z) => mul(z, [Math.cos(p), Math.sin(p)]))
}
// @show born
export const probabilities = (s: State) => s.map(([a, b]) => a * a + b * b)
export function bloch([[a, b], [c, d]]: State) {
  return [2 * (a * c + b * d), 2 * (a * d - b * c), a * a + b * b - c * c - d * d]
}
export function prepare(theta: number, phi: number) {
  return gate(gate(zero(), ry(theta)), phase(phi))
}
// @end
export const inH = (e: Ensemble) => e.map((s) => gate(s, H))
export const mixed = (): Ensemble => [fresh(0), fresh(1)]
export const odds = (e: Ensemble) =>
  e
    .map(probabilities)
    .reduce((a, b) => a.map((x, i) => x + b[i]))
    .map((x) => x / e.length)
// @show phase
export function paths(phi: number, ignored = false) {
  const afterPhase = gate(gate(zero(), H), phase(phi))
  // Ignoring a Z readout here leaves equal classical weights.
  const before = ignored ? mixed() : [afterPhase]
  return { before, after: inH(before) }
}
export function contributions([a, b]: State, port: number) {
  const first = mul(H[2 * port], a),
    second = mul(H[2 * port + 1], b)
  return { first, second, sum: add(first, second) }
}
// @end
// @show bell
export function cnot(s: State): State {
  return [s[0], s[1], s[3], s[2]]
}
export function pair(classical: boolean, xBasis: boolean): Ensemble {
  const start = [1, 0, 0, 0].map(real)
  const bell = cnot(gate(start, H, 0))
  const ensemble = classical ? [start, [0, 0, 0, 1].map(real)] : [bell]
  return xBasis ? ensemble.map((s) => gate(gate(s, H, 0), H, 1)) : ensemble
}
// @end
// Stateless indexed counter hash, so a seek never consumes random numbers.
export function random(seed: number, id: number, index: number) {
  let x = seed ^ Math.imul(id + 1, 0x9e3779b1) ^ Math.imul(index + 1, 0x85ebca6b)
  x = Math.imul(x ^ (x >>> 16), 0x7feb352d)
  x = Math.imul(x ^ (x >>> 15), 0x846ca68b)
  return ((x ^ (x >>> 16)) >>> 0) / 4294967296
}
// @show measure
export function measure(state: State, draw: number) {
  const p = probabilities(state)
  let i = 0
  while (i < p.length - 1 && draw >= p[i]) draw -= p[i++]
  return { value: i, state: p.map((_, j) => real(+(j === i))) }
}
export function repeat(make: () => Ensemble, n: number, seed: number, id: number) {
  const counts = make()[0].map(() => 0)
  for (let i = 0; i < n; i++) {
    const e = make()
    const copy = e[Math.floor(random(seed, id * 2, i) * e.length)]
    counts[measure(copy, random(seed, id * 2 + 1, i)).value]++
  }
  return counts
}
// @end
