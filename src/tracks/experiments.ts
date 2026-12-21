import { alignment, audit, sourceCheck } from '../math/applications'
import { reference, base } from '../math/beam'
import { energy, slots, loss } from '../math/tracks'
import { odds, paths, gate, H, prepare, probabilities } from '../math/quantum'
import { authored, type Inputs } from '../lesson/state'
import { clamp } from '../lesson/clock'
import { fix, pct, svg, line, text, mint, lavender, warm, gold } from '../view/common'
import { lessons, sectors, subject, type Course, type Topic, type Sector } from './catalog'

const rad = Math.PI / 180
const column = (x: number, y: number, h: number, w: number, color: string) =>
  `<rect x="${x}" y="${y}" height="${h}" width="${w}" rx="5" fill="${color}"/>`
const dot = (x: number, y: number, color: string, r = 5) =>
  `<circle cx="${x}" cy="${y}" r="${r}" fill="${color}"/>`
const outline = (x: number, y: number, r: number, color: string) =>
  `<circle cx="${x}" cy="${y}" r="${r}" fill="none" stroke="${color}"/>`
const fmt = (x: number) => x.toLocaleString('en-US', { maximumFractionDigits: 2 })
const amount = (x: number) => '$' + fmt(x)
function phasors(angle: number) {
  const arrow = (x: number, y: number, a: number, c: string, label: string) => {
    const r = 56,
      end = x + Math.cos(a) * r,
      top = y - Math.sin(a) * r
    return (
      outline(x, y, r, '#475b88') +
      line(x - r - 10, y, x + r + 10, y, '#324364') +
      line(x, y - r - 10, x, y + r + 10, '#324364') +
      dot(x, y, c, 3) +
      line(x, y, end, top, c, '', 3) +
      `<path d="M -11 -5 L 3 0 L -11 5 Z" transform="translate(${end} ${top}) rotate(${-a / rad})" fill="${c}"/>` +
      text(x, 175, label, c)
    )
  }
  return svg(
    360,
    195,
    arrow(94, 84, 0, lavender, 'Reference') +
      arrow(266, 84, angle * rad, warm, angle + '°') +
      text(180, 90, '+', mint, 'middle', 24),
    'Two phase arrows, ' + angle + ' degrees apart',
  )
}
const jobs: Partial<Record<Course, string>> = {
  agriculture: 'Field',
  air: 'Plane',
  construction: 'Crew',
  defense: 'Team',
  electricity: 'Battery',
  food: 'Batch',
  government: 'Repair',
  health: 'Team',
  it: 'Job',
  logistics: 'Truck',
  media: 'Team',
  mining: 'Vehicle',
  nonprofit: 'Team',
  services: 'Project',
  sports: 'Team',
  water: 'Tank',
}
function booking(course: Course, plan: number) {
  const name = jobs[course] ?? 'Job'
  const bits = [plan >> 1, plan % 2]
  const conflict = bits[0] === bits[1]
  const color = conflict ? warm : mint
  const header = text(142, 24, '0 · Early', lavender) + text(267, 24, '1 · Late', lavender)
  return svg(
    360,
    195,
    header +
      bits
        .map((bit, i) => {
          const y = 42 + i * 53
          return (
            text(8, y + 25, name + ' ' + (i ? 'B' : 'A'), '#e4eaff', 'start', 13) +
            column(84, y, 40, 116, '#1c3054') +
            column(209, y, 40, 116, '#1c3054') +
            column(84 + 125 * bit, y, 40, 116, color) +
            text(142 + 125 * bit, y + 26, String(bit), '#101d32', 'middle', 17)
          )
        })
        .join('') +
      text(
        180,
        173,
        bits.join('') + (conflict ? '  ·  Conflict' : '  ·  Separate slots'),
        color,
        'middle',
        16,
      ),
    name + ' A ' + (bits[0] ? 'late' : 'early') + ', ' + name + ' B ' + (bits[1] ? 'late' : 'early'),
  )
}
function weights(angle: number) {
  return svg(
    360,
    195,
    line(90, 99, 270, 99, '#60709c', '4 6') +
      [Math.cos((angle * rad) / 2), Math.sin((angle * rad) / 2)]
        .map((value, i) => {
          const x = i ? 270 : 90,
            y = 99 - value * 67,
            c = i ? mint : lavender
          return (
            outline(x, 99, 33, c) +
            dot(x, 99, c) +
            line(x, 99, x, y, c, '', 4) +
            (Math.abs(value) < 0.12
              ? ''
              : `<path d="M-7 10 L0 0 L7 10Z" transform="translate(${x} ${y}) scale(1 ${Math.sign(value)})" fill="${c}"/>`) +
            text(x, 181, (i ? 'Site B' : 'Site A') + ' · ' + fix(value), c)
          )
        })
        .join(''),
    'Signed site amplitudes',
  )
}
function distribution(values: number[], labels: string[], winner: number[], title: string) {
  return svg(
    360,
    198,
    values
      .map((p, i) => {
        const x = 57 + 82 * i,
          c = winner.includes(i) ? mint : lavender
        return (
          column(x - 21, 41, 111, 42, '#233253') +
          column(x - 21, 152 - 111 * p, 111 * p, 42, c) +
          text(x, 31, pct(p), c) +
          text(x, 177, labels[i], c, 'middle', 15)
        )
      })
      .join(''),
    title,
  )
}
const meter = (label: string, value: string, fraction: number, color = mint) =>
  `<div class="tr-meter"><div>${label}<b style="color:${color}">${value}</b></div><span><i style="background:${color};width:${pct(clamp(fraction))}"></i></span></div>`
