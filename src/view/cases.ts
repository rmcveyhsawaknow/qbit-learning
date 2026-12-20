import { alignment, sourceCheck, audit, printPlan } from '../math/applications'
import { base } from '../math/beam'
import { btn, fix, icon, pct, bar, mint } from './common'
import { sources, highlight } from './references'
import { time } from '../lesson/clock'

export const cases = {
  alignment: {
    name: 'Align a photon analyzer',
    at: 345,
    question:
      'Can you keep port 1 at or below 1% of all clicks? Use a known input and change the phase error.',
    note: 'A training threshold. Loss, dark counts and imperfect optics would need independent checks. One count cannot distinguish opposite phase errors.',
  },
  sourceCheck: {
    name: 'Test a photon-pair source',
    at: 490,
    question:
      'Two sources always agree in Z. Can a second test distinguish a Bell source from paired random bits?',
    note: 'This diagnostic distinguishes two specified ideal models. It does not certify a real source. A physical pair test needs two analysis channels.',
  },
  audit: {
    name: 'Check a sensor-arm estimate',
    at: 842,
    question:
      'Can the sampled readout reproduce a 5 mm arm’s predicted drop within 0.05 mm? Move the 2.50 N load and change the shot budget.',
    note: 'The trial fit is ideal. Only the final X and Z readings are sampled. The classical solve is cheaper here. The 0.05 mm check is for this exercise.',
  },
  printPlan: {
    name: 'Plan a print allowance',
    at: 906,
    question:
      'How many extra layers cover a thickness shortfall? Minimize mass and keep the drop at or below 1.20 mm for the 2.50 N tip load.',
    note: 'Classical sweep of 20–35 layers at 0.20 mm. One shortfall is a scenario, not a reliability bound. Check a matching print under load.',
  },
}
export type Example = keyof typeof cases
export function suggested(id: string): Example {
  if (id === 'bell') return 'sourceCheck'
  if (['sweep', 'shape', 'reference'].includes(id)) return 'printPlan'
  if (['assemble', 'condense', 'solve', 'cost', 'sample', 'recover', 'read'].includes(id)) return 'audit'
  return 'alignment'
}
export const choices = {
  name: 'alignment' as Example,
  degrees: 30,
  mixture: 1,
  position: 1,
  shortfall: 0.1,
  shots: 512,
  seed: 42,
}
export function invitation(id: string) {
  return `<div class="invitation"><span class="tag">Practical example</span>${btn('case', cases[suggested(id)].name, cases[suggested(id)].name + icon('ArrowRight'))}</div>`
}
const menu = (key: string, label: string, selected: number, items: number[], labels?: string[]) =>
  `<label>${label}<select data-param="${key}">${items.map((v, i) => `<option value="${v}" ${v === selected ? 'selected' : ''}>${labels?.[i] ?? v}</option>`).join('')}</select></label>`
export function caseView() {
  const { name, degrees, mixture, position, shortfall, shots, seed } = choices
  const demo = cases[name],
    source = sources[name]
  let control = '',
    output = '',
    meaning = ''
  if (name === 'alignment') {
    control = menu('degrees', 'Phase error (°)', degrees, [0, 5, 10, 20, 30, 45, 90, 180])
    const r = alignment(degrees, shots, seed)
    output = `Port 1 · ${r.counts[1]} / ${shots} clicks${bar(r.leakage, mint)}Observed ${pct(r.leakage)} · ideal ${pct(r.exact[1])}`
    meaning = r.adjust
      ? 'Realign the phase. Too many photons reached the nominally dark port.'
      : 'Within the test threshold for this batch. Try a new seed near the cutoff.'
  } else if (name === 'sourceCheck') {
    control = menu('mixture', 'Source', mixture, [0, 1], ['Bell pair', 'Random matched bits'])
    const r = sourceCheck(!!mixture, shots, seed)
    output = `Mismatches · 01 or 10<br>Z on both · ${r.zz.mismatches} / ${shots}${bar(r.zz.mismatches / shots)}X on both · ${r.xx.mismatches} / ${shots}${bar(r.xx.mismatches / shots, mint)}`
    meaning = r.xx.mismatches
      ? 'A mismatch rules out the ideal Bell source in this test. H on each qubit exposed the difference.'
      : 'No mismatches in either basis. Consistent with the target Bell pair.'
  } else if (name === 'audit') {
    control = menu(
      'position',
      'Load from clamp (mm)',
      position,
      [0.25, 0.5, 0.75, 1],
      ['25', '50', '75', '100'],
    )
    const r = audit({ ...base, s: position }, shots, seed)!
    output = `Direct · ${fix(r.directTip, 5)} mm<br>Ideal hybrid · ${fix(r.ideal, 5)} mm<br>Sampled · ${r.estimate ? fix(r.estimate.q[0], 5) + ' mm' : 'unresolved'}<br>Absolute error · ${r.difference === null ? '—' : fix(r.difference, 5) + ' mm'}`
    meaning =
      r.difference === null
        ? 'Both contrasts vanished. Repeat the measurement.'
        : r.difference > 0.05
          ? 'Outside the check limit. Inspect shot noise before relying on the estimate.'
          : 'Within 0.05 mm in this run. Repeat to see whether the agreement holds.'
  } else {
    control = menu('shortfall', 'Shortfall (mm)', shortfall, [0, 0.05, 0.1, 0.2, 0.5, 1, 1.2])
    const { nominal, robust, extraLayers } = printPlan(shortfall)
    output = `Nominal · ${nominal?.n} layers<br>Both cases · ${robust ? robust.n + ' layers · ' + fix(robust.mass, 1) + ' g<br>Thin drop · ' + fix(robust.thin, 6) + ' mm' : 'none in range'}`
    meaning = !robust
      ? 'No candidate meets both checks. Revisit the span or improve thickness control.'
      : extraLayers
        ? 'Add ' + extraLayers + ' extra layer' + (extraLayers === 1 ? '' : 's') + ' for this shortfall.'
        : 'The nominal choice covers both cases.'
  }
  return `<section class="case">
 <div class="between">${btn('code', 'Back to live code', icon('ChevronLeft') + ' Live code')}<small>Simulated example</small></div>
 <label>Use case<select id="case-select">${Object.entries(cases)
   .map(
     ([k, v]) => '<option value="' + k + '" ' + (name === k ? 'selected' : '') + '>' + v.name + '</option>',
   )
   .join('')}</select></label>
 <p>${demo.question}</p><div class="case-inputs">${control}${name === 'printPlan' ? '' : menu('shots', 'Shots per setting', shots, [64, 512, 4096])}</div>
 ${name === 'printPlan' ? '' : '<div class="between"><small>Seed ' + seed + '</small>' + btn('case-seed', 'New example seed', icon('RotateCw') + ' New seed') + '</div>'}
 <div class="case-output" role="status">${output}<p>${meaning}</p></div>
 <small>${demo.note}</small><p>${btn('case-film', 'See in film', icon('Play') + ' See in film · ' + time(demo.at))}</p>
  ${name === 'sourceCheck' ? '<p>A pair needs two channels. Practice one analyzer in the lab.</p>' : ''}
 ${btn('case-lab', 'Open in photon lab', icon('FlaskConical') + ' Open in photon lab', 'class="return"')}
 <h3>Running TypeScript</h3><small>${source.name}</small><pre><code>${highlight(source.body)}</code></pre></section>`
}
