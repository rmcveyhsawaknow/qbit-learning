import { Clock, time } from '../lesson/clock'
import type { Soundtrack } from '../lesson/sound'
import { defaultJob, type Job } from '../lab/job'
import { snapshot } from '../lesson/state'
import { icon } from '../view/common'
import { highlight, sources } from '../view/references'
import type { Stage } from '../view/stage'
import {
  cues,
  industries,
  lessons,
  pageOf,
  pages,
  searchIndustry,
  sectors,
  subject,
  topics,
  type Course,
  type Page,
  type Sector,
} from './catalog'
import { demonstrate, valueText } from './experiments'
import { collection, button, head, list, entries } from './gallery'
import './tracks.css'

const known = (id: string | null): id is Course =>
  !!id && [...topics, ...industries].some((key) => key === id)
const storage = 'qubit-part.tracks.v1'
const reduced = matchMedia('(prefers-reduced-motion: reduce)')
const labels = ['Foundation', 'Use cases', 'Industries']
const fmt = (t: number) => time(Math.ceil(t))
type Line = ReturnType<typeof cues>[number]

function playerView(id: Course, lines: Line[]) {
  const topic = subject(id),
    caseStudy = sectors[id as Sector],
    item = lessons[topic]
  const source = sources[item.source]
  const [min, max, step] = item.values
  const answers = [item.answer, item.other]
  if (topics.indexOf(topic) % 2 === 0) answers.reverse()
  const canOpenLab = ['basics', 'alignment', 'audit', 'printPlan'].includes(topic)
  const timeEnd = lines.at(-1)!.end
  return (
    head(pageOf(id), labels[pages.indexOf(pageOf(id))]) +
    `<div class="tr-pad tr-player">
  <div class="tr-kicker">${caseStudy ? caseStudy.name + ' &nbsp; / &nbsp; ' : ''}${item.tag} · Simulation</div>
  <h2 id="tr-title">${caseStudy?.scenario ?? item.name}</h2>
  <div class="tr-grid">
  <div class="tr-movie">
    <div class="tr-screen">
      <div class="tr-visual"><div class="tr-model"></div><div class="tr-picture"></div><small></small></div>
      <div class="tr-numbers"></div>
    </div>
    <div class="tr-caption"></div>
    <div class="tr-rail">
      <input type="range" value="0" step=".01" min="0" max="${timeEnd}" aria-label="Lesson progress" id="tr-time">
      <div class="tr-controls">
      ${button('previous', icon('SkipBack'), 'Previous cue')}${button('play', icon('Play'), 'Play lesson')}${button('next', icon('SkipForward'), 'Next cue')}
      <span class="tr-time"></span>
      ${button('mute', icon('Volume2'), 'Toggle lesson narration')}
      <select aria-label="Lesson speed" id="tr-speed">${[0.5, 0.75, 1, 1.25, 1.5, 2].map((s) => '<option value="' + s + '" ' + (s === 1 ? 'selected' : '') + '>' + s + '×</option>').join('')}</select>
      </div>
      <small class="tr-status" role="status"></small>
    </div>
  </div>
  <div class="tr-side">
   <div class="tr-kicker">Try it yourself</div>
   <h3>${item.question}</h3>
   <label class="tr-slider" for="tr-input">${item.field}<output for="tr-input"></output></label>
   <input type="range" min="${min}" max="${max}" step="${step}" aria-label="${item.field}" id="tr-input">
   <p class="tr-hint">Changing the input pauses the story.</p>
   <div class="tr-check"><b>Quick check</b>
   <p>${item.task}</p>
   <div>${answers.map((a) => button(a === item.answer ? 'right' : 'wrong', a)).join('')}</div>
   <div role="status" class="tr-feedback"></div></div>
  </div></div>
  <div class="tr-info"><h3>Where does quantum fit?</h3><p>${item.limit}</p>
  ${caseStudy ? '<p><b>In your field</b> &nbsp;' + lines.at(-1)!.text + '</p>' : ''}</div>
  <div class="tr-links">${button('related', icon('Play') + ' Related film scene · ' + time(item.at))}${canOpenLab ? button('lab', icon('FlaskConical') + ' Send to photon lab') : ''}${button('home', icon('GraduationCap') + ' Learning tracks')}</div>
  <details class="tr-transcript"><summary>Transcript &amp; scene jumps</summary>${lines.map((line, i) => button('cue-' + i, '<b>' + time(line.start) + '</b> ' + line.text)).join('')}</details>
  <details class="tr-code"><summary>Running TypeScript</summary><p>${source.name}</p><pre><code>${highlight(source.body)}</code></pre></details></div>`
  )
}