// Higher energies belong at smaller SVG y coordinates.
export const energyY = (v: number) => 100 - energy(v).value * 43
function wave(angle: number) {
  const y = energyY
  const d = Array.from({ length: 91 }, (_, i) => `${i ? 'L' : 'M'}${25 + i * 3.4} ${y(i * 4)}`).join(' ')
  return svg(
    360,
    202,
    line(25, 100, 331, 100, '#465a80', '4 5') +
      line(25, y(135), 331, y(135), mint, '3 4') +
      `<path fill="none" stroke="${lavender}" stroke-width="3" d="${d}"/>` +
      dot(25 + angle * 0.85, y(angle), gold, 6) +
      text(26, 189, '0°', lavender) +
      text(330, 189, '360°', lavender) +
      text(178, 189, 'Trial angle', lavender) +
      text(178, 21, 'Energy · model units', mint),
    'Trial energy versus angle, lowest at 135 degrees',
  )
}
const sampleGrid = (n: number, count: number) =>
  svg(
    360,
    195,
    Array.from({ length: 256 }, (_, i) => {
      const j = (i * 73) % 256
      return dot(
        41 + (i % 32) * 9,
        56 + Math.floor(i / 32) * 13,
        j >= n ? '#263554' : j < count ? gold : lavender,
        3.1,
      )
    }).join('') +
      text(180, 27, 'Fresh measurements · ' + n, lavender) +
      text(180, 182, count + ' events', gold),
    'Counts shown regrouped into events and non-events',
  )
function pairs(basis: boolean, agree: number) {
  return svg(
    360,
    195,
    [0, 1]
      .map((i) => {
        const x = 96 + i * 168
        return (
          text(x, 24, i ? 'Random copies' : 'Bell source', i ? lavender : mint) +
          [0, 1]
            .map((j) => {
              const y = 66 + 50 * j
              return (
                line(x - 62, y, x + 62, y, '#576f9b', '', 2) +
                dot(x - 61, y, lavender) +
                dot(x + 60, y, mint, 9) +
                (basis ? column(x - 14, y - 14, 28, 28, '#6754b8') + text(x, y + 5, 'H', '#fff') : '')
              )
            })
            .join('') +
          text(x, 165, 'Agree · ' + (i ? pct(agree) : '100%'), i ? lavender : mint)
        )
      })
      .join(''),
    'Compare two signals from each source, ' + (basis ? 'after mixing' : 'directly'),
  )
}
export type Demo = {
  scene?: Inputs
  diagram?: string
  heading: string
  result: string
  meters: string
  caption: string
  fallback?: string
  value: number
}
function example(topic: Topic, step: number, f: number, chance: number) {
  const turn = clamp((f - 0.12) / 0.67)
  switch (topic) {
    case 'basics':
      return step < 1
        ? 0
        : step === 1
          ? Math.round(180 * turn)
          : step === 4
            ? Math.round(180 * (1 - turn))
            : step > 4
              ? 0
              : 180
    case 'schedule':
      return step < 2 ? 0 : step === 2 ? Math.round(90 * turn) : 90
    case 'material':
      return step < 1
        ? 0
        : step === 1
          ? Math.round(60 * turn)
          : step === 2
            ? 60
            : step === 3
              ? Math.round(185 * turn + 60)
              : 135
    case 'risk':
      return step === 1 ? Math.round(chance * turn) : chance
    case 'alignment':
      return step < 1
        ? 0
        : step === 1
          ? Math.round(30 * turn)
          : step === 2
            ? 30
            : step === 3
              ? Math.round(30 - 25 * turn)
              : 5
    case 'sourceCheck':
      return +(step >= 2)
    case 'audit':
      return step < 3 ? 100 : step === 3 ? 100 - 25 * Math.round(turn * 2) : 50
    case 'printPlan':
      return step < 2 ? 29 : step === 2 ? 30 : 31
  }
}
export const valueText = (topic: Topic, x: number) =>
  topic === 'sourceCheck' ? (x ? 'Mix both' : 'Direct') : x + lessons[topic].unit
