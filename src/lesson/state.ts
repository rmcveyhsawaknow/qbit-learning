import { base, assemble, direct, sweep, reference, type Arm } from '../math/beam'
import { hybrid, sampled, type Hybrid } from '../math/solver'
import {
  X,
  H,
  Z,
  gate,
  odds,
  inH,
  globalPhase,
  paths,
  prepare,
  measure,
  random,
  fresh,
  mixed,
  pair,
  repeat,
  bloch,
  type Ensemble,
  type Gate,
} from '../math/quantum'
import { atTime } from './script'
import { clamp, ramp } from './clock'
export const pi = Math.PI
// @show bit
export function flip(bit: number) {
  return 1 - bit
}
export function register(n: number) {
  return n.toString(2).padStart(2, '0')
}
// @end
export const armScenes = ['arm', 'section', 'mesh', 'fit', 'overlay', 'sweep', 'end']
export const signed = 2 * Math.atan2(3, 2)
export function authored(t: number) {
  const beat = atTime(t),
    scene = beat.scene,
    arm = { ...base }
  let theta = pi / 3,
    phi = 0,
    common = 0,
    final = false,
    ignored = false,
    sign = 1,
    step = 0,
    shots = 256
  let bit = +((t >= 4 && t < 42) || (t >= 52 && t < 59) || (t >= 66 && t < 73) || (t >= 937 && t < 939))
  const reg = t < 90 ? Math.floor(clamp((t - 80) / 10, 0, 0.999) * 4) : 2
  if (scene === 'register') bit = reg % 2
  if (scene === 'bench') theta = pi * 0.325
  const rng = (a: number, b: number) => ramp(t, a, b)
  if (scene === 'sphere') {
    theta =
      t < 160
        ? (pi / 2) * rng(116, 123)
        : t < 169
          ? 0
          : t < 177
            ? pi
            : (rng(184, 194) * pi) / 2 - (rng(210, 214) * pi) / 6
  }
  if (scene === 'phase') {
    theta = pi / 2
    step = t < 300 ? 2 : t < 303 ? 0 : t < 308 ? 1 : t < 320 ? 2 : 3
    phi =
      t < 300
        ? pi * rng(270, 286)
        : t < 345
          ? (pi / 2) * (rng(308, 313) - rng(340, 345))
          : t < 374
            ? pi * rng(354, 364)
            : t < 390
              ? pi * (1 - rng(378, 388))
              : t < 744
                ? pi * +(t >= 741)
                : pi * rng(940, 944)
    common = t < 300 ? pi * rng(288, 293) : 0
    ignored = t >= 374 && t < 390
    final = step === 3
  }
  if (scene === 'compare') {
    final = t < 45 ? t >= 20 : false
    shots = Math.floor(256 * (t < 45 ? rng(8, 17) : rng(242, 255)))
  }
  if (scene === 'bell') {
    step = t < 463 ? 0 : t < 467 ? 1 : 2
    final = t >= 490
    shots = Math.floor(256 * (final ? rng(490, 496) : rng(475, 488)))
  }
  if (scene === 'matrix') {
    step = t < 408 ? 0 : t < 425 || t >= 448 ? 1 : 2
    theta = step === 1 ? pi / 2 : 0
    final = step === 2
  }
  if (scene === 'sign') {
    sign = (t >= 725 && t < 730) || (t >= 749 && t < 754) ? -1 : 1
    theta = signed * sign
    final = t >= 730
    step = final ? 3 : 2
  }
  if (t >= 505 && t < 560) {
    arm.F = base.F * rng(521, 529)
    arm.h = 5 + rng(551, 555)
  }
  if (t >= 560 && t < 635) {
    arm.b += 5 * (rng(587, 592) - rng(594, 596))
    arm.h += 2 * (rng(596, 604) - rng(611, 615))
    arm.s = t < 618 ? 1 : t < 621 ? 0.75 : 0.5
  }
  if (scene === 'overlay') {
    arm.h += rng(813, 817) - rng(819, 823)
    arm.s = t < 823 ? 1 : 0.5
  }
  if (scene === 'sweep' || scene === 'end')
    arm.h = 0.2 * (t >= 906 ? 31 : t >= 888 ? 30 : 20 + Math.floor(9 * rng(874, 884)))
  const progress = t < 773 ? 0 : t < 784 ? Math.round(128 * rng(773, 779) + 57 * rng(779, 784)) : 185
  if (scene === 'fit') theta = t < 720 ? 2.6 * rng(710, 719) : t < 764 ? signed : 1.1 + 2 * rng(764, 772)
  const mode =
    scene === 'compare'
      ? (t >= 25 && t < 34) || (t >= 237 && t < 258)
        ? 'minus'
        : (t >= 225 && t < 233) || t >= 258
          ? 'mixed'
          : 'pure'
      : 'pure'
  const once = t >= 135 && t < 142 ? 1 : 0
  return {
    beat,
    arm,
    bit,
    reg,
    theta,
    phi,
    common,
    final,
    step,
    sign,
    ignored,
    once,
    shots,
    progress,
    seed: 42,
    finite: t < 842 ? 64 : t < 849 ? 512 : 4096,
    probe: scene === 'mesh' && t < 664 ? 0.3125 : 1,
    zoom: 6,
    wire: true,
    elements: scene === 'mesh',
    mode,
    circuit: [] as string[],
    batch: false,
    compare: false,
    interactive: false,
  }
}
export type Inputs = ReturnType<typeof authored>
export const gates: Record<string, Gate> = { X, H, Z }
export function experiment(i: Inputs) {
  const scene = i.beat.scene
  let before: Ensemble = [prepare(i.theta, i.phi)]
  if (scene === 'phase')
    before = i.step === 0 ? [fresh()] : i.step === 1 ? paths(0).before : paths(i.phi, i.ignored).before
  if (scene === 'matrix') before = i.step ? [gate(fresh(), H)] : [fresh()]
  if (scene === 'compare') before = i.mode === 'mixed' ? mixed() : paths(i.mode === 'minus' ? pi : 0).before
  if (scene === 'bell') {
    const start: Ensemble = [
      [
        [1, 0],
        [0, 0],
        [0, 0],
        [0, 0],
      ],
    ]
    before =
      !i.interactive && i.step < 2 ? (i.step === 0 ? start : inH(start)) : pair(i.mode === 'mixed', false)
  }
  if (scene === 'bit' || scene === 'register') before = [fresh(i.bit)]
  if (i.mode === 'reset') before = [fresh()]
  if (i.common) before = before.map((s) => globalPhase(s, i.common))
  let after = i.final ? (scene === 'bell' ? pair(i.mode === 'mixed', true) : inH(before)) : before
  for (const name of i.circuit) after = after.map((s) => gate(s, gates[name]))
  return { before, after }
}
export function quantum(i: Inputs) {
  const { before, after } = experiment(i)
  let state = after,
    outcome: number | undefined
  for (let j = 0; j < i.once; j++) {
    const m = measure(state[Math.floor(random(i.seed, 100, j) * state.length)], random(i.seed, 101, j))
    outcome = m.value
    state = [m.state]
  }
  const p = odds(state)
  const vector = state.length === 1 && state[0].length === 2 ? bloch(state[0]) : [0, 0, 0]
  const counts = i.batch ? repeat(() => experiment(i).after, i.shots, i.seed, 21) : undefined
  return { before, after, state, p, vector, counts, outcome }
}
let prevKey = '',
  prev: ReturnType<typeof calculate>
