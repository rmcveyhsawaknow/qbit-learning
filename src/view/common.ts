import katex from 'katex'
import 'katex/dist/katex.min.css'
import {
  createElement,
  Play,
  Pause,
  SkipBack,
  SkipForward,
  RotateCcw,
  RotateCw,
  Repeat,
  Volume2,
  VolumeX,
  Maximize,
  Minimize,
  Keyboard,
  Compass,
  List,
  BookOpen,
  CodeXml,
  Sigma,
  Captions,
  ChevronRight,
  ChevronLeft,
  Search,
  X,
  Settings2,
  Rotate3d,
  Undo2,
  Download,
  ArrowRight,
  ChevronsRight,
  GraduationCap,
  Check,
  CircleHelp,
  MessagesSquare,
  ChartColumn,
  ArrowUpRight,
  FlaskConical,
} from 'lucide'
const icons = {
  Check,
  Play,
  Pause,
  SkipBack,
  SkipForward,
  RotateCcw,
  RotateCw,
  Repeat,
  Volume2,
  VolumeX,
  Maximize,
  Minimize,
  Keyboard,
  Compass,
  List,
  BookOpen,
  CodeXml,
  Sigma,
  Captions,
  ChevronRight,
  ChevronLeft,
  Search,
  X,
  Settings2,
  Rotate3d,
  Undo2,
  Download,
  ArrowRight,
  ChevronsRight,
  GraduationCap,
  CircleHelp,
  MessagesSquare,
  ChartColumn,
  ArrowUpRight,
  FlaskConical,
}
export type Icon = keyof typeof icons
export const icon = (k: Icon) =>
  createElement(icons[k], { width: 19, height: 19, 'stroke-width': 1.75, 'aria-hidden': 'true' }).outerHTML
export const $ = <T extends HTMLElement = HTMLElement>(q: string) => document.querySelector<T>(q)!
export const escape = (x: string) =>
  x.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;').replaceAll('"', '&quot;')
export const btn = (id: string, label: string, inside: string, extra = '') =>
  `<button type="button" data-do="${id}" aria-label="${label}" title="${label}" ${extra}>${inside}</button>`
export const fix = (n: number, d = 2) => (Math.abs(n) < 0.5 * 10 ** -d ? (0).toFixed(d) : n.toFixed(d))
export const pct = (n: number) => +(n * 100).toFixed(1) + '%'
export const math = (s: string) =>
  `<div class="equation">${katex.renderToString(s, { throwOnError: false, displayMode: true })}</div>`
export const place = (x: number, y: number, content: string, cls = '', width?: number) =>
  `<div class="place ${cls}" style="left:${100 * x}%;top:${100 * y}%;${width ? 'width:' + width * 100 + '%' : ''}">${content}</div>`
export const svg = (w: number, h: number, body: string, label: string) =>
  `<svg class="chart" viewBox="0 0 ${w} ${h}" role="img" aria-label="${label}">${body}</svg>`
export const line = (
  x: number,
  y: number,
  a: number,
  b: number,
  c = 'currentColor',
  dash = '',
  width = 1,
) =>
  `<line x1="${x}" y1="${y}" x2="${a}" y2="${b}" stroke="${c}" stroke-width="${width}" stroke-dasharray="${dash}"/>`
export const text = (x: number, y: number, msg: string, c = 'currentColor', anchor = 'middle', size = 13) =>
  `<text x="${x}" y="${y}" text-anchor="${anchor}" fill="${c}" font-size="${size}">${msg}</text>`
export const lavender = '#b49aff',
  mint = '#5de3d1',
  warm = '#ff897a',
  gold = '#ffcb87'
export const bar = (v: number, c = lavender) =>
  `<span class="track"><i style="width:${pct(v)};background:${c}"></i></span>`
