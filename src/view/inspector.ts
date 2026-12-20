import { invitation, cases } from './cases'
import { type Arm, base, reference, shape, assemble, direct } from '../math/beam'
import { odds, gate, H, repeat } from '../math/quantum'
import { read, evaluate, reduce, recover, trial } from '../math/solver'
import { armScenes, experiment, pi, samples, type Frame } from '../lesson/state'
import { chapters } from '../lesson/script'
import { btn, escape, fix, icon, math, pct } from './common'
import { probe, scatterView, warnings, sweepView } from './engineering'
import { highlight, sources } from './references'

const eq = (s: TemplateStringsArray, ...args: (string | number)[]) => math(String.raw(s, ...args))
const vec = (v: number[], n = 4) => '[' + v.map((x) => fix(x, n)).join(', ') + ']'
export function derivation(f: Frame) {
  const { beam, i, q } = f,
    { arm: p, beat } = i,
    { ref, fit, tip, slope } = beam
  const now = beat.math
  const title = (name: string) => '<h3>' + name + '</h3>'
  if (now === 'bit')
    return (
      title('Definite values') +
      eq`\mathrm{NOT}(b)=1-b=${1 - i.bit}` +
      eq`1-(1-${i.bit})=${i.bit}` +
      '<p>For n bits there are 2ⁿ possible patterns, one stored at a time.</p>'
    )
  if (now === 'bell')
    return (
      title('Joint states · first bit on the left') +
      eq`|00⟩\xrightarrow{H\otimes I}\tfrac{|00⟩+|10⟩}{\sqrt2}` +
      eq`\xrightarrow{\mathrm{CNOT}}\tfrac{|00⟩+|11⟩}{\sqrt2}` +
      '<p>The controlled X acts on the right bit when the left is one. I is the identity. Each local state is a 50/50 mixture, at the sphere center.</p>' +
      eq`(H\otimes H)|\Phi^+⟩=|\Phi^+⟩` +
      '<p>Apply H to both before Z readout for the X basis. A classical mixture averages probabilities after each alternative evolves separately.</p><p>00, 01, 10, 11 → ' +
      vec(q.p) +
      '</p>'
    )
  const gateMath =
    title('H · Hadamard') +
    eq`H=\frac1{\sqrt2}\begin{bmatrix}1&1\\1&-1\end{bmatrix},\quad H^2=I` +
    eq`H\binom10=\frac1{\sqrt2}\binom11` +
    eq`H\binom{\alpha}{\beta}=\tfrac1{\sqrt2}\binom{\alpha+\beta}{\alpha-\beta}` +
    '<p>Applying H before Z measurement reads the X basis. X exchanges slots, Z reverses the second sign. These ideal gates preserve length and have inverses.</p>'
  const phaseMath =
    title('Add amplitudes, then square') +
    eq`P(\phi)=\mathrm{diag}(1,e^{i\phi})` +
    eq`HP(\phi)H|0⟩=\tfrac12\binom{1+e^{i\phi}}{1-e^{i\phi}}` +
    eq`P(0)=\cos^2(\phi/2),\ P(1)=\sin^2(\phi/2)` +
    '<p>For the coherent two-path experiment at φ = ' +
    fix(i.phi, 3) +
    ' rad, P(0) = ' +
    fix(Math.cos(i.phi / 2) ** 2, 5) +
    '. An ignored intermediate Z measurement gives a mixture with P(0) = ½, independent of φ.</p>'
  const born =
    title('Two basis columns') +
    eq`|0⟩=\binom10,\quad |1⟩=\binom01` +
    eq`|\psi⟩=\alpha|0⟩+\beta|1⟩=\binom{\alpha}{\beta}` +
    eq`P(0)=|\alpha|^2,\quad P(1)=|\beta|^2` +
    eq`|\alpha|^2+|\beta|^2=1` +
    '<p>The Born rule uses squared magnitudes. The two complex components contain more than the two probabilities. With a common phase removed, use polar angle θ and relative phase φ.</p>' +
    eq`\alpha=\cos(\theta/2),\ \beta=e^{i\phi}\sin(\theta/2)` +
    '<p>i is the square root of −1. Euler’s formula gives a unit arrow with real coordinate cos φ and imaginary coordinate sin φ. Phase is undefined at either pole.</p>' +
    eq`x+iy=2\overline\alpha\beta,\ z=|\alpha|^2-|\beta|^2` +
    '<p>The bar means complex conjugate, reversing the imaginary part. A mixture averages the coordinates. The Bloch arrow now has coordinates ' +
    vec(q.vector) +
    '.</p>'
  if (!armScenes.includes(beat.scene) && beat.scene !== 'sign')
    return (
      '<p>Live probabilities · ' +
      vec(q.p) +
      '</p>' +
      (now === 'phase'
        ? phaseMath + gateMath + born
        : now === 'gates'
          ? gateMath + born
          : now === 'measure'
            ? title('What survives a measurement?') +
              '<p>Project onto the observed basis state. Read it again in that basis and the result repeats. For statistics rebuild the original preparation on every shot. Plus, minus and a random pole have identical Z probabilities. After H their zero probabilities are 1, 0 and ½.</p>' +
              born
            : born + phaseMath)
    )
  const beamMath =
    title('Small-deflection beam') +
    '<p>Downward w is positive. Length L, width b, vertical thickness h and force position a use mm. E is the effective Young’s modulus. The force F acts downward.</p>' +
    eq`a=sL=${p.s}\cdot${p.L}=${p.s * p.L}` +
    eq`I=\frac{bh^3}{12}=\frac{${p.b}\cdot${fix(p.h)}^3}{12}=${fix(ref.I, 4)}\ \text{mm}^4` +
    eq`w_t=\frac{Fa^2(3L-a)}{6EI}=${fix(tip, 6)}\ \text{mm}` +
    eq`\vartheta_t=\frac{Fa^2}{2EI}=${fix(slope, 6)}\ \text{rad}` +
    eq`M=F\max(a-x,0),\quad\sigma=Mz/I` +
    eq`|\sigma|_{\max}=\frac{6Fa}{bh^2}=${fix(ref.peak, 4)}\ \text{MPa}` +
    '<p>z is height above the middle. Positive stress means tension. 1 MPa = 1 N/mm². The surface follows a cubic Hermite polynomial with displacement and slope matched at both ends.</p>' +
    assumptions
  const fem =
    title('Eight beam elements') +
    eq`\ell=L/8=${fix(p.L / 8)}\ \text{mm}` +
    eq`\frac{EI}{\ell^3}\begin{bmatrix}12&6\ell&-12&6\ell\\6\ell&4\ell^2&-6\ell&2\ell^2\\-12&-6\ell&12&-6\ell\\6\ell&2\ell^2&-6\ell&4\ell^2\end{bmatrix}` +
    '<p>Rows correspond to left force, left moment, right force and right moment. Columns are [w₁, ϑ₁, w₂, ϑ₂]. Add shared rows, remove the two fixed root coordinates and apply ' +
    fix(p.F) +
    ' N at node ' +
    8 * p.s +
    ' (root = 0). Cholesky factorization solves the 16 free equations Ku = f.</p>'
  const sys = fit?.system ?? reduce(p)
  const red =
    title('Condense 14 interior entries') +
    '<p>i denotes the interior and r the retained tip. Each inverse below means a classical linear solve, including one for each column. That work is part of the cost.</p>' +
    eq`S=K_{rr}-K_{ri}K_{ii}^{-1}K_{ir}` +
    eq`g=f_r-K_{ri}K_{ii}^{-1}f_i` +
    eq`q=[w_t,L\vartheta_t]^T,\ T=\mathrm{diag}(1,1/L)` +
    eq`A=T^T ST,\ d=T^T g,\ Aq=d` +
    eq`A=\frac{EI}{L^3}\begin{bmatrix}12&-6\\-6&4\end{bmatrix}` +
    eq`d=F\binom{3s^2-2s^3}{s^3-s^2}` +
    '<p>Stiffness (N/mm) ' +
    sys.A.map((r) => vec(r)).join(' ') +
    '<br>Force (N) ' +
    vec(sys.d) +
    '</p>'
  if (now === 'sweep')
    return (
      title('Flat print · build Z') +
      eq`h=0.20n,\quad h_{actual}=h-${fix(p.short)}` +
      eq`m=0.00125Lbh=${fix(ref.mass)}\ \text{g}` +
      sweepView(f, 960, false) +
      '<p>Fused filament fabrication (FFF), also called fused deposition modeling (FDM). Compare unrounded drops against the target. One shortfall is not a statistical bound.</p>' +
      beamMath
    )
  if (['assemble', 'solve', 'condense'].includes(now))
    return (now === 'condense' ? red + fem : fem + red) + beamMath
  if (now === 'reference' || now === 'shape') return beamMath + fem
  const angle = beat.scene === 'sign' || beat.scene === 'fit' ? i.theta : (fit?.best.angle ?? 0),
    v = read(angle).v
  const readout =
    title('Two fresh settings') +
    eq`R_y(\gamma)|0⟩=\binom{\cos(\gamma/2)}{\sin(\gamma/2)}` +
    eq`\langle Z\rangle=P_Z(0)-P_Z(1)` +
    eq`\langle X\rangle=P_H(0)-P_H(1)` +
    eq`\eta=\mathrm{atan2}(\langle X\rangle,\langle Z\rangle)` +
    eq`v=[\cos(\eta/2),\sin(\eta/2)]^T` +
    '<p>Real amplitudes give zero Y coordinate. X and Z locate the direction up to a common sign. Live v = ' +
    vec(v) +
    '.</p>' +
    eq`\frac{[2,\pm3]^T}{\sqrt{13}}\ \to\ P_Z=(4,9)/13` +
    eq`P_H(0)=\frac{(2\pm3)^2}{26}=\frac{25}{26}\text{ or }\frac{1}{26}` +
    '<p>These two test candidates illustrate the sign. The search starts from a uniform grid.</p>'
  const cost =
    title('Fit and recover scale') +
    eq`y=Av,\quad C=\frac{(d_0y_1-d_1y_0)^2}{(d^Td)(y^Ty)}` +
    '<p>Stiffness is a classical matrix, generally not a unitary gate. This squared sine measures force misalignment in either direction. Try 128 angles on [0, 2π), bracket the best across the periodic seam and refine for 55 golden-section steps.</p>' +
    eq`\lambda=\frac{y^Td}{y^Ty},\quad q_{est}=\lambda v` +
    eq`u_r=Tq_{est},\quad u_i=K_{ii}^{-1}(f_i-K_{ir}u_r)` +
    eq`r=\frac{\|Aq_{est}-d\|_2}{\|d\|_2}` +
    (fit
      ? '<p>Trial cost ' +
        evaluate(sys.A, sys.d, angle).cost.toExponential(3) +
        ', residual ' +
        recover(sys, v).residual.toExponential(3) +
        '. Reversing both entries flips λ as well. The product is unchanged.</p>'
      : '<p>Zero force. Direction fit unnecessary.</p>') +
    comparison(f)
  return (now === 'read' ? readout + cost : cost + readout) + red + beamMath
}
const assumptions =
  '<p>Homogeneous solid polymer · density 0.00125 g/mm³. Linear elastic Euler–Bernoulli theory excludes clamp and sensor mass and stiffness, fasteners, fillets and contact stresses. Check bead direction, interlayer bonding, infill, creep, temperature, material variation and fixture compliance.</p>'
