import { gate, fresh, H, ry, type Gate, probabilities, repeat } from './quantum'

// One depth-one alternating cost/mixer circuit for a two-vertex cut.
// The cost phase is diagonal in 00, 01, 10, 11 order.
// @show slots
export function slots(degrees: number, mix = 1) {
  const phi = (degrees * Math.PI) / 180
  const initial = gate(
    gate(
      [
        [1, 0],
        [0, 0],
        [0, 0],
        [0, 0],
      ],
      H,
    ),
    H,
    1,
  )
  const halfPhase: [number, number] = [Math.cos(phi) / 2, -Math.sin(phi) / 2]
  const marked = initial.map((z, i) => (i === 1 || i === 2 ? halfPhase : z))
  const beta = (mix * Math.PI) / 8
  const c = Math.cos(beta),
    s = Math.sin(beta)
  const mixer: Gate = [
    [c, 0],
    [0, -s],
    [0, -s],
    [c, 0],
  ]
  const p = probabilities(gate(gate(marked, mixer), mixer, 1))
  return { p, separate: p[1] + p[2] }
}
// @end

// @show loss
export function loss(percent: number, cost: number, n = 256) {
  const p = percent / 100
  const angle = 2 * Math.asin(Math.sqrt(p))
  const make = () => [gate(fresh(), ry(angle))]
  const count = repeat(make, n, 42, 407)[1]
  return { angle, count, estimate: (cost * count) / n, exact: cost * p }
}
// @end

// @show energy
export function energy(degrees: number) {
  // Two sites with a unit bias and unit coupling, in model units.
  // H_model = [[1, -1], [-1, -1]] = Z - X.
  const prepare = () => gate(fresh(), ry((degrees * Math.PI) / 180))
  const [a, b] = probabilities(prepare())
  const [plus, minus] = probabilities(gate(prepare(), H))
  const z = a - b,
    x = plus - minus
  return { z, x, value: z - x, minimum: -Math.SQRT2 }
}
// @end
