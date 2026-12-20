import { gate, H, phase, ry, zero, probabilities, repeat } from '../math/quantum'
import { base, assemble, direct, layer, sweep } from '../math/beam'
import { direction, hybrid, recover } from '../math/solver'
import { alignment } from '../math/applications'
import { equipment } from './bench'

export type Job = {
  task: 'arm' | 'phase'
  basis: 'Z' | 'X' | 'both'
  phase: number
  sign: number
  shots: number
  seed: number
  position: number
  layers: number
  shortfall: number
}
export function defaultJob(): Job {
  return {
    task: 'arm',
    basis: 'both',
    phase: 180,
    sign: 1,
    shots: 512,
    seed: 42,
    position: 1,
    layers: 30,
    shortfall: 0.1,
  }
}
const rad = Math.PI / 180
// A reproducible offset of one simulated retarder, in degrees.
const bias = 30
export function calibrate(kit: number[], trim: number) {
  equipment(kit)
  if (!Number.isInteger(trim / 15) || Math.abs(trim) > 90) throw RangeError('Use a marked trim position.')
  const residual = bias + trim
  const readings = [0, 90, 180].map((degrees, i) => alignment(residual + degrees, 512, 104 + i))
  const [bright, quarter, dark] = readings.map((r) => r.counts[0] / 512)
  const angle = Math.atan2(1 - 2 * quarter, bright - dark) / rad
  const suggested = Math.max(-90, Math.min(90, trim - 15 * Math.round(angle / 15)))
  return {
    trim,
    readings,
    angle,
    suggested,
    pass: bright >= 0.99 && dark <= 0.01,
    shots: 512,
    seeds: [104, 105, 106],
  }
}
export function apparatus(job: Job) {
  const arm = { ...base, h: job.layers * layer, s: job.position, short: job.shortfall }
  const fit = job.task === 'arm' ? hybrid(arm)! : null
  const angle = fit ? fit.best.angle * job.sign : Math.PI / 2
  const degrees = fit ? 0 : job.phase
  return { arm, fit, angle, degrees }
}
// @show opticalJob
export function acquire(job: Job, trim: number) {
  const { angle, degrees } = apparatus(job)
  function setting(basis: 'X' | 'Z') {
    const make = () => {
      const prepared = gate(zero(), job.task === 'arm' ? ry(angle) : H)
      const state = gate(prepared, phase((degrees + bias + trim) * rad))
      return basis === 'X' ? gate(state, H) : state
    }
    const exact = probabilities(make())
    const counts = repeat(() => [make()], job.shots, job.seed, basis === 'X' ? 82 : 81)
    return { basis, exact, counts, contrast: (counts[0] - counts[1]) / job.shots }
  }
  return {
    z: job.basis === 'X' ? null : setting('Z'),
    x: job.basis === 'Z' ? null : setting('X'),
  }
}
// @end
export function runJob(kit: number[], trim: number, input: Job) {
  const components = equipment(kit)
  const calibration = calibrate(kit, trim)
  if (!calibration.pass) throw Error('Calibrate the retarder before running a job.')
  const job = { ...input }
  if (
    !['phase', 'arm'].includes(job.task) ||
    !['Z', 'X', 'both'].includes(job.basis) ||
    ![64, 512, 4096].includes(job.shots) ||
    !Number.isSafeInteger(job.seed) ||
    ![-1, 1].includes(job.sign) ||
    !Number.isInteger(job.layers) ||
    job.layers < 20 ||
    job.layers > 35 ||
    !Number.isFinite(job.phase) ||
    Math.abs(job.phase) > 360
  )
    throw RangeError('Choose a supported setting.')
  const { angle, degrees, arm, fit } = apparatus(job)
  const { z, x } = acquire(job, trim)
  const v = z && x && fit ? direction(x.contrast, z.contrast) : null
  const estimate = v && fit ? recover(fit.system, v) : null
  const ranking = fit ? sweep(arm) : null
  return {
    model:
      'Ideal 810 nm single-photon polarization simulation. Accepted heralds only. No optical losses, dark counts or noise beyond sampling.',
    components,
    calibration,
    job,
    preparation: { wavePlateDegrees: angle / (4 * rad), rotationRadians: angle, phaseDegrees: degrees },
    z,
    x,
    shotsUsed: job.shots * (job.basis === 'both' ? 2 : 1),
    engineering:
      fit && ranking
        ? {
            assumptions:
              'Linear Euler–Bernoulli beam, homogeneous solid, fixed root. Static 2.50 N load. No fixture or sensor stiffness or mass. One thickness scenario.',
            units: { dimensions: 'mm', E: 'MPa', F: 'N', mass: 'g', s: 'fraction of span', slope: 'rad' },
            arm,
            estimate,
            idealTip: fit.q[0],
            fitCircuits: fit.evaluations,
            directTip: direct(assemble(arm))[16],
            nominal: ranking.nominal,
            lightest: ranking.robust ?? null,
            selected: ranking.points[job.layers - 20],
          }
        : null,
  }
}
export type Report = ReturnType<typeof runJob>
