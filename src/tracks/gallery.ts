import { privacyNotice, supportLinks } from '../view/support'
import { voiceMenu } from '../view/voice-menu'
import { icon, line } from '../view/common'
import {
  cues,
  industries,
  lessons,
  pages,
  pageTitles,
  topics,
  sectors,
  subject,
  type Course,
  type Page,
  type Sector,
} from './catalog'
import { time } from '../lesson/clock'

const range = (n: number, fn: (i: number) => string) => Array.from({ length: n }, (_, i) => fn(i)).join('')
const ring = (rx: number, ry: number) => `<ellipse rx="${rx}" ry="${ry}" fill="none"/>`
function artwork(page: Page) {
  const art =
    page === 'foundation'
      ? `<g transform="rotate(-18)">
  <circle r="75" fill="url(#sphereLight)"/>
  <g stroke="#a997ff" stroke-width=".8">${range(7, (i) => ring(10 + i * 10, 75))}
  ${range(7, (i) => `<g transform="translate(0 ${(i - 3) * 18})">${ring(Math.sqrt(75 ** 2 - ((i - 3) * 18) ** 2), 9)}</g>`)}
  <circle r="75" fill="none" stroke-width="1.7"/>
  ${line(-94, 0, 94, 0, '#e3dcff')}${line(0, -93, 0, 93, '#e3dcff')}
  </g><g transform="rotate(58)" fill="#ff9a81"><path d="M0 0V-73" stroke="#ff9a81" stroke-width="4"/><path d="M-7 -65 L0 -87 L7 -65Z"/><circle r="6"/></g></g>`
      : page === 'use-case'
        ? `<g transform="matrix(1 .48 -1 .48 0 -2)" fill="none" stroke="#62dfca">
    ${range(4, (j) => `<g transform="rotate(${j * 90})">${range(7, (i) => `<path d="M${i * 14 - 42} 60v${13 + 5 * (i % 3)}l${(i - 3) * 8} 16v38" opacity=".56"/><circle cx="${i * 14 - 42}" cy="68" r="1.8" fill="#b2fff2"/>`)}</g>`)}
    ${range(4, (i) => `<rect x="${-50 - i * 4}" y="${-50 - i * 4}" width="123" height="123" rx="9" fill="#0d2940"/>`)}
    <rect x="-50" y="-50" width="99" height="99" rx="8" fill="url(#chipLight)"/>
    ${range(3, (i) => `<g transform="rotate(${i * 60})">${ring(13, 44)}</g>`)}<circle r="6" fill="#aefff4"/></g>`
        : `<g transform="rotate(12)"><circle r="76" stroke="#eab475" fill="url(#worldLight)"/>
  <g stroke="#e9bd86" opacity=".55">${range(5, (i) => ring(9 + i * 15, 76))}${range(7, (i) => `<g transform="translate(0 ${(i - 3) * 19})">${ring(Math.sqrt(76 ** 2 - ((i - 3) * 19) ** 2), 5)}</g>`)}</g>
  ${range(22, (i) => `<path d="M-91 ${i * 4 - 52}h182" stroke="#ffca8f" stroke-dasharray="1 5" opacity=".32" clip-path="url(#worldEdge)"/>`)}
  <path d="M-63 30Q-38 -95 35 -40Q105 -30 55 46Q-4 -9 -63 30M-63 30Q-18 -10 35 -40" fill="none" stroke="#ffdb9a" stroke-width="2"/>
  <g fill="#fff2cf"><circle cx="-63" cy="30" r="6"/><circle cx="35" cy="-40" r="6"/><circle cx="55" cy="46" r="6"/></g></g>`
  return `<svg class="tr-art" viewBox="-160 -100 320 200" aria-hidden="true"><defs><clipPath id="worldEdge"><circle r="76"/></clipPath>
  <radialGradient id="sphereLight" cx=".32" cy=".27" r=".8"><stop stop-color="#6954da"/><stop offset="1" stop-color="#221e59"/></radialGradient>
  <linearGradient id="chipLight" x2="1" y2="1"><stop stop-color="#174957"/><stop offset="1" stop-color="#102735"/></linearGradient>
  <radialGradient id="worldLight" cx=".26" cy=".27" r=".8"><stop stop-color="#995d39"/><stop offset="1" stop-color="#2f2130"/></radialGradient></defs>${art}</svg>`
    .replace(/<defs>[\s\S]*?<\/defs>/, (defs) => defs.replaceAll('id="', 'id="' + page + '-'))
    .replaceAll('url(#', 'url(#' + page + '-')
}
export const button = (key: string, content: string, label = '', cls = '') =>
  `<button type="button" data-tr="${key}" class="${cls}" ${label ? 'aria-label="' + label + '" title="' + label + '"' : ''}>${content}</button>`