export function comparison(f: Frame) {
  const { fit, tip, difference } = f.beam
  return (
    '<h3>Tip comparison</h3><p>Direct · ' +
    fix(tip, 7) +
    ' mm<br>' +
    (fit
      ? 'Hybrid · ' +
        fix(fit.q[0], 7) +
        ' mm<br>Difference · ' +
        difference.toExponential(3) +
        ' mm<br>Relative residual · ' +
        fit.residual.toExponential(3) +
        '<br>' +
        fit.evaluations +
        ' circuit settings'
      : 'Zero load · fit unnecessary') +
    '</p><small>Simulated on this computer. The classical method is practical here. No demonstrated speed advantage.</small>'
  )
}
export function codeView(f: Frame, override = '') {
  const { i, q, beam } = f,
    id = override || i.beat.code
  const { name, body } = sources[id],
    p = i.arm
  const angle = i.beat.scene === 'fit' || i.beat.scene === 'sign' ? i.theta : (beam.fit?.best.angle ?? 0)
  const data: Record<string, unknown> = {
    bit: { bit: i.bit, opposite: 1 - i.bit },
    gates: { input: q.before, afterH: q.before.map((s) => gate(s, H)), live: q.state },
    phase: { phi: i.phi, ignored: i.ignored, before: q.before, afterH: odds(inHFor(q.before)) },
    born: { state: q.state, probability: q.p, bloch: q.vector },
    measure: {
      seed: i.seed,
      preparation: q.after,
      outcome: q.outcome,
      counts: q.counts ?? repeat(() => experiment(i).after, i.shots, i.seed, 21),
    },
    bell: { xBasis: i.final, state: q.after, probabilities: q.p },
    reference: { ...p, ...beam.ref },
    shape: { ...p, x: i.probe * p.L, ...shape(p, beam.u, i.probe * p.L) },
    assemble: { ...p, freeRows: beam.u.length - 2, force: assemble(p).f },
    solve: { ...p, u: beam.u },
    condense: { ...p, ...beam.fit?.system },
    read: { angle, prepared: trial(angle), ...read(angle) },
    cost: {
      angle,
      ...(beam.fit ? evaluate(beam.fit.system.A, beam.fit.system.d, angle) : { fit: 'unnecessary' }),
    },
    recover: {
      v: beam.fit?.best.v,
      lambda: beam.fit?.lambda,
      q: beam.fit?.q,
      residual: beam.fit?.residual,
    },
    sweep: { inputs: p, nominal: beam.sweep.nominal, both: beam.sweep.robust },
    sample: id === 'sample' && beam.fit ? { seed: i.seed, n: i.finite, ...samples(beam.fit, i)[0] } : null,
  }
  return `<select id="source" aria-label="Source excerpt"><option value="">Follow film · ${i.beat.code}</option>${Object.keys(
    sources,
  )
    .filter((k) => !(k in cases) && k !== 'opticalJob')
    .map((k) => `<option value="${k}" ${override === k ? 'selected' : ''}>${k}</option>`)
    .join('')}</select>
 ${invitation(id)}<h3>Live TypeScript</h3><small>${name}</small><pre><code>${highlight(body)}</code></pre><h3>Inputs &amp; outputs</h3><pre>${escape(JSON.stringify(data[id], (_, v) => (typeof v === 'number' ? +v.toPrecision(7) : v), 2))}</pre>`
}
function inHFor(e: ReturnType<typeof experiment>['before']) {
  return e.map((s) => gate(s, H))
}
function choices(key: string, values: (string | number)[], v: string | number) {
  return (
    '<div class="choices">' +
    values
      .map((x) => btn(key + '-' + x, String(x), String(x), 'aria-pressed="' + (x === v) + '"'))
      .join('') +
    '</div>'
  )
}
const slider = (
  key: string,
  title: string,
  n: number,
  min: number,
  max: number,
  step: number,
  unit: string,
) =>
  `<label class="slider">${title}<span data-value="${key}">${+n.toFixed(3)} ${unit}</span><input type="range" aria-label="${title}" data-field="${key}" min="${min}" max="${max}" step="${step}" value="${n}"></label>`