export function demonstrate(course: Course, step: number, f: number, input: number | null): Demo {
  const topic = subject(course),
    sector = sectors[course as Sector]
  const x = input ?? example(topic, step, f, sector?.chance ?? 10)
  const edit = input !== null
  const scene = authored(180)
  const shots = edit || step > 2 ? 256 : step < 2 ? 1 : 1 + Math.round(255 * clamp(f * 1.35))
  switch (topic) {
    case 'basics': {
      const mixed = edit || step >= 2
      const p = odds(paths(x * rad)[mixed ? 'after' : 'before'])
      const toggle = step === 0 && !edit
      const bit = +(f > 0.48)
      const v = toggle ? [1 - bit, bit] : p
      return {
        value: x,
        scene: toggle ? { ...authored(45), bit } : undefined,
        diagram: toggle ? undefined : phasors(x),
        heading: toggle ? 'Two positions' : mixed ? 'After the mixing gate' : 'Before the mixing gate',
        result: toggle ? 'Switch · ' + bit : x + '° apart',
        meters: meter('Output 0', pct(v[0]), v[0]) + meter('Output 1', pct(v[1]), v[1], lavender),
        caption: toggle
          ? 'Definite bit'
          : mixed
            ? 'Add for zero · subtract for one'
            : 'Same odds, different phase',
        fallback: 'Switch · ' + bit,
      }
    }
    case 'schedule': {
      const mix = edit || step > 3 ? 1 : step === 3 ? clamp(f * 1.7) : 0
      const r = slots(x, mix)
      if (!edit && step < 2) {
        const plan = step === 1 ? (f < 0.5 ? 1 : 2) : step === 0 && f > 0.58 ? 1 : 0
        return {
          value: x,
          diagram: booking(course, plan),
          heading: 'Classical check',
          result: '2 of 4 plans',
          meters: meter('Fit · 01 or 10', '2', 0.5) + meter('Clash · 00 or 11', '2', 0.5, warm),
          caption: 'Each bit reserves one time slot',
        }
      }
      return {
        value: x,
        diagram: distribution(r.p, ['00', '01', '10', '11'], [1, 2], 'Probabilities for the four bookings'),
        heading: 'Conflict-free probability',
        result: pct(r.separate),
        meters:
          meter('Different slots · 01 or 10', pct(r.separate), r.separate) +
          meter('Same slot · 00 or 11', pct(1 - r.separate), 1 - r.separate, lavender),
        caption: 'Cost phase ' + x + '°  ·  mixer ' + pct(mix),
      }
    }
    case 'risk': {
      const cost = sector?.cost ?? 1000,
        r = loss(x, cost, shots)
      scene.theta = r.angle
      const samples = edit || step >= 2
      return {
        value: x,
        scene: samples ? undefined : scene,
        diagram: samples ? sampleGrid(shots, r.count) : undefined,
        heading: amount(cost) + ' per event × ' + x + '%',
        result: amount(r.exact) + ' average',
        meters:
          meter('Event chance', x + '%', x / 100) +
          meter(
            samples ? 'Sample average' : 'No event',
            samples ? amount(r.estimate) : pct(1 - x / 100),
            samples ? r.estimate / cost : 1 - x / 100,
            gold,
          ),
        caption: samples
          ? 'Count of ones · ' + r.count + ' / ' + shots
          : 'Prepared probability · ' + x + '%',
        fallback: 'Event chance ' + x + '%',
      }
    }
    case 'material': {
      const r = energy(x)
      scene.theta = x * rad
      const curve = edit || step >= 3
      return {
        value: x,
        scene: curve || step === 1 ? undefined : scene,
        diagram: curve ? wave(x) : step === 1 ? weights(x) : undefined,
        heading: 'Energy · model units',
        result: fix(r.value, 3),
        meters:
          meter('Imbalance Z', fix(r.z), Math.abs(r.z)) +
          meter('Mixing X', fix(r.x), Math.abs(r.x), lavender),
        caption: curve
          ? 'Direct minimum −1.414 · 135°'
          : 'Site weights · ' + fix(Math.cos((x * rad) / 2)) + ' and ' + fix(Math.sin((x * rad) / 2)),
        fallback: 'Angle ' + x + '°',
      }
    }
    case 'alignment': {
      const r = alignment(x, shots, 42)
      const samples = edit || step >= 2
      return {
        value: x,
        diagram: phasors(x),
        heading: 'Dark port · ideal',
        result: pct(r.exact[1]),
        meters:
          meter('Bright port', pct(r.exact[0]), r.exact[0]) +
          meter(
            samples ? 'Dark clicks' : 'Dark port',
            samples ? r.counts[1] + ' / ' + shots : pct(r.exact[1]),
            samples ? r.leakage : r.exact[1],
            gold,
          ),
        caption: samples
          ? r.adjust
            ? 'Above 1% · adjust phase'
            : 'At or below 1% in this batch'
          : 'Phase delay · ' + x + '°',
      }
    }
    case 'sourceCheck': {
      const count = !edit
        ? step === 1 || step === 3
          ? 1 + Math.round(255 * clamp(f * 1.5))
          : step === 0 || step === 2
            ? 1
            : 256
        : 256
      const r = sourceCheck(true, count, 42)[x ? 'xx' : 'zz']
      const target = sourceCheck(false, count, 42)[x ? 'xx' : 'zz']
      return {
        value: x,
        diagram: pairs(!!x, r.exact[0] + r.exact[3]),
        heading: 'Mismatches · ' + count + ' pairs',
        result: x ? 'Mix both' : 'Direct',
        meters:
          meter('Bell pairs', String(target.mismatches), target.mismatches / count) +
          meter('Random copies', String(r.mismatches), r.mismatches / count, lavender),
        caption: 'Ideal agreement · H is the mixing gate',
      }
    }
    case 'audit': {
      const arm = { ...base, s: x / 100 },
        r = audit(arm, 256, 42)!
      const signed = !edit && step === 2
      if (signed) {
        const theta = (f < 0.48 ? -1 : 1) * 2 * Math.atan2(3, 2)
        const mixed = probabilities(gate(prepare(theta, 0), H))[0]
        return {
          value: x,
          scene: { ...authored(730), theta, final: false },
          heading: 'Read zero after mixing',
          result: pct(mixed),
          meters:
            meter('Before mixing', pct(4 / 13), 4 / 13, lavender) +
            meter('After mixing', pct(mixed), mixed),
          caption: 'Trial ratio · 2 to ' + (f < 0.48 ? '−3 · wrong sign' : '+3 · correct sign'),
          fallback: 'Mixing reveals relative sign',
        }
      }
      const frame = { ...authored(535), arm }
      return {
        value: x,
        scene: frame,
        heading: 'Direct tip drop',
        result: fix(r.directTip, 3) + ' mm',
        meters:
          meter('Ideal hybrid', fix(r.ideal, 3) + ' mm', r.ideal / 2) +
          meter(
            'Sampled · 256 per basis',
            r.estimate ? fix(r.estimate.q[0], 3) + ' mm' : 'unresolved',
            (r.estimate?.q[0] ?? 0) / 2,
            lavender,
          ),
        caption: 'Load at ' + x + ' mm  ·  bend ×6',
        fallback: '2.50 N at ' + x + ' mm',
      }
    }
    case 'printPlan': {
      const h = x * 0.2,
        nominal = reference({ ...base, h }),
        thin = reference({ ...base, h: h - 0.1 })
      const showThin = edit || step >= 3 || (step === 2 && f > 0.47)
      return {
        value: x,
        scene: { ...authored(535), arm: { ...base, h: h - (showThin ? 0.1 : 0) } },
        heading: 'Tip limit · 1.20 mm',
        result: x + ' layers',
        meters:
          meter('Nominal', fix(nominal.tip, 3) + ' mm', nominal.tip / 2, nominal.tip > 1.2 ? warm : mint) +
          meter('0.10 mm thin', fix(thin.tip, 3) + ' mm', thin.tip / 2, thin.tip > 1.2 ? warm : mint) +
          '<small>' +
          fix(nominal.mass, 1) +
          ' g nominal · ' +
          (thin.tip <= 1.2 ? 'both pass' : nominal.tip <= 1.2 ? 'thin case fails' : 'both fail') +
          '</small>',
        caption: (showThin ? 'Thin · ' + fix(h - 0.1, 1) : 'Nominal · ' + fix(h, 1)) + ' mm   ·   bend ×6',
        fallback: 'Printed arm · ' + x + ' layers',
      }
    }
  }
}
