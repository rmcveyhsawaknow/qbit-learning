import { supportLinks } from './support'
import { type Span, concepts, findConcept, lanes, intersect, search, active } from '../lesson/manifest'
import { atTime, beats, chapters, chapterAt } from '../lesson/script'
import { time } from '../lesson/clock'
import { btn, icon, escape } from './common'
export type Tab = 'Chapters' | 'Search' | 'Overlap'
export const indexState = { tab: 'Chapters' as Tab, a: 'phase', b: 'measurement', zoom: 1, query: '' }
const jump = (t: number, name: string, id = '', end?: number) =>
  `<button class="row" data-time="${t}" data-concept="${id}" ${end ? 'data-end="' + end + '"' : ''}><time>${time(t)}</time><span>${name}</span>${icon('ChevronRight')}</button>`
export function results(q: string) {
  const rows = search(q)
  return q.trim()
    ? rows.map((r) => jump(r.at, '<b>' + r.title + '</b><br>' + r.text, r.id)).join('') ||
        '<p>No matches. Try “phase” or “tip”.</p>'
    : beats.map((b, j) => jump(b.at, b.text, '', beats[j + 1]?.at ?? 960)).join('')
}
function options(id: string) {
  return concepts
    .map((c) => `<option value="${c.id}" ${c.id === id ? 'selected' : ''}>${c.name}</option>`)
    .join('')
}
function overlap(t: number) {
  const { a, b, zoom } = indexState,
    A = findConcept(a),
    B = findConcept(b),
    shared = intersect(A.spans, B.spans)
  const style = ([lo, hi]: Span) => `left:${lo / 9.6}%;width:${(hi - lo) / 9.6}%`
  const chart = lanes
    .map((lane, k) => {
      const rows = concepts.filter((c) => c.lane === k)
      return `<div class="lane" style="height:${rows.length * 13 + 8}px"><span>${lane}</span>${rows.map((c, j) => c.spans.map((s) => `<button title="${c.name} · ${time(s[0])}–${time(s[1])}" aria-label="${c.name} at ${time(s[0])}" class="${c === A ? 'selected-a' : c === B ? 'selected-b' : ''}" data-time="${s[0]}" data-concept="${c.id}" style="${style(s)};top:${j * 13 + 4}px"></button>`).join('')).join('')}</div>`
    })
    .join('')
  const timeline = `<div class="lanes"><div style="width:${zoom * 100}%"><div class="ruler">${Array.from({ length: 9 }, (_, j) => '<span>' + j * 2 + 'm</span>').join('')}</div><div class="bars">${chart}
 ${shared.map((s) => `<div class="shared" style="${style(s)}"></div>`).join('')}<i id="now" style="left:${t / 9.6}%"></i></div>
 <input type="range" aria-label="Overlap time" id="over-time" max="960" value="${t}"></div></div>`
  return `<div class="between"><select aria-label="First concept" id="concept-a">${options(a)}</select><select aria-label="Second concept" id="concept-b">${options(b)}</select></div>
 <div class="between"><div class="tiny">LESSON TIME</div><label>Zoom <select id="zoom" aria-label="Zoom time lanes">${[1, 2, 4, 8].map((v) => `<option value="${v}" ${zoom === v ? 'selected' : ''}>${v}×</option>`).join('')}</select></label></div>
 ${timeline}<p id="active"></p><h3>Shared moments</h3>
 ${shared.map(([a, b]) => jump(a, 'Until ' + time(b) + ' · ' + atTime(a).text, '', b)).join('') || '<p>No overlap</p>'}
 ${[A, B]
   .map(
     (
       c,
     ) => `<h3>${c.name}</h3><p>${c.definition}</p>${c.spans.map(([start, end], j) => jump(start, (j ? 'Used again at ' : 'First explained at ') + time(start) + ' – ' + time(end), c.id, end)).join('')}
 <h4>Prerequisites</h4>${
   c.needs
     .map((id) => {
       const p = findConcept(id)
       return jump(p.spans[0][0], p.name, id)
     })
     .join('') || 'None'
 }`,
   )
   .join('')}
 <details><summary>All lanes as a list</summary>${lanes
   .map(
     (v, j) =>
       '<h3>' +
       v +
       '</h3>' +
       concepts
         .filter((c) => c.lane === j)
         .map((c) => c.spans.map(([s, e]) => jump(s, c.name + ' until ' + time(e), c.id, e)).join(''))
         .join(''),
   )
   .join('')}</details>`
}
export function indexer(t: number) {
  const { tab, query } = indexState
  return (
    '<nav class="tabs">' +
    (['Chapters', 'Search', 'Overlap'] as const)
      .map((v) => btn(v, v, v, 'aria-pressed="' + (v === tab) + '"'))
      .join('') +
    '</nav>' +
    supportLinks +
    (tab === 'Chapters'
      ? '<div class="between">' +
        btn('restart', 'Restart film', icon('RotateCcw') + ' Restart') +
        btn('undo', 'Return to previous position', icon('Undo2') + ' Go back') +
        '</div>' +
        chapters.map((c, j) => jump(c.start, c.title, '', chapters[j + 1]?.start ?? 960)).join('')
      : tab === 'Search'
        ? `<input type="search" placeholder="Search chapters, equations, transcript…" aria-label="Search lesson" value="${escape(query)}"><h3 id="results-title">${query ? 'Results' : 'Transcript'}</h3><div id="results">${results(query)}</div>`
        : overlap(t))
  )
}
export function syncIndex(panel: HTMLElement, t: number) {
  panel
    .querySelectorAll<HTMLElement>('[data-end]')
    .forEach((btn) =>
      btn.classList.toggle(
        'current',
        (t >= +btn.dataset.time! && t < +btn.dataset.end!) ||
          (t === 960 && +btn.dataset.time! === chapters[chapterAt(t)].start),
      ),
    )
  const now = panel.querySelector<HTMLElement>('#now')
  if (now) {
    now.style.left = t / 9.6 + '%'
    const control = panel.querySelector<HTMLInputElement>('#over-time')!
    control.value = String(t)
    panel.querySelector('#active')!.textContent =
      time(t) +
      ' · ' +
      (concepts
        .filter((c) => active(c.id, t))
        .map((c) => c.name)
        .join(', ') || 'Transition')
  }
}
