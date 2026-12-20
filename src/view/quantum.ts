import {
  contributions,
  odds,
  paths,
  pair,
  repeat,
  mixed,
  inH,
  type Complex,
  type Ensemble,
} from '../math/quantum'
import { evaluate } from '../math/solver'
import { pi, register, type Frame } from '../lesson/state'
import { ramp } from '../lesson/clock'
import { bar, fix, lavender, line, math, mint, pct, place, svg, text, warm } from './common'
import type { Layout } from './stage'
import { highlight, sources } from './references'

function arrow(x: number, y: number, X: number, Y: number, color: string, dash = '', w = 2.6) {
  if (Math.hypot(X - x, Y - y) < 0.02)
    return `<circle cx="${X}" cy="${Y}" r="4" fill="none" stroke="${color}" stroke-width="2"/>`
  return (
    line(x, y, X, Y, color, dash, w) +
    `<path transform="translate(${X} ${Y}) rotate(${(Math.atan2(Y - y, X - x) * 180) / pi})" d="M0 0L-9 4L-9 -4Z" fill="${color}"/>`
  )
}
export function waves(s: Complex[], port: number) {
  const { first: a, second: b, sum } = contributions(s, port),
    col = port ? mint : lavender
  function path([re, im]: Complex, color: string, dash = false) {
    let d = ''
    for (let i = 0; i <= 148; i++) {
      const t = i / 148,
        x = t * 286,
        y = 34 - 26 * (re * Math.sin(4 * pi * t) + im * Math.cos(4 * pi * t))
      d += (i ? 'L' : 'M') + x.toFixed(1) + ' ' + y.toFixed(1)
    }
    return `<path d="${d}" stroke="${color}" stroke-width="${dash ? 1.4 : 2.5}" opacity="${dash ? 0.76 : 1}" fill="none" ${dash ? 'stroke-dasharray="4 4"' : ''}/>`
  }
  const v = Math.hypot(...sum) ** 2
  const label = v > 0.500001 ? 'Constructive' : v < 0.499999 ? 'Destructive' : 'Balanced'
  return `<div class="wave" style="color:${col}"><div class="between"><span><b>${port ? '−' : '+'}</b> ${label}</span><strong>${pct(v)}</strong></div>
 ${svg(286, 68, line(0, 34, 286, 34, '#506087', '3 5') + path(a, '#ccd4ff', true) + path(b, col, true) + path(sum, col) + arrow(4, 62, 4 + a[0] * 80, 62 - a[1] * 80, '#cbd2ed', '', 1.5) + arrow(4 + a[0] * 80, 62 - a[1] * 80, 4 + sum[0] * 80, 62 - sum[1] * 80, col, '3 1', 1.5), label + ' amplitudes')}
 <div class="meter"><span>${port}</span>${bar(v, col)}</div></div>`
}
function headTail(s: Complex[], port: number, show: number) {
  const { first: a, second: b, sum } = contributions(s, port)
  const h = port ? mint : lavender,
    p = Math.hypot(...sum) ** 2
  const x = 118,
    y = 66,
    k = 93,
    x1 = x + a[0] * k,
    y1 = y - a[1] * k,
    X = x + sum[0] * k,
    Y = y - sum[1] * k
  const label = p > 0.50001 ? 'Constructive' : p < 0.49999 ? 'Destructive' : 'Balanced'
  return svg(
    350,
    138,
    line(9, 66, 229, 66, '#414e6e') +
      line(x, 4, x, 130, '#414e6e') +
      `<circle cx="${x}" cy="${y}" r="48" fill="none" stroke="#334165" stroke-dasharray="2 4"/>` +
      arrow(x, y, x1, y1, '#eef1ff') +
      (show > 0 ? arrow(x1, y1, X, Y, h, '5 2') : '') +
      (show > 1 ? arrow(x, y + 9, X, Y + 9, warm, '', 3) : '') +
      text(245, 44, 'Output ' + port, h, 'start', 14) +
      text(245, 68, port ? 'a − b' : 'a + b', '#ccd3e6', 'start', 17) +
      (show > 2 ? text(245, 95, pct(p), 'white', 'start', 21) + text(245, 116, label, h, 'start', 13) : ''),
    'Output ' +
      port +
      ' contributions ' +
      a.map((n) => fix(n)) +
      ' and ' +
      b.map((n) => fix(n)) +
      ' · ' +
      pct(p),
  )
}
export const circuit = (names: string[], step: number) =>
  '<div class="circuit"><span>|0⟩</span>' +
  names.map((n, j) => `<b class="${j < step ? 'lit' : ''}">${n}</b>`).join('') +
  '</div>'