export const head = (parent = 'close', title = 'Learning tracks') =>
  `<div class="tr-head">${parent === 'close' ? '<span>' + icon('GraduationCap') + title + '</span>' : button(parent, icon('ChevronLeft') + title)}${voiceMenu('tr-voice')}${button('close', icon('X'), 'Close learning tracks')}</div>${supportLinks}${privacyNotice}`
export function collection(last?: Course) {
  const counts = [
    'Short lesson + full film',
    topics.length - 1 + ' simulations',
    industries.length + ' industries',
  ]
  const desc = [
    'Start with a switch. See a qubit change, then find the hidden sign.',
    'Pick a problem, change its inputs and check your prediction.',
    'Find an example in your field and see how to test its value.',
  ]
  return (
    head() +
    `<div class="tr-pad tr-intro"><h2 id="tr-title">Choose a learning track</h2><p>Watch a guided example, then try the experiment yourself.</p>
  <div class="tr-choices">${pages.map((page, i) => button(page, `<div class="tr-cover">${artwork(page)}</div><div class="tr-body"><small>0${i + 1} &nbsp; / &nbsp; ${counts[i]}</small><strong>${pageTitles[page]}</strong><p>${desc[i]}</p><span>Explore ${icon('ArrowRight')}</span></div>`, pageTitles[page], 'tr-choice ' + page)).join('')}</div>
  ${last ? button('open-' + last, icon('RotateCcw') + ' Recent · ' + (sectors[last as Sector]?.name ?? lessons[subject(last)].name), '', 'tr-recent') : ''}
  </div>`
  )
}
export function entries(ids: Course[], done: Set<Course>) {
  return (
    ids
      .map((id) => {
        const sector = sectors[id as Sector],
          topic = subject(id),
          lesson = lessons[topic]
        return button(
          'open-' + id,
          `<i>${icon(done.has(id) ? 'Check' : 'Play')}</i><span>${sector?.name ?? lesson.name}<small>${sector?.scenario ?? lesson.tag} · ${time(Math.ceil(cues(id).at(-1)!.end))}${done.has(id) ? ' · Checked' : ''}</small></span>${icon('ChevronRight')}`,
          sector?.name ?? lesson.name,
          'tr-entry',
        )
      })
      .join('') || '<p class="tr-none">No matching industries. Try “energy”, “health” or “finance”.</p>'
  )
}
export function list(page: Page, done: Set<Course>) {
  const foundation = page === 'foundation',
    industry = page === 'industry'
  return (
    head('home') +
    `<div class="tr-pad"><h2 id="tr-title">${pageTitles[page]}</h2>
  <p>${foundation ? 'Take a quick first look or follow the full story from the switch to the sensor arm.' : industry ? 'Choose your field for a narrated scenario, a small simulation and a comparison with current practice.' : 'Start with the decision you want to make. Every example runs in your browser.'}</p>
  ${industry ? `<label class="tr-search">${icon('Search')}<input type="search" autocomplete="off" placeholder="Search ${industries.length} industries or problems" aria-label="Search industries"></label>` : ''}
  <div class="tr-list ${foundation ? 'tr-foundation' : ''}">
   ${entries(foundation ? ['basics'] : industry ? industries : topics.slice(1), done)}
   ${foundation ? button('film', `<i>${icon('Play')}</i><span>From Qubit to Part<small>Full interactive film · 16:00</small></span>${icon('ChevronRight')}`, 'Play full film', 'tr-entry') : ''}
  </div>${foundation ? '<p class="tr-next">In the full film, open Guide to pause for a check after each chapter.</p>' : ''}</div>`
  )
}
