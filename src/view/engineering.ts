import { shape, stress, element } from '../math/beam'
import { evaluate } from '../math/solver'
import { samples, type Frame } from '../lesson/state'
import { fix, gold, lavender, line, math, mint, place, svg, text, warm } from './common'
import type { Layout } from './stage'
import { circuit } from './quantum'

export const count = (n?: { n: number }) => (n ? n.n + ' layers' : 'None qualify')
export function warnings(f: Frame) {
  const { L, h } = f.i.arm
  return [
    Math.abs(f.beam.tip) / L > 0.05 ? 'Large drop (>5% of span). Check geometric nonlinearity.' : '',
    L / h < 16 ? 'Low span / thickness (<16). Check shear flexibility.' : '',
  ]
    .filter(Boolean)
    .join(' ')
}
export function scatterView(f: Frame) {
  const { fit, tip } = f.beam
  if (!fit) return '<p>Zero force · fit unnecessary</p>'
  const data = samples(fit, f.i)
  const spread = Math.max(0.01, ...data.map((x) => Math.abs((x.estimate?.q[0] ?? tip) - tip)))
  const estimate = data[0].estimate
  return (
    '<h3>' +
    f.i.finite +
    ' shots per basis · 16 seeds</h3>' +
    svg(
      350,
      101,
      line(0, 50, 350, 50, lavender, '5 3') +
        data
          .map(({ estimate: e }, j) =>
            e
              ? `<circle cx="${9 + j * 22}" cy="${50 - (40 * (e.q[0] - tip)) / spread}" r="${j ? 3 : 5}" fill="${j ? mint : warm}"/>`
              : '',
          )
          .join('') +
        text(344, 13, '+' + fix(spread, 3) + ' mm', gold, 'end') +
        text(344, 96, '−' + fix(spread, 3) + ' mm', gold, 'end'),
      'Sampled tip error around the direct prediction',
    ) +
    '<p>Seed ' +
    f.i.seed +
    ' · ' +
    (estimate
      ? fix(estimate.q[0], 5) + ' mm · residual ' + estimate.residual.toExponential(2)
      : 'direction unresolved') +
    '</p><small>Final readout after an ideal fit · dashed line = zero error</small>'
  )
}
export function sweepView(f: Frame, t: number, interactive: boolean) {
  const { arm: p } = f.i,
    { points, nominal, robust } = f.beam.sweep
  const max = Math.max(p.target, ...points.map((d) => d.thin)) * 1.09
  const x = (n: number) => 42 + (n - 20) * 20,
    y = (v: number) => 178 - (149 * v) / max
  const showThin = t >= 897 || interactive
  const chosen = points.find((d) => Math.abs(d.h - p.h) < 1e-7)
  const marks = points
    .map((d) => {
      const cx = x(d.n),
        active = chosen === d
      return `<g ${interactive ? 'role="button" tabindex="0" aria-label="Select ' + d.n + ' layers" data-layer="' + d.n + '"' : ''}>
  <title>${d.n} layers · ${fix(d.mass)} g · ${fix(d.tip, 6)} mm</title>
  <rect x="${cx - 9}" y="19" width="19" height="165" fill="${active ? '#b8a0ff20' : 'transparent'}"/>
  ${showThin ? `<path d="M${cx - 4} ${y(d.thin)} l4 -4 4 4 -4 4z" fill="${gold}"/>` : ''}
  <circle cx="${cx}" cy="${y(d.tip)}" r="${active ? 5 : 3.4}" fill="${active ? 'white' : lavender}"/>
  ${d.n % 5 === 0 ? text(cx, 197, fix(d.mass, 1)) : ''}</g>`
    })
    .join('')
  return (
    '<div class="chart-title"><b>● Nominal</b>' +
    (showThin ? '<span>◆ ' + fix(p.short) + ' mm thin</span>' : '') +
    '</div>' +
    svg(
      368,
      224,
      text(10, 13, 'Drop (mm)', mint, 'start') +
        text(190, 218, 'Mass (g)') +
        line(30, 178, 355, 178, '#65708a') +
        line(28, y(p.target), 355, y(p.target), mint, '4 3') +
        text(25, y(p.target) + 5, fix(p.target), mint, 'end', 11) +
        marks,
      'Mass versus tip drop for 20 to 35 layers',
    ) +
    (chosen
      ? `<div class="between"><b>${chosen.n} layers · ${fix(p.h, 1)} mm</b><span>${fix(chosen.mass, 2)} g</span></div>
 <p>${fix(chosen.tip, 6)} mm${showThin ? ' · Thin ' + fix(chosen.thin, 6) + ' mm' : ''}</p>`
      : '<p>Choose a printable thickness</p>') +
    '<small>Nominal · ' +
    count(nominal) +
    (showThin ? ' &nbsp; / &nbsp; Both · ' + count(robust) : '') +
    '</small>'
  )
}
function optimization(f: Frame, t: number) {
  const { fit } = f.beam
  if (!fit) return 'Zero force · fit unnecessary'
  const { i } = f,
    n = i.progress
  const seq = fit.log.slice(0, n),
    cost = evaluate(fit.system.A, fit.system.d, i.theta)
  let best = 1,
    d = ''
  const dots = seq
    .map(({ cost }, k) => {
      const x = 16 + k * 1.75
      best = Math.min(best, cost)
      const y = (c: number) => 10 - 4 * Math.log10(Math.max(1e-28, c))
      d += (k ? 'L' : 'M') + x + ' ' + y(best)
      return `<circle cx="${x}" cy="${y(cost)}" r="1.55" fill="${lavender}"/>`
    })
    .join('')
  return (
    '<div class="between">' +
    circuit(['Rᵧ', 'H'], 1) +
    '<b>γ = ' +
    fix(i.theta, 3) +
    ' rad</b></div>' +
    '<p>⟨Z⟩ ' +
    fix(cost.Z, 4) +
    ' &nbsp; ⟨X⟩ ' +
    fix(cost.X, 4) +
    '</p>' +
    (t < 764
      ? math('v = [' + cost.v.map((x) => fix(x, 3)).join(',\\ ') + ']^T')
      : svg(
          354,
          151,
          dots +
            `<path d="${d}" stroke="${mint}" stroke-width="2" fill="none"/>` +
            text(22, 145, 'log₁₀ cost', lavender, 'start') +
            text(338, 145, n + ' / 185 trials', mint, 'end'),
          'Actual evaluations and best cost on log scale',
        ) +
        '<small>' +
        (n ? 'Best so far · ' + best.toExponential(3) : 'Trial cost · ' + fix(cost.cost, 5)) +
        '</small>') +
    (n === 185
      ? '<p>λ = ' +
        fix(fit.lambda, 5) +
        ' mm → q = [' +
        fit.q.map((v) => fix(v, 3)).join(', ') +
        ']ᵀ mm</p>'
      : '')
  )
}
export function engineering(f: Frame, l: Layout, t: number, interactive: boolean) {
  const { i, beam } = f,
    { arm: p, zoom } = i,
    { s, locate, w, h, small, widePart, curve } = l
  const { fit, ref, tip, slope } = beam
  const mark = (v: { x: number; y: number }, label: string, dy = 0, cls = '') =>
    place(v.x, v.y + dy, label, 'annotation ' + cls)
  const end = locate(p.L, -tip * zoom),
    start = locate(0, 0),
    tip0 = locate(p.L, 0),
    guide = locate(p.L, -p.target * zoom)
  const load = locate(
    p.s * p.L,
    -beam.u[p.s * 16] * zoom + p.h / 2 + 6 + (p.F ? 19 * (0.6 + (0.4 * p.F) / 2.5) : 0),
    0,
  )
  const top = l.ay - (small ? 0.143 : 0.25)
  const dimY = l.ay + (small ? 0.163 : 0.3)
  const frame = widePart || s === 'section' || s === 'mesh'
  const guideLabel = place(
    small ? 0.715 : Math.min(guide.x + 0.045, 0.895),
    Math.min(0.85, guide.y - (small ? 0.078 : 0.052)),
    'Limit ' + fix(p.target) + ' mm',
    'annotation amber',
  )
  let out = place(l.ax, l.ay + (small ? 0.109 : 0.209), zoom === 1 ? 'True scale' : 'Drop ×' + zoom, 'tag')
  let lines = ''
  if (!l.hasGL)
    lines +=
      '<path d="' +
      curve(beam.u) +
      '" stroke="' +
      lavender +
      '" stroke-width="12" fill="none"/>' +
      line(start.x * w, start.y * h, tip0.x * w, tip0.y * h, 'white', '5 4') +
      line((guide.x - 0.14) * w, guide.y * h, (guide.x + 0.035) * w, guide.y * h, gold, '3 3', 2)
  if (widePart || (!small && ['section', 'mesh'].includes(s))) {
    out += place(load.x, Math.max(0.038, load.y - 0.04), fix(p.F) + ' N ↓', 'annotation coral')
    if (!small)
      out +=
        mark(start, 'Fixed', 0.147) +
        mark(locate(p.L * 0.34, p.h / 2, -p.b / 2), fix(p.b, 0) + ' × ' + fix(p.h, 2) + ' mm', -0.057)
    if (frame) {
      const y = dimY * h
      lines +=
        line(start.x * w, y, tip0.x * w, y, '#8490ad') +
        line(start.x * w, y - 5, start.x * w, y + 5) +
        line(tip0.x * w, y - 5, tip0.x * w, y + 5)
      out += place((start.x + tip0.x) / 2, dimY, p.L + ' mm', 'annotation dim')
    }
  }
  if (widePart) {
    out +=
      guideLabel +
      place(
        Math.min(0.9, end.x),
        Math.min(0.94, end.y + 0.094),
        '↓ ' + fix(tip, 3) + ' mm',
        'annotation bright',
      )
    lines += line((end.x + 0.02) * w, tip0.y * h, (end.x + 0.02) * w, end.y * h, 'white', '', 1.6)
    if (!small)
      out += place(
        0.48,
        0.065,
        '−' +
          fix(ref.peak, 2) +
          ' &nbsp; <span class="stress-scale"></span> &nbsp; +' +
          fix(ref.peak, 2) +
          ' MPa',
        'tag',
      )
  } else if (s !== 'fit' && s !== 'overlay')
    out += place(l.ax, top, 'F ' + fix(p.F) + ' N &nbsp; / &nbsp; h ' + fix(p.h) + ' mm', 'tag')
  if (i.probe !== 1)
    out += mark(
      locate(i.probe * p.L, -zoom * shape(p, beam.u, i.probe * p.L).w),
      'x ' + fix(i.probe * p.L, 1),
      0.065,
    )
  out += place(0.5, 0.5, svg(w, h, lines, 'Beam dimensions and clearance'), 'beam-lines', 1)
  if (widePart) {
    if (small)
      out += place(
        0.5,
        0.705,
        '<h3>' +
          fix(p.L, 0) +
          ' × ' +
          fix(p.b, 0) +
          ' × ' +
          fix(p.h) +
          ' mm</h3><p>Tip drop ' +
          fix(tip, 4) +
          ' mm</p><small>−' +
          fix(ref.peak) +
          ' <span class="stress-scale"></span> +' +
          fix(ref.peak) +
          ' MPa</small>',
        'instrument',
        0.9,
      )
    if (t >= 542 && t < 560)
      out += place(
        0.5,
        small ? 0.91 : 0.91,
        fix(p.h / 0.2, 0) + ' layers × 0.20 mm · ' + (tip <= p.target ? 'Within target' : 'Above target'),
        'tag',
      )
    return out
  }
  const pack = (html: string, cls = '') =>
    place(small ? 0.5 : 0.754, small ? 0.726 : 0.502, html, 'instrument eng ' + cls, small ? 0.91 : 0.424)
  if (s === 'section') {
    const b = p.b * 7,
      H = p.h * 16
    return (
      out +
      pack(
        '<h3>Section at the clamp</h3>' +
          svg(
            356,
            182,
            '<defs><linearGradient id="stress" x2="0" y2="1"><stop stop-color="#ff816d"/><stop offset=".5" stop-color="#9faacc"/><stop offset="1" stop-color="#609aff"/></linearGradient></defs>' +
              `<rect x="${97 - b / 2}" y="${90 - H / 2}" width="${b}" height="${H}" fill="url(#stress)"/>` +
              line(0, 90, 193, 90, 'white', '4 3') +
              text(202, 95, 'Neutral · 0', mint, 'start') +
              text(202, 48, 'Tension +' + fix(ref.peak), warm, 'start') +
              text(202, 139, 'Compression −' + fix(ref.peak), '#8ebaff', 'start') +
              text(100, 172, fix(p.b, 1) + ' × ' + fix(p.h, 1) + ' mm') +
              text(265, 171, 'Stress (MPa)'),
            'Signed through-thickness bending stress',
          ) +
          math('I=bh^3/12=' + fix(ref.I, 2) + '\\,\\mathrm{mm}^4') +
          '<p>Tip drop · ' +
          fix(tip, 4) +
          ' mm</p>',
      )
    )
  }
  if (s === 'mesh') {
    const matrix = element(p.L / 8)
    return (
      out +
      pack(
        t < 664
          ? '<h3>Element 3 · four end values</h3><p>w₁ &nbsp; ϑ₁ &nbsp; w₂ &nbsp; ϑ₂</p>' +
              math(
                '\\frac{EI}{ℓ^3}\\begin{bmatrix}' +
                  matrix.map((r) => r.join('&')).join('\\\\') +
                  '\\end{bmatrix}',
              )
          : t < 684
            ? '<h3>Global stiffness · K</h3>' +
              svg(
                352,
                176,
                Array.from({ length: 18 }, (_, j) =>
                  Array.from({ length: 18 }, (_, k) =>
                    Math.abs((j >> 1) - (k >> 1)) <= 1
                      ? `<rect x="${j * 9 + 8}" y="${k * 9 + 6}" width="7" height="7" fill="${j < 2 || k < 2 ? warm : j >= 16 || k >= 16 ? mint : lavender}" opacity="${t >= 674 && (j < 2 || k < 2) ? 0.14 : 1}"/>`
                      : '',
                  ).join(''),
                ).join('') +
                  text(182, 52, 'Root · fixed', warm, 'start') +
                  text(182, 88, 'Interior · 14', lavender, 'start') +
                  text(182, 124, 'Tip · 2', mint, 'start'),
                'Assembly block pattern',
              ) +
              '<p>' +
              (t < 674 ? '18 × 18 · shared rows' : '16 × 16 · Ku = f') +
              '</p>'
            : '<h3>Eliminate the interior</h3>' +
              math('16\\longrightarrow 2 \\qquad A q = d') +
              '<p class="coral">Drop w = ' +
              fix(tip, 4) +
              ' mm</p><p class="teal">Span × slope = ' +
              fix(p.L * slope, 4) +
              ' mm</p>',
      )
    )
  }
  if (s === 'fit' || s === 'overlay') {
    if (!small && fit)
      out += place(
        0.405,
        0.22,
        '<div class="coral">w</div><div class="teal">Lϑ</div>' +
          (s === 'overlay' ? '<br>γ ' + fix(fit.best.angle, 3) + ' rad' : ''),
        'tag',
      )
  }
  if (s === 'fit') return out + pack(optimization(f, t))
  if (s === 'overlay')
    return (
      out +
      pack(
        t >= 832
          ? scatterView(f)
          : `<h3>Direct and hybrid</h3><p>Solid &nbsp; ${fix(tip, 7)} mm</p><p class="teal">Dashed &nbsp; ${fix(fit?.q[0] ?? 0, 7)} mm</p>
 <small>Difference ${beam.difference.toExponential(2)} mm<br>Residual ${fit?.residual.toExponential(2) ?? '—'} · ${fit?.evaluations ?? 0} circuits</small>
 <p>Browser simulation · classical solve preferred</p>`,
      )
    )
  if (s === 'end') {
    const chosen = beam.sweep.robust
    return (
      out +
      pack(
        `<div class="tiny">LIGHTEST PASS · BOTH CASES</div><div class="hero-number">${count(chosen)}</div>
  ${
    chosen
      ? `<p>${fix(chosen.h, 1)} mm · ${fix(chosen.mass, 1)} g · ${fix(p.F)} N</p>
  <p>At ${fix(chosen.h - p.short, 1)} mm → ${fix(chosen.thin, 4)} mm ≤ ${fix(p.target)} mm</p>`
      : ''
  }
  <small>Linear Euler–Bernoulli beam · one shortfall scenario<br>Conventional computer · classical solve preferred<br>Test the printed part. No load rating.</small>`,
        'result',
      )
    )
  }
  return out + pack(sweepView(f, t, interactive), 'sweep')
}
export function probe(f: Frame) {
  const { arm: p, probe } = f.i,
    x = p.L * probe,
    s = shape(p, f.beam.u, x)
  return (
    'x ' +
    fix(x, 2) +
    ' mm · w ' +
    fix(s.w, 4) +
    ' mm · slope ' +
    fix(s.slope, 5) +
    ' rad · top ' +
    fix(stress(p, x, p.h / 2), 3) +
    ' MPa'
  )
}
