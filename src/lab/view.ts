import { bar, fix, icon, mint, pct, warm } from '../view/common'
import { highlight, sources } from '../view/references'
import { diagram } from './diagram'
import { complete, installed, stations } from './bench'
import { apparatus, type Report, type Job } from './job'

export type BenchState = {
  step: number
  kit: number[]
  station: number
  trim: number
  job: Job
  calibration: Report['calibration'] | null
  report: Report | null
  error: string
}

const control = (action: string, label: string, attr = '') =>
  `<button type="button" data-action="${action}" ${attr}>${label}</button>`
const main = (key: string, label: string, enabled = true) =>
  control(key, label + icon('ArrowRight'), 'class="advance" ' + (enabled ? '' : 'disabled'))
const select = (
  id: string,
  label: string,
  value: string | number,
  options: (number | string)[],
  labels?: string[],
) =>
  `<label>${label}<select id="opt-${id}">${options.map((v, i) => `<option value="${v}" ${v === value ? 'selected' : ''}>${labels?.[i] ?? v}</option>`).join('')}</select></label>`
const note = (title: string, body: string, ok = true) =>
  `<div class="lab-note ${ok ? '' : 'attention'}"><strong>${title}</strong><p>${body}</p></div>`
const specs = `<details><summary>Inside this optical computer</summary><p>A single photon carries one qubit. Horizontal polarization means 0 and vertical means 1. A herald is a timing signal announcing a trial. We count only coincidences between a herald and a detector click.</p>
<p>Catalog optics, mounts and a breadboard are standard lab supplies. A heralded source, two single-photon detectors, a retarder driver and a time tagger are specialist equipment. A host computer programs the settings, processes timestamps and performs the classical calculations.</p>
<p>This teaching simulation uses ideal accepted events. A real instrument requires trained supervision, optical safety controls, alignment, loss measurements and detector characterization. The two-qubit Bell example needs a pair source and another analysis channel.</p></details>`
function inventory(s: BenchState) {
  return `<div class="station-list">${stations.map(({ name }, i) => control('seat-' + i, `<b>${i + 1}</b>${name} ${installed(s.kit, i) ? '<strong>✓</strong>' : ''}`, `aria-pressed="${s.station === i}"`)).join('')}</div>`
}
function build(s: BenchState) {
  const i = s.station,
    slot = stations[i],
    ready = i < 0 && complete(s.kit)
  const n = stations.filter((_, k) => installed(s.kit, k)).length
  return `<div class="lab-kicker">Optics catalog · ${n} / 6 fitted</div>
 <h3>${ready ? 'Bench assembled' : slot.name + ' · station ' + (i + 1)}</h3>
 <p>${ready ? 'Follow one photon from left to right. The splitter routes it to a detector. Next, check whether the phase dial is centered.' : slot.role}</p>
 ${!ready || s.error ? slot.options.map((opt, k) => control('fit-' + k, `<b>${k ? 'B' : 'A'}</b><span>${opt}</span>`, `class="part-option" aria-pressed="${s.kit[i] === k}"`)).join('') : ''}
 ${s.error ? note('Check the part', s.error, false) : ''}
 ${ready ? main('go-1', 'Calibrate bench') : '<p class="hint">Choose a compatible component. Select a numbered station to review its role.</p>'}
 ${n ? '<details><summary>Fitted components</summary>' + stations.map((station, j) => (installed(s.kit, j) ? `<p><b>${station.name}</b> · ${station.options[s.kit[j]]}</p>` : '')).join('') + '</details>' : ''}
 ${specs}`
}
function calibration(s: BenchState) {
  const c = s.calibration
  return `<div class="lab-kicker">Reference test · H → P → H</div><h3>Find the phase offset</h3>
 <p>At 0° almost every photon should reach port 0. At 180° almost none should. The 90° test tells us which way to turn the trim.</p>
 ${select(
   'trim',
   'Phase trim (degrees)',
   s.trim,
   Array.from({ length: 13 }, (_, i) => 15 * (i - 6)),
 )}
 ${control('calibrate', icon('Play') + ' Run reference test', 'class="run-check"')}
 ${
   c
     ? `<div class="cal-readings">${c.readings.map((r, i) => `<div><b>${i * 90}°</b>${bar(r.counts[0] / 512, mint)}<span>${r.counts[0]} / 512</span></div>`).join('')}</div>
 <small>Port 0 clicks · 512 fresh photons per setting</small>
 ${
   c.pass
     ? note('Reference passed', 'Both dark ports meet the 1% leakage limit. Keep this trim for the job.') +
       main('go-2', 'Design a job')
     : note(
         'Offset detected',
         `The three counts suggest a remaining turn of ${fix(c.angle, 1)}°. Set the trim to ${c.suggested}° and run again.`,
         false,
       )
 }`
     : '<p class="hint">Both dark ports must receive at most 1% of the clicks. Start with the current setting.</p>'
 }
 <details><summary>How the estimate works</summary><p>Use the difference in zero fractions at 0° and 180° to estimate cosine. One minus twice the fraction at 90° estimates sine. Their angle gives the signed offset. Round the correction to a 15° dial step.</p></details>`
}
function jobForm(job: Job) {
  const arm = job.task === 'arm'
  return `<div class="lab-kicker">Job builder · ideal simulation</div><h3>Program the optical bench</h3>
 ${select('task', 'Experiment', job.task, ['arm', 'phase'], ['Sensor arm · signed solution', 'Interference · port test'])}
 <p>${arm ? 'Read the fitted direction of tip drop and tilt. Try reversing the tilt or omitting X. Then compare your reconstruction with the direct calculation.' : 'Turn the second amplitude. Predict which port wins when the last H brings the paths together.'}</p>
 <div class="lab-inputs">
 ${
   arm
     ? select(
         'position',
         'Load position',
         job.position,
         [0.25, 0.5, 0.75, 1],
         ['25 mm', '50 mm', '75 mm', '100 mm'],
       ) +
       select(
         'layers',
         'Layers · 0.20 mm',
         job.layers,
         Array.from({ length: 16 }, (_, i) => i + 20),
       ) +
       select('shortfall', 'Shortfall (mm)', job.shortfall, [0, 0.05, 0.1, 0.2, 0.5, 1, 1.2]) +
       select('sign', 'Trial tilt', job.sign, [1, -1], ['As fitted', 'Reverse sign'])
     : select(
         'phase',
         'Phase (degrees)',
         job.phase,
         [...new Set([0, 5, 10, 20, 30, 45, 90, 135, 180, 270, 360, job.phase])].sort((a, b) => a - b),
       )
 }
 ${select('basis', 'Readout', job.basis, ['both', 'Z', 'X'], ['Z and X', 'Z only', 'X only'])}
 ${select('shots', 'Shots per basis', job.shots, [64, 512, 4096])}
 </div>
 <div class="between"><small>Seed ${job.seed}</small>${control('seed', icon('RotateCw') + ' New seed')}</div>
 ${main('run', 'Run job · ' + job.shots * (job.basis === 'both' ? 2 : 1) + ' shots')}`
}
function circuit(s: BenchState) {
  const { job } = s,
    { angle, degrees } = apparatus(job)
  const gate = job.task === 'arm' ? 'Ry(' + fix(angle, 3) + ')' : 'H'
  const x = job.basis !== 'Z',
    z = job.basis !== 'X'
  return `<div class="circuit-program"><b>|0⟩</b> → <b>${gate}</b> → <b>P(${degrees}°)</b> → <b>${x && z ? 'Z / H → Z' : x ? 'H → Z' : 'Z'}</b></div>
 <p class="hint">Set the first plate to ${fix((angle * 45) / Math.PI, 2)}°. ${x ? 'Insert the 22.5° analyzer for X.' : ''} ${z ? 'Bypass it for Z.' : ''} Each setting uses fresh photons.</p>`
}
function counts(r: Report) {
  return `<div class="lab-kicker">Simulated record · seed ${r.job.seed}</div><h3>${r.shotsUsed} detected photons</h3>
 ${[r.z, r.x]
   .map((m) =>
     !m
       ? ''
       : `<section class="port-plot"><div><strong>${m.basis === 'Z' ? 'Z · direct' : 'X · H then Z'}</strong><small>Ideal</small><small>Clicks</small></div>
 ${m.counts.map((n, i) => `<div><label>${i} ${bar(n / r.job.shots, i ? warm : mint)}</label><span>${pct(m.exact[i])}</span><b>${n}</b></div>`).join('')}
 <small>Measured contrast (0 − 1) / shots = ${fix(m.contrast, 4)}</small></section>`,
   )
   .join('')}
 <p class="hint">Bars show observed fractions. The simulator also knows the exact probabilities. Different seeds give different batches.</p>`
}
function result(r: Report) {
  const a = r.engineering
  let body = ''
  if (a) {
    const q = a.estimate
    const { thin, n, tip, mass, h } = a.selected
    const passes = tip <= a.arm.target && thin <= a.arm.target
    const decision = !a.lightest
      ? 'No design qualifies in this range.'
      : a.lightest.n === n
        ? 'Lightest qualifying design.'
        : `Lightest passing both checks · ${a.lightest.n} layers.`
    body = `<h3>Did the sign survive?</h3>
   ${
     !q
       ? note(
           'Direction unresolved',
           !r.x || !r.z
             ? 'One measurement axis leaves a sign ambiguity. Choose Z and X, then run again.'
             : 'Both contrasts vanished. Try a fresh seed.',
           false,
         )
       : `<div class="readings"><span>Classical tip</span><b>${fix(a.directTip, 5)} mm</b><span>Ideal fitted tip</span><b>${fix(a.idealTip, 5)} mm</b>
   <span>Sampled tip</span><b>${fix(q.q[0], 5)} mm</b><span>Relative residual</span><b>${q.residual.toExponential(3)}</b></div>
   <p>${r.job.sign < 0 ? 'You reversed only the tilt. Z misses that change. H swaps the X probabilities and the predicted force misses the load. Retry with the fitted tilt.' : 'H combines the two amplitudes. X reveals the relative sign, Z fixes the balance, and a classical fit restores millimeters. More shots usually reduce scatter.'}</p>`
   }
   ${note(n + ' layers · ' + (passes ? 'passes both' : 'misses target'), `${fix(h, 2)} mm nominal · ${fix(mass, 2)} g<br>Nominal drop ${fix(tip, 6)} mm<br>At ${fix(h - a.arm.short, 2)} mm actual · ${fix(thin, 6)} mm<br>${decision}`, passes)}
   <p class="hint">The classical sweep sets the 1.20 mm decision. Verify a matching print under load. A single thickness scenario cannot establish a safe load rating.</p>
   <details><summary>Model and cost</summary><p>100 × 20 mm solid polymer span, 2000 MPa modulus, fixed root, 2.50 N point load. Small-deflection Euler–Bernoulli bending. Layer bonding, temperature and fixture flex can change the result.</p><p>The ideal fit used ${a.fitCircuits} simulated basis circuits before this sampled job. Reduction and scale recovery run on the host. A direct classical calculation is the practical choice here.</p></details>`
  } else {
    body = `<h3>Did the paths add or cancel?</h3>${
      r.x
        ? note(
            'Port 1 · ' + pct(r.x.counts[1] / r.job.shots) + ' observed',
            Math.abs(r.x.exact[0] - 0.5) < 1e-9
              ? 'The two sums have equal lengths. Random counts need not tie.'
              : r.x.exact[0] > 0.5
                ? 'The contributions reinforce at port 0. Try a half turn to reverse the winner.'
                : 'The contributions reinforce at port 1. Return the phase to zero and compare.',
          )
        : note(
            'The direct counts hide phase',
            'Read X as well. The last H makes the amplitudes meet before detection.',
            false,
          )
    }
  <p>Compare 0° and 180°. The Z odds stay equal, while the X outcomes swap. The same test reveals the sign of the arm’s tilt.</p>`
  }
  return (
    body +
    `<div class="lab-actions">${main('go-2', 'Edit job')}${control('download', icon('Download') + ' Export JSON')}</div>`
  )
}
export function contents(s: BenchState) {
  const { step } = s
  const flow = ['Assemble', 'Calibrate', 'Program', 'Results']
  const ready = complete(s.kit)
  const available = [true, ready, !!s.calibration?.pass, !!s.report]
  const left =
    step === 3
      ? counts(s.report!)
      : `${diagram(s.kit, step === 0 ? s.station : step === 1 ? 2 : -1, step === 2 ? (apparatus(s.job).angle * 45) / Math.PI : 22.5, step === 2 ? s.job.basis : 'both')}
 ${step === 0 ? inventory(s) : step === 1 ? '<div class="circuit-program">|0⟩ → H → P(trim + test) → H → Z</div>' : circuit(s)}`
  const right =
    step === 0 ? build(s) : step === 1 ? calibration(s) : step === 2 ? jobForm(s.job) : result(s.report!)
  return `<nav class="lab-flow" aria-label="Capstone steps">${flow.map((name, i) => control('go-' + i, `<b>${i + 1}</b>${name}`, `${available[i] ? '' : 'disabled'} ${step === i ? 'aria-current="step"' : ''}`)).join('')}</nav>
 <div class="lab-grid"><div class="lab-visual">${left}
 ${step >= 2 ? `<details><summary>Inspect the running TypeScript</summary><small>${sources.opticalJob.name}</small><pre><code>${highlight(sources.opticalJob.body)}</code></pre></details>` : ''}</div>
 <section class="lab-instruction" tabindex="-1">${right}</section></div>`
}