function histogram(e: Ensemble, n: number, seed: number, id: number, label: string) {
  const p = odds(e),
    counts = repeat(() => e.map((s) => s.slice()), n, seed, id)
  return `<div class="hist"><h3>${label}</h3>${p.map((v, j) => `<div class="meter"><span>${p.length === 4 ? register(j) : j}</span>${bar(n ? counts[j] / n : 0, j % 2 ? mint : lavender)}<b>${counts[j]}</b><small>${pct(v)}</small></div>`).join('')}</div>`
}
export function quantumView(f: Frame, l: Layout, t: number) {
  const { q, i } = f,
    { s, small, x, y, r, sx, sy, sr, aspect } = l
  const bench = l.bench
  const pack = (html: string, cls = '') =>
    place(small ? 0.5 : 0.745, small ? 0.726 : 0.492, html, 'instrument ' + cls, small ? 0.9 : 0.424)
  let out = ''
  if (l.shownSphere) {
    const { point } = l,
      north = point(0, 1, 0),
      south = point(0, -1, 0)
    if (!l.hasGL)
      out += place(
        x,
        y,
        svg(
          220,
          220,
          '<circle cx="110" cy="110" r="98" stroke="#7da0fe" fill="#171e41"/><ellipse cx="110" cy="110" rx="98" ry="26" stroke="#899bd7" fill="none"/>' +
            line(110, 4, 110, 216, '#8690ac') +
            arrow(110, 110, 110 + l.vec[0] * 85 - l.vec[1] * 35, 110 - l.vec[2] * 90 - l.vec[1] * 20, warm),
          'Bloch sphere',
        ),
        '',
        (2.2 * r) / aspect,
      )
    const ket = (v: number) => (t >= 100 && t < 160 ? String(v) : '|' + v + '⟩')
    out +=
      place(north.x, north.y - 0.16 * r, ket(0), 'pole') +
      place(south.x, south.y + 0.21 * r, ket(1), 'pole')
    if (!small && !l.arm) {
      const east = point(1.28, 0, 0),
        back = point(0, 0, 1.28)
      if (bench || t >= 160) out += place(east.x, east.y, 'x', 'axis') + place(back.x, back.y, '−y', 'axis')
      if (bench || (t >= 185 && t < 225 && Math.abs(l.vec[2]) < 0.94)) {
        const tip = point(l.vec[0] * 1.18, l.vec[2] * 1.18, -l.vec[1] * 1.18)
        out += place(tip.x, tip.y, '|ψ⟩', 'ket')
      }
    }
    if (!bench && !l.arm)
      out += place(
        x,
        y + r * 1.45,
        q.state.length > 1
          ? 'Mixed · center'
          : i.once
            ? 'Measured · ' + q.outcome
            : i.circuit.length
              ? 'Gates · ' + i.circuit.join(' → ')
              : i.final
                ? 'After H'
                : s === 'compare' && t >= 225
                  ? i.mode === 'minus'
                    ? 'Minus state'
                    : 'Plus state'
                  : 'Prepared state',
        'tag',
      )
  }
  if (bench || l.bit) {
    if (!l.hasGL) out += place(sx, sy, '0 <b>' + (i.bit ? '◯ ●' : '● ◯') + '</b> 1', 'fallback-switch')
    const light = place(
      sx,
      sy - sr * 0.94,
      `<span class="status ${i.bit ? 'on' : ''}"><i></i>${i.bit ? 'ON' : 'OFF'} · ${i.bit}</span>`,
      '',
    )
    out += light
    if (bench) {
      const example = paths(0).before[0]
      out += place(
        small ? 0.773 : 0.828,
        small ? 0.788 : 0.473,
        waves(example, 0) + waves(example, 1),
        'waves',
        small ? 0.391 : 0.222,
      )
      for (const [cx, label] of [
        [sx, 'Classical bit'],
        [x, 'Qubit'],
        [small ? 0.773 : 0.828, 'Interference'],
      ] as const)
        out += place(cx, small ? (cx === x ? y + r * 1.48 : 0.972) : 0.937, label, 'object-label')
      return out
    }
    return (
      out +
      pack(
        s === 'register'
          ? `<h3>Two-bit register</h3><div class="register">${[0, 1, 2, 3].map((j) => `<b class="${j === i.reg ? 'lit' : ''}">${t >= 90 && i.reg === j ? '??' : register(j)}</b>`).join('')}</div><p>${t >= 90 ? 'Hidden, still definite' : 'One stored pattern'}</p>`
          : `<h3>Boolean value</h3><div class="hero-number">${i.bit ? 'True' : 'False'}</div><p>${t >= 59 ? 'NOT (' + (1 - i.bit) + ') = ' : ''}${i.bit} · Light ${i.bit ? 'on' : 'off'}</p>`,
      )
    )
  }
  if (s === 'sphere') {
    const measured = t >= 133 && t < 142
    const eq =
      t < 160
        ? ''
        : t < 185
          ? String.raw`|0⟩=\binom10\quad |1⟩=\binom01`
          : t < 203
            ? String.raw`|\psi⟩=\alpha|0⟩+\beta|1⟩`
            : String.raw`P(0)=|\alpha|^2=\cos^2(\theta/2)`
    return (
      out +
      pack(`<h3>${measured ? 'One measurement' : t < 160 ? 'Prepare a qubit' : t < 185 ? 'Two basis columns' : 'The state column'}</h3>${eq ? math(eq) : ''}
   <p>${measured && i.once ? 'Readout → ' + q.outcome : 'θ = ' + fix((i.theta * 180) / pi, 0) + '° · ' + (Math.abs(Math.sin(i.theta)) < 1e-6 ? 'At a pole' : 'φ = ' + fix((i.phi * 180) / pi, 0) + '°')}</p>
   ${q.p.map((v, j) => `<div class="meter">P(${j}) ${bar(v, j ? mint : lavender)} ${pct(v)}</div>`).join('')}${t >= 218 ? '<p>' + fix(q.p[0]) + ' + ' + fix(q.p[1]) + ' = 1</p>' : ''}`)
    )
  }
  if (s === 'chip')
    return place(
      0.5,
      0.5,
      svg(
        550,
        298,
        '<rect x="15" y="56" width="305" height="205" rx="20" stroke="#7885a8" fill="#131f3b"/>' +
          '<path d="M10 137 H120 V90 H145 M145 80v20 M156 80v20 M156 90 H212 V190 H170 M156 190 H120 V137 M212 137 H245 v-32 h14 v64 h15 v-64 h14 v64 h15 v-32 h30" fill="none" stroke="#92a9ff" stroke-width="5"/>' +
          line(155, 183, 171, 197, warm, '', 3) +
          line(155, 197, 171, 183, warm, '', 3) +
          text(163, 235, 'Josephson junction', warm) +
          line(368, 88, 518, 88, lavender, '', 4) +
          line(368, 215, 518, 215, mint, '', 4) +
          text(440, 74, 'Excited · 1') +
          text(440, 239, 'Ground · 0') +
          (t >= 151
            ? arrow(441, 201, 441, 104, warm) +
              text(199, 34, 'Readout →', mint) +
              text(70, 117, 'Pulse →', warm)
            : text(425, 151, 'Energy levels')),
        'Superconducting circuit schematic',
      ),
      'instrument',
      small ? 0.97 : 0.64,
    )
  if (s === 'compare') {
    const opening = t < 45
    const row = (j: number) => {
      const final = opening && !i.interactive ? t >= (j ? 25 : 20) : i.final
      const a = j === 2 ? mixed() : paths(pi * j).before
      const n =
        opening && final && !i.interactive ? Math.floor(256 * ramp(t, j ? 25 : 20, j ? 27 : 22)) : i.shots
      return histogram(
        final ? inH(a) : a,
        n,
        i.seed,
        j + 1 + (final ? 5 : 0),
        (opening ? 'Run ' + (j ? 'B' : 'A') : ['Plus   |+⟩', 'Minus   |−⟩', 'Random bit'][j]) +
          (final ? '  →  H' : ''),
      )
    }
    return (
      out +
      pack(
        `<div class="between tiny">OBSERVED COUNTS<span>EXACT ODDS</span></div>${row(0) + row(1) + (opening ? '' : row(2))}`,
        'histograms',
      )
    )
  }
  if (s === 'phase' || s === 'sign') {
    const sign = s === 'sign'
    const sys = f.beam.fit?.system
    const mismatch =
      sign && sys && i.final && i.mode !== 'reset' ? Math.sqrt(evaluate(sys.A, sys.d, i.theta).cost) : null
    const show = i.final ? (!i.interactive && t >= 320 && t < 337 ? (t < 324 ? 0 : t < 328 ? 1 : 2) : 3) : 1
    let diagram = ''
    if (i.once || i.circuit.length || i.mode === 'reset')
      diagram =
        histogram(q.state, 16, i.seed, 90, '16 copies of current state · exact odds') +
        '<p>' +
        (i.once ? 'Readout ' + q.outcome : 'Additional gates · ' + (i.circuit.join(' → ') || 'reset')) +
        '</p>'
    else if (i.ignored)
      diagram =
        '<h3>Ignored Z measurement</h3><p>Incoherent mixture</p>' +
        histogram(q.after, 256, i.seed, 37, 'Fresh copies · 256')
    else if (!i.final) {
      const [a, b] = q.before[0]
      const clock = (c: Complex, name: string) =>
        svg(
          150,
          160,
          '<circle cx="75" cy="70" r="60" fill="#151d36" stroke="#536289"/>' +
            line(11, 70, 139, 70, '#445475') +
            line(75, 6, 75, 134, '#445475') +
            arrow(75, 70, 75 + 60 * c[0], 70 - 60 * c[1], name === 'α' ? lavender : mint) +
            text(75, 154, name + ' · ' + pct(Math.hypot(...c) ** 2)),
          'Amplitude ' + name,
        )
      diagram =
        '<div class="clocks">' + clock(a, 'α') + clock(b, 'β') + '</div><p>Z probabilities · before H</p>'
    } else diagram = headTail(q.before[0], 0, show) + headTail(q.before[0], 1, show)
    const label =
      i.mode === 'reset'
        ? 'Reset'
        : i.beat.at === 737
          ? '[2, ±3] ↔ [1, ±1]'
          : sign
            ? '[2, ' + (i.sign === 1 ? '+3' : '−3') + ']ᵀ / √13'
            : Math.abs(Math.sin(2 * Math.acos(Math.min(1, Math.hypot(...q.before[0][0]))))) < 1e-8 ||
                i.ignored
              ? 'No relative phase'
              : 'φ = ' + fix((i.phi * 180) / pi, 0) + '°'
    return (
      out +
      pack(
        `<div class="between">${circuit(sign ? ['Rᵧ', 'H'] : ['H', 'P', 'H'], sign ? (i.final ? 2 : 1) : i.step)}<strong>${label}</strong></div>${diagram}
  <div class="sub">${sign ? (i.final ? 'Z · 4/13 and 9/13  →  H · ' + (i.sign > 0 ? '25/26' : '1/26') + ' for 0' : 'Z · 4/13 and 9/13 for either sign') : i.final && !i.ignored ? 'Solid + dashed → coral sum · square its length' : i.ignored ? 'No cross term' : t < 300 ? 'φ = relative angle · Z odds stay fixed' : 'Turn the second arrow, keeping its length'}</div>
  ${mismatch === null ? '' : '<div class="sub">Relative force residual · ' + fix(mismatch, 4) + '</div>'}`,
        'paths',
      )
    )
  }
  if (s === 'matrix') {
    const before = i.step === 2 ? String.raw`\frac1{\sqrt2}\binom11` : String.raw`\binom10`
    const result = i.step === 2 ? String.raw`\binom10` : String.raw`\frac1{\sqrt2}\binom11`
    const src = sources.gates.body.split('export function gate')[1].split('\n').slice(1, -1).join('\n')
    return (
      out +
      pack(
        circuit(['H', 'H'], i.step) +
          math(
            String.raw`\frac{1}{\sqrt{2}}\begin{bmatrix}1&1\\1&-1\end{bmatrix}` + before + '=' + result,
          ) +
          (t >= 416 && t < 433
            ? '<pre>' + highlight(src) + '</pre>'
            : histogram(q.after, 16, i.seed, 19, '16 fresh shots · Z')),
        'matrix',
      )
    )
  }
  if (s === 'bell') {
    if (!i.interactive && t < 472) {
      return place(
        0.5,
        0.47,
        circuit(['H₁', 'CX'], t < 463 ? 0 : t < 467 ? 1 : 2) +
          math(
            t < 463
              ? '|00⟩'
              : t < 467
                ? String.raw`\tfrac1{\sqrt2}(|00⟩+|10⟩)`
                : String.raw`\tfrac1{\sqrt2}(|00⟩+|11⟩)`,
          ) +
          '<p>00 · 01 · 10 · 11</p><small>Left = first qubit &nbsp; / &nbsp; Right = second</small>',
        'instrument',
        small ? 0.92 : 0.65,
      )
    }
    return place(
      0.5,
      0.49,
      `<div class="joint">${circuit(['H₁', 'CX', i.final ? 'H ⊗ H' : 'Z'], t < 463 ? 1 : 3)}<span>Local states · ½ each</span></div>
  <div class="pair">${[false, true].map((m) => histogram(pair(m, i.final), i.shots, i.seed, 40 + +m + (i.final ? 2 : 0), (m ? 'Classically correlated' : 'Bell pair') + ' · ' + (i.final ? 'X' : 'Z'))).join('')}</div>
  <p>2ⁿ amplitudes · one string per shot</p>`,
      'instrument joint-panel',
      small ? 0.92 : 0.77,
    )
  }
  return out
}