const num = (k: string, name: string, n: number | null, min: number, max: number) =>
  `<label class="numeric">${name}<input type="number" aria-label="${name}" data-field="${k}" min="${min}" max="${max}" step="any" value="${n ?? ''}" placeholder="—"></label>`
export function explore(f: Frame) {
  const { i } = f,
    p = i.arm,
    s = i.beat.scene
  const prompt = chapters.find((c) => c.id === i.beat.chapter)!.question
  let body =
    '<p>' +
    prompt +
    '</p><div class="choices">' +
    btn('reset', 'Reset experiment', 'Reset') +
    btn('camera', 'Reset camera', icon('Rotate3d') + ' Camera') +
    btn('step', 'Single step', 'Step ' + icon('ChevronRight')) +
    '</div>'
  if (armScenes.includes(s)) {
    body +=
      '<div class="choices">' +
      btn('pin', 'Pin baseline', 'Pin baseline') +
      btn('compare', 'Compare', 'Compare', 'aria-pressed="' + i.compare + '"') +
      btn('export', 'Export JSON', icon('Download') + ' JSON') +
      '</div>' +
      '<div id="stats"></div><h3>Arm assumptions</h3>' +
      choices('preset', ['Default', 'Half load', '31 layers'], '') +
      slider('L', 'Free span', p.L, 90, 120, 1, 'mm') +
      slider('b', 'Width', p.b, 16, 25, 0.1, 'mm') +
      slider('h', 'Thickness', p.h, 4, 7, 0.01, 'mm') +
      slider('E', 'Young’s modulus', p.E, 1500, 3000, 10, 'MPa') +
      slider('F', 'Force', p.F, 0, 4, 0.01, 'N') +
      '<h4>Load position · a/L</h4>' +
      choices('s', [0.25, 0.5, 0.75, 1], p.s) +
      num('target', 'Target (mm)', p.target, 0.001, 100) +
      num('short', 'Shortfall (mm)', p.short, 0, 3.99) +
      num('measured', 'Measured drop (mm)', p.measured, 0, 100) +
      '<div class="amber" id="field-message" role="status"></div>' +
      slider('probe', 'Probe', i.probe, 0, 1, 0.01, 'L') +
      '<h4>Display magnification</h4>' +
      choices('zoom', [1, 3, 6], i.zoom) +
      '<div class="choices">' +
      btn('wire', 'Unloaded outline', 'Outline', 'aria-pressed="' + i.wire + '"') +
      btn('elements', 'Show elements', 'Elements', 'aria-pressed="' + i.elements + '"') +
      '</div>' +
      '<h3>Trial direction</h3>' +
      slider('theta', 'Trial γ', (i.theta * 180) / pi, -360, 360, 1, '°') +
      '<h3>Sample final readout</h3>' +
      choices('finite', [64, 512, 4096], i.finite) +
      '<div id="sampled"></div><h3>Layer sweep</h3><div id="ranking"></div>' +
      assumptions
  } else {
    if (['bench', 'bit', 'register'].includes(s)) body += btn('flip', 'Flip switch', 'Flip switch · NOT')
    if (s === 'bell' || s === 'compare')
      body += choices('mode', s === 'bell' ? ['pure', 'mixed'] : ['pure', 'minus', 'mixed'], i.mode)
    if (s === 'sign') body += btn('sign', 'Flip relative sign', 'Flip relative sign')
    if (!['bell', 'compare', 'bit', 'register', 'bench', 'matrix', 'sign'].includes(s)) {
      if (s !== 'phase') body += slider('theta', 'Polar angle θ', (i.theta * 180) / pi, 0, 180, 1, '°')
      body +=
        slider('phi', 'Relative phase φ', (i.phi * 180) / pi, 0, 360, 1, '°') +
        choices('phi', ['0', 'π/2', 'π'], ['0', 'π/2', 'π'][(i.phi * 2) / pi] ?? '') +
        slider('common', 'Global phase', (i.common * 180) / pi, 0, 360, 1, '°')
    }
    if (s === 'phase')
      body += btn(
        'ignored',
        'Ignore intermediate Z',
        'Ignore halfway Z',
        'aria-pressed="' + i.ignored + '"',
      )
    body +=
      '<div class="choices">' +
      btn('basis', 'Change basis', 'Read ' + (i.final ? 'Z' : 'X · H')) +
      (s === 'bell' ? '' : choices('gate', ['X', 'H', 'Z'], '') + btn('zero', 'Reset to zero', '|0⟩')) +
      '</div><div id="stats"></div>' +
      '<div class="choices">' +
      btn('once', 'Measure once', 'Measure once') +
      btn('again-state', 'Measure again on that state', 'Measure again on that state') +
      '</div><h4>Fresh shots</h4>' +
      choices('shots', [1, 16, 256, 4096], i.shots) +
      btn('repeat', 'Repeat preparation', 'Repeat preparation')
  }
  return (
    btn('return', 'Return to film', icon('Play') + ' Return to film', 'class="return"') +
    body +
    '<div class="choices">' +
    btn('seed', 'New seed', 'New seed') +
    btn('reseed', 'Replay seed', 'Replay seed') +
    '</div><p>Seed ' +
    i.seed +
    ' · drag to orbit the model</p>'
  )
}
export function stats(f: Frame, pin: Arm = base) {
  const { i, q, beam } = f,
    p = i.arm
  if (!armScenes.includes(i.beat.scene)) {
    const v = q.vector
    const phi = (Math.atan2(v[1], v[0]) * 180) / pi
    const state =
      q.p.length === 2
        ? '<small>Bloch ' +
          vec(v, 2) +
          (Math.hypot(v[0], v[1]) < 1e-8 ? '' : ' · φ ' + fix(phi, 1) + '°') +
          '</small>'
        : ''
    return (
      state +
      '<h3>Exact · simulator</h3><p>' +
      q.p.map((v, j) => j + ' → ' + pct(v)).join('　') +
      '</p><small>Gates · ' +
      (i.circuit.join(' → ') || 'preparation') +
      '</small>' +
      (q.outcome !== undefined
        ? '<p>Observed ' + q.outcome + ' · measured ' + i.once + ' time(s)</p>'
        : '') +
      (q.counts
        ? '<p>Fresh counts · ' +
          q.counts.join(' / ') +
          '<br>Prepared odds · ' +
          odds(q.after).map(pct).join(' / ') +
          '</p>'
        : '')
    )
  }
  const d = direct(assemble(pin)),
    ref = reference(pin)
  const table = (label: string, a: number, b: number) =>
    '<tr><th>' + label + '</th><td>' + fix(a, 4) + '</td><td>' + fix(b, 4) + '</td></tr>'
  const m = p.measured
  return (
    comparison(f) +
    '<p>' +
    probe(f) +
    '</p><p class="amber">' +
    warnings(f) +
    '</p>' +
    (m === null
      ? ''
      : '<p>Measured − predicted ' +
        fix(m - beam.tip, 4) +
        ' mm · ' +
        (beam.tip ? pct((m - beam.tip) / beam.tip) : 'relative difference undefined') +
        '</p>') +
    (i.compare
      ? '<table><tr><th></th><th>Pinned</th><th>Current</th></tr>' +
        table('h mm', pin.h, p.h) +
        table('Drop mm', d[16], beam.tip) +
        table('Mass g', ref.mass, beam.ref.mass) +
        table('Peak MPa', ref.peak, beam.ref.peak) +
        '</table>'
      : '') +
    (beam.fit
      ? '<p>Trial v ' +
        vec(read(i.theta).v) +
        ' · cost ' +
        fix(evaluate(beam.fit.system.A, beam.fit.system.d, i.theta).cost, 6) +
        '</p>'
      : '')
  )
}
export function fillStats(panel: HTMLElement, f: Frame, pin: Arm) {
  const box = panel.querySelector('#stats')
  if (!box) return
  box.innerHTML = stats(f, pin)
  const a = panel.querySelector('#sampled'),
    b = panel.querySelector('#ranking')
  if (a && b) {
    a.innerHTML = scatterView(f)
    b.innerHTML = sweepView(f, 960, true)
  }
}