function calculate(p: Arm) {
  const u = direct(assemble(p)),
    fit = hybrid(p),
    ref = reference(p)
  return {
    u,
    fit,
    ref,
    tip: u[16],
    slope: u[17],
    sweep: sweep(p),
    difference: fit ? Math.abs(fit.q[0] - u[16]) : 0,
  }
}
export function mechanics(p: Arm) {
  const key = JSON.stringify(p)
  if (prevKey !== key) {
    prev = calculate(p)
    prevKey = key
  }
  return prev
}
let sampleKey = '',
  last: ReturnType<typeof scatter>
function scatter(fit: Hybrid, i: Inputs) {
  return Array.from({ length: 16 }, (_, k) => sampled(fit, i.finite, i.seed + k))
}
export function samples(fit: Hybrid, i: Inputs) {
  const key = JSON.stringify([i.arm, i.seed, i.finite])
  if (key !== sampleKey) {
    last = scatter(fit, i)
    sampleKey = key
  }
  return last
}
export function snapshot(i: Inputs) {
  const beam = mechanics(i.arm)
  const entry = i.progress ? beam.fit?.log[i.progress - 1] : undefined
  const gamma = i.progress === 185 ? beam.fit?.best.angle : entry?.angle
  const input =
    gamma !== undefined && ['fit', 'overlay'].includes(i.beat.scene) ? { ...i, theta: gamma } : i
  return { i: input, beam, q: quantum(input) }
}
export type Frame = ReturnType<typeof snapshot>
