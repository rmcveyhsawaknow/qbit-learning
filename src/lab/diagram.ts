import { installed, stations, complete } from './bench'
import { mint, lavender } from '../view/common'

// Axonometric cutaway. Each optic shares the same mounting rail and beam height.
const defs = `<defs>
<linearGradient id="board" x2=".6" y2="1"><stop stop-color="#354868"/><stop offset="1" stop-color="#15233d"/></linearGradient>
<linearGradient id="housing" x2="0" y2="1"><stop stop-color="#5c7298"/><stop offset=".19" stop-color="#263952"/><stop offset=".82" stop-color="#111a2c"/><stop offset="1" stop-color="#354765"/></linearGradient>
<linearGradient id="post"><stop stop-color="#334563"/><stop offset=".32" stop-color="#bacde3"/><stop offset=".57" stop-color="#667e9e"/><stop offset="1" stop-color="#172641"/></linearGradient>
<linearGradient id="glass" x1="0" y1="0" x2=".95" y2=".65"><stop stop-color="#a6fafa"/><stop offset=".41" stop-color="#3880be"/><stop offset=".6" stop-color="#7b69d0"/><stop offset="1" stop-color="#382a72"/></linearGradient>
<pattern id="holes" width="22" height="16" patternUnits="userSpaceOnUse" patternTransform="skewX(27)">
<ellipse cx="6" cy="8" rx="2.3" ry="1.6" fill="#121c32" stroke="#566988" stroke-width=".8"/></pattern>
<filter id="halo" x="-1" y="-1" width="3" height="3"><feGaussianBlur stdDeviation="4"/></filter>
<g id="foot">
<ellipse cy="73" rx="54" ry="14" fill="#030919" opacity=".4" filter="url(#halo)"/>
<path d="M-39 60h61l15 22v7h-60l-16-22Z" fill="#0c1326"/>
<path d="M-39 60h61l15 22h-60Z" fill="#4b6080" stroke="#8094b5"/>
<g fill="#111d33" stroke="#9db3d1"><ellipse cx="-25" cy="66" rx="4" ry="3"/><ellipse cx="24" cy="76" rx="4" ry="3"/></g>
<rect x="-17" y="37" width="34" height="35" fill="url(#post)" rx="4"/><ellipse cy="37" rx="17" ry="6" fill="#354669"/><rect x="-9" y="9" width="18" height="29" rx="4" fill="url(#post)"/>
<rect x="8" y="46" width="18" height="11" fill="url(#housing)" rx="3"/></g>
<g id="wheel"><use href="#foot"/>
<path d="M-12 -45h25v90h-25Z" fill="url(#housing)"/><ellipse cx="-12" rx="28" ry="45" fill="url(#housing)" stroke="#7887a7"/>
<ellipse cx="10" rx="30" ry="46" fill="url(#housing)" stroke="#9cafd7" stroke-width="2"/>
<ellipse cx="10" rx="25" ry="40" fill="#0b1327" stroke="#8395b9" stroke-width="4" stroke-dasharray="1.4 5.8"/>
<ellipse cx="10" rx="19" ry="31" fill="url(#glass)" stroke="#9dabd0" stroke-width="2"/>
<path d="M-4 -13Q7 -32 21 -21L1 18Z" fill="#ffffff" opacity=".22"/>
<rect x="-10" y="-59" width="15" height="15" rx="2" fill="url(#post)"/>
</g>
<g id="block"><use href="#foot"/><path d="M-33 -17v48h65v-48Z" fill="url(#housing)" stroke="#577092"/>
<path d="M-33 -17l-18 -23h66l17 23Z" fill="#506787" stroke="#839abc"/>
<path d="M-33 31l-18 -23v-48l18 23Z" fill="#162440" stroke="#5e769f"/>
<path d="M-23 4h36m-36 5h36m-36 5h36" stroke="#091121" stroke-width="2"/>
<circle cx="21" cy="-6" r="3" fill="#7bffe0"/></g>
<g id="counter">
<use href="#block"/><path d="M-59 -13h21v26h-21Z" fill="url(#housing)"/>
<ellipse cx="-59" rx="8" ry="13" fill="#090f21" stroke="#91a2c7" stroke-width="2"/></g>
</defs>`
const source = `<use href="#block"/><path d="M30 -18h20v36H30Z" fill="url(#housing)"/><ellipse cx="50" rx="11" ry="18" fill="#111d30" stroke="#a5bddb" stroke-width="2"/><ellipse cx="50" rx="6" ry="10" fill="#a289ff"/>`
const cube = `<use href="#foot"/><g stroke="#94d9fb" stroke-width="1.6"><path d="M-33 -38h46l20 26h-46Z" fill="#588de5"/>
<path d="M-13 -12h46v49h-46Z" fill="url(#glass)"/><path d="M-33 -38l20 26v49l-20-26Z" fill="#3d619c"/><path d="M-33 -38l66 26v49l-66-26Z" fill="#5ad6fb" fill-opacity=".23"/></g>`
const places = [90, 215, 331, 447, 556, 697]
function slot(i: number, kit: number[], focus: number, rotations: number[]) {
  const active = i === focus,
    placed = installed(kit, i),
    color = active ? lavender : placed ? mint : '#92a2ba'
  const ring = `<g transform="translate(10,0) scale(.6 1) rotate(${rotations[i] || 0})"><path d="M0 -29v58" stroke="${i === 2 ? '#ffd494' : '#b6fff6'}" stroke-width="3" stroke-dasharray="${i === 2 ? '4 3' : 'none'}"/></g>`
  const optic = [
    source,
    '<use href="#wheel"/>' + ring,
    '<use href="#wheel"/>' + ring,
    '<use href="#wheel"/>' + ring,
    cube,
    '<use href="#counter"/>',
  ][i]
  const empty = `<path d="M-36 53h54l19 30h-54Z" fill="${color}" fill-opacity=".12" stroke="${color}" stroke-width="2" stroke-dasharray="5 4"/><path d="M0 58V78M-10 68H10" stroke="${color}" stroke-width="2"/>`
  return `<g transform="translate(${places[i]} 115)">
 <path d="M0 -77V${placed ? -61 : 43}" stroke="${color}" stroke-dasharray="3 4" opacity=".6"/>
 <circle cy="-93" r="15.5" fill="${active ? color : '#101d34'}" stroke="${color}"/>
 <text text-anchor="middle" y="-87" fill="${active ? '#081020' : color}" font-size="18">${i + 1}</text>
 ${active ? '<ellipse cy="69" rx="51" ry="19" fill="#bd9aff26" stroke="#b997ff" stroke-width="2"/>' : ''}
 ${placed ? optic : empty}</g>`
}
export function diagram(kit: number[], focus: number, prep: number, basis: string) {
  const ready = complete(kit)
  const path = 'M135 115H638 M556 115L595 181'
  const lights = ready
    ? `<path d="${path}" stroke="#64eeff" filter="url(#halo)" stroke-width="7"/><path d="${path}" stroke="#a4faff" stroke-width="2"/>`
    : ''
  const routes = installed(kit, 5)
    ? `<g transform="translate(625 211)"><use href="#block"/><ellipse cx="-30" cy="-30" rx="16" ry="9" fill="#0e1930" stroke="#a9bfdb" stroke-width="2"/><ellipse cx="-30" cy="-30" rx="10" ry="5" fill="url(#glass)"/></g><g fill="#fff" font-size="19"><text x="693" y="137">0</text><text x="621" y="233">1</text></g>
 <path d="M729 118C794 146 739 249 801 278M657 212Q749 255 746 322" fill="none" stroke="#0c1424" stroke-width="6"/>`
    : ''
  return `<svg class="optics" viewBox="0 0 806 348" role="img" aria-label="Simulated optical table. ${
    stations
      .filter((_, i) => installed(kit, i))
      .map((s) => s.name)
      .join(', ') || 'Empty'
  }. ${ready ? 'The polarizing cube splits outcomes into detector ports 0 and 1.' : ''}">${defs}
 <path d="M8 110H687L798 304V322H117L8 128Z" fill="#101c33" stroke="#425879"/>
 <path d="M8 110H687L798 304H117Z" fill="url(#board)" stroke="#6680a8" stroke-width="2"/>
 <path d="M13 113H684L790 300H119Z" fill="url(#holes)"/>
 <path d="${path}" stroke="#96cce6" stroke-width="2" stroke-dasharray="5 9" opacity=".6"/>
 ${stations.map((_, i) => slot(i, kit, focus, [0, prep, 0, basis === 'Z' ? 0 : 22.5])).join('')}
 ${routes}${lights}
 <g transform="translate(151 227) skewX(27)"><rect width="188" height="48" rx="5" fill="#0d1931" stroke="#5c79a2"/>
 <text x="14" y="20" fill="#acc1e0" font-size="14" letter-spacing="2">Q / 01 · 810 nm</text>
 <text x="14" y="39" fill="${ready ? mint : lavender}" font-size="14">${ready ? 'OPTICAL PATH' : 'ASSEMBLY'}</text></g></svg>`
}