export class Tracks {
  readonly dialog = document.createElement('dialog')
  private last?: Course
  private done = new Set<Course>()
  private clock = new Clock()
  private raf = 0
  private id?: Course
  private lines: Line[] = []
  private before = ''
  private input: number | null = null
  private lastKey = ''
  private home: HTMLElement
  private pose = [0, 0, 1]
  private query = ''
  private suspended = false
  constructor(
    private stage: Stage,
    private canvas: HTMLCanvasElement,
    private sound: Soundtrack,
    private leave: (at?: number, job?: Job) => void,
  ) {
    this.home = canvas.parentElement!
    const d = this.dialog
    d.id = 'tracks'
    d.setAttribute('aria-labelledby', 'tr-title')
    document.body.append(d)
    try {
      const saved = JSON.parse(localStorage.getItem(storage) ?? '{}')
      if (known(saved.last)) this.last = saved.last
      this.done = new Set(saved.done.filter(known))
    } catch {}
    d.addEventListener('cancel', (e) => {
      e.preventDefault()
      this.close()
    })
    d.addEventListener('click', (e) => {
      const key = (e.target as HTMLElement).closest<HTMLElement>('[data-tr]')?.dataset.tr
      if (key) this.action(key)
    })
    d.addEventListener('input', (e) => {
      const target = e.target as HTMLInputElement
      if (target.type === 'search') {
        this.query = target.value
        this.el('.tr-list').innerHTML = entries(searchIndustry(this.query), this.done)
      } else if (target.id === 'tr-time') this.seek(+target.value)
      else if (target.id === 'tr-input') {
        this.stop()
        this.input = +target.value
        this.paint(true)
      } else if (target.id === 'tr-speed') {
        this.clock.setRate(+target.value)
        this.sound.reset()
        this.paint(true)
      }
    })
    d.addEventListener('keydown', (e) => {
      if (
        !this.id ||
        e.altKey ||
        e.ctrlKey ||
        e.metaKey ||
        (e.target as HTMLElement).closest('input,select,summary')
      )
        return
      if (e.key === ' ' && !(e.target as HTMLElement).closest('button')) {
        e.preventDefault()
        this.action('play')
      } else if (e.key.toLowerCase() === 'm') {
        e.preventDefault()
        this.action('mute')
      } else if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') {
        e.preventDefault()
        this.seek(this.clock.t + (e.key === 'ArrowRight' ? 5 : -5))
      }
    })
    document.addEventListener('visibilitychange', () => {
      if (!this.id) return
      if (document.hidden) {
        this.suspended = this.clock.playing
        this.stop()
        this.paint(true)
      } else if (this.suspended) {
        this.suspended = false
        this.start()
      }
    })
    window.addEventListener('pagehide', () => {
      if (this.id) this.stop()
    })
  }
  private el<T extends HTMLElement = HTMLElement>(selector: string): T {
    return this.dialog.querySelector<T>(selector)!
  }
  private save() {
    try {
      localStorage.setItem(storage, JSON.stringify({ last: this.last, done: [...this.done] }))
    } catch {}
  }
  open(params?: URLSearchParams) {
    if (!this.dialog.open) {
      this.before = params ? '' : location.hash
      this.pose = [this.stage.yaw, this.stage.pitch, this.stage.scale]
      this.stage.reset()
      this.dialog.showModal()
      this.sound.use('lessons')
    }
    const path = params?.get('track') as Page,
      id = params?.get('lesson') ?? null
    if (known(id)) this.watch(id, false)
    else this.browse(pages.includes(path) ? path : undefined)
  }
  private link(hash: string) {
    try {
      history.replaceState(history.state, '', location.pathname + location.search + hash)
    } catch {}
  }
  private clear() {
    this.stop()
    this.suspended = false
    this.id = undefined
    this.input = null
    if (this.canvas.parentElement !== this.home)
      this.home.insertBefore(this.canvas, this.home.querySelector('#labels'))
  }
  close(at?: number, job?: Job, restoreLocation = true) {
    this.clear()
    this.dialog.close()
    this.dialog.replaceChildren()
    ;[this.stage.yaw, this.stage.pitch, this.stage.scale] = this.pose
    if (restoreLocation) this.link(this.before)
    this.sound.use('film')
    this.leave(at, job)
  }
  private show(html: string) {
    this.dialog.innerHTML = html
    this.el<HTMLSelectElement>('#tr-voice').value = this.sound.selected
    this.dialog.scrollTop = 0
    const title = this.el('h2')
    title.tabIndex = -1
    title.focus({ preventScroll: true })
  }
  private browse(page?: Page) {
    this.clear()
    if (page !== 'industry') this.query = ''
    this.link('#track=' + (page ?? 'all'))
    this.show(page ? list(page, this.done) : collection(this.last))
    if (page === 'industry' && this.query) {
      this.el<HTMLInputElement>('[type=search]').value = this.query
      this.el('.tr-list').innerHTML = entries(searchIndustry(this.query), this.done)
    }
  }
  private watch(id: Course, play = true) {
    this.clear()
    this.id = this.last = id
    this.save()
    this.lines = cues(id)
    this.link('#track=' + pageOf(id) + '&lesson=' + id)
    this.clock = new Clock(this.lines.at(-1)!.end)
    this.show(playerView(id, this.lines))
    this.el('.tr-model').append(this.canvas)
    this.sound.reset()
    if (play) this.start()
    else this.paint(true)
  }
  pauseForHelp() {
    if (!this.id) return 'Learning tracks · ' + this.el('h2').textContent
    if (this.clock.playing) {
      this.stop()
      this.paint(true)
    }
    return this.el('#tr-title').textContent + ' · ' + time(this.clock.t)
  }
  private stop() {
    this.clock.pause()
    this.sound.cancel()
    cancelAnimationFrame(this.raf)
  }
  private seek(t: number) {
    this.input = null
    this.clock.seek(t)
    if (this.clock.t === this.clock.end) this.stop()
    this.sound.reset()
    this.paint(true)
  }
  private start() {
    this.input = null
    this.clock.play()
    this.sound.reset()
    this.paint(true)
    cancelAnimationFrame(this.raf)
    this.raf = requestAnimationFrame(this.loop)
  }
  private loop = () => {
    this.sound.advance(this.clock)
    if (!this.clock.playing) this.sound.cancel()
    this.paint(!this.clock.playing)
    if (this.clock.playing) this.raf = requestAnimationFrame(this.loop)
  }
  private index() {
    const i = this.lines.findIndex((c) => c.end > this.clock.t)
    return i < 0 ? this.lines.length - 1 : i
  }
  private action(key: string) {
    if (key === 'close') return this.close()
    if (key === 'home') return this.browse()
    if (pages.includes(key as Page)) return this.browse(key as Page)
    if (key === 'film') return this.close(0)
    if (key.startsWith('open-') && known(key.slice(5))) return this.watch(key.slice(5) as Course)
    if (!this.id) return
    const topic = subject(this.id),
      lesson = lessons[topic]
    if (key === 'play') {
      if (!this.clock.playing) return this.start()
      this.stop()
      this.paint(true)
    } else if (key === 'related') {
      this.close(lesson.at)
    } else if (key === 'lab') {
      const value = Number(this.el<HTMLInputElement>('#tr-input').value)
      const job = defaultJob()
      if (topic === 'audit') {
        job.layers = 25
        job.position = value / 100
      } else if (topic === 'printPlan') job.layers = value
      else {
        job.task = 'phase'
        job.phase = value
      }
      this.close(lesson.at, job)
    } else if (key === 'mute') {
      this.sound.enabled = !this.sound.enabled
      this.paint(true)
    } else if (['previous', 'next'].includes(key) || key.startsWith('cue-')) {
      const k = key.startsWith('cue-') ? Number(key.slice(4)) : this.index() + (key === 'next' ? 1 : -1)
      this.seek(k < 0 ? 0 : (this.lines[k]?.start ?? this.clock.end))
      if (key.startsWith('cue-')) this.el('.tr-movie').scrollIntoView({ block: 'center' })
    } else if (key === 'right' || key === 'wrong') {
      this.stop()
      const good = key === 'right'
      if (good) {
        this.done.add(this.id)
        this.save()
      }
      for (const b of this.dialog.querySelectorAll<HTMLElement>('.tr-check button'))
        b.setAttribute('aria-pressed', String(b.dataset.tr === key))
      this.el('.tr-feedback').textContent = (good ? 'Correct. ' : 'Try again. ') + lesson.why
      this.paint(true)
    }
  }
  paint(force = false) {
    if (!this.id || !this.dialog.open) return
    const t = this.clock.t,
      i = this.index(),
      cue = this.lines[i]
    const topic = subject(this.id)
    if (this.clock.playing) this.sound.tick(t, this.clock.rate, { ...cue, at: cue.start })
    const status = this.sound.status(this.clock.rate)
    const key = i + '/' + Math.floor(t * 12) + status
    if (!force && key === this.lastKey) return
    this.lastKey = key
    const message = this.el('.tr-status')
    if (message.textContent !== status) message.textContent = status
    const f = reduced.matches ? 1 : (t - cue.start) / cue.length
    const result = demonstrate(this.id, cue.step, f, this.input)
    const model = this.el('.tr-model')
    model.hidden = !result.scene
    let diagram = result.diagram ?? ''
    if (result.scene) {
      this.canvas.setAttribute('aria-label', result.caption + ' · ' + result.result)
      const layout = this.stage.draw(snapshot(result.scene), result.scene.beat.at, true, false, true)
      if (!layout.hasGL) diagram = '<b>' + result.fallback + '</b>'
    }
    const patch = (where: string, html: string) => {
      const target = this.el(where)
      if (target.dataset.source !== html) {
        target.innerHTML = html
        target.dataset.source = html
      }
    }
    patch('.tr-picture', diagram)
    patch('.tr-visual small', result.caption)
    patch(
      '.tr-numbers',
      '<small>' + result.heading + '</small><strong>' + result.result + '</strong>' + result.meters,
    )
    const explore = this.input !== null
    patch('.tr-caption', explore ? lessons[topic].task : cue.text)
    this.el('.tr-time').textContent =
      (t === this.clock.end ? fmt(t) : time(t)) + ' / ' + fmt(this.clock.end)
    this.el<HTMLInputElement>('#tr-time').value = String(t)
    const slider = this.el<HTMLInputElement>('#tr-input')
    slider.value = String(result.value)
    slider.setAttribute('aria-valuetext', valueText(topic, result.value))
    this.el('.tr-slider output').textContent = valueText(topic, result.value)
    this.el('.tr-hint').textContent = explore
      ? 'Exploring · Play restores the guided example.'
      : 'Changing the input pauses the story.'
    if (!force) return
    const label = this.clock.playing ? 'Pause' : t === this.clock.end ? 'Replay' : 'Play'
    const play = this.el('[data-tr=play]')
    play.setAttribute('aria-label', (play.title = label + ' lesson'))
    play.innerHTML = icon(label === 'Replay' ? 'RotateCcw' : label)
    this.el<HTMLSelectElement>('#tr-voice').value = this.sound.selected
    const mute = this.el('[data-tr=mute]')
    mute.innerHTML = icon(this.sound.enabled ? 'Volume2' : 'VolumeX')
    mute.setAttribute('aria-pressed', String(this.sound.enabled))
  }
}
