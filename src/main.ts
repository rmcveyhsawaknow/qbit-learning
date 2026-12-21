import '@fontsource-variable/inter/index.css'
import '@fontsource/ibm-plex-mono/latin-400.css'
import './style.css'
import { createSupport, supportLinks } from './view/support'
import { Clock, clamp, time } from './lesson/clock'
import { atTime, chapters, chapterAt } from './lesson/script'
import { concepts, findConcept } from './lesson/manifest'
import { authored, armScenes, flip, pi, snapshot, samples, type Inputs } from './lesson/state'
import { Soundtrack } from './lesson/sound'
import { base, density, type Arm } from './math/beam'
import { Stage } from './view/stage'
import { quantumView } from './view/quantum'
import { engineering } from './view/engineering'
import { indexer, indexState, results, syncIndex, type Tab } from './view/indexer'
import { derivation, codeView, explore, fillStats } from './view/inspector'
import { $, btn, icon } from './view/common'
import { checks, Guide } from './lesson/guide'
import { choices, caseView, suggested, cases } from './view/cases'
import { studyGuide } from './view/guide'
import { Workshop } from './lab/workshop'
import { Tracks } from './tracks/player'
import { shell } from './view/shell'

$('#app').innerHTML = shell
const workshop = new Workshop()
const guide = new Guide()
let guideTask = ''
const clock = new Clock(),
  timeline = $<HTMLInputElement>('#timeline'),
  canvas = $<HTMLCanvasElement>('canvas')
const aside = $('aside'),
  panel = $('#panel'),
  labels = $('#labels'),
  play = $('[data-do="play"]')
const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)')
let lab: Inputs | null = null,
  pinned: Arm = { ...base },
  cc = true,
  compact = false,
  mode = 'story',
  source = ''
let last = '',
  lastHTML = '',
  state = '',
  lastPanel = '',
  raf = 0,
  previous = 0,
  saveAt = -1,
  resumeAfterHidden = false
const resumeKey = 'qubit-part.position.v1'
let saved = 0
try {
  saved = Number(localStorage.getItem(resumeKey)) || 0
} catch {}
const voice = new Soundtrack(() => {
  state = ''
  paint(true)
})
const stage = new Stage(canvas, () => paint(true))
let frame = snapshot(authored(0))
const tracks = new Tracks(stage, canvas, voice, (at, job) => {
  if (at !== undefined) {
    if (lab) leave()
    panelMode('story')
    jump(at, true)
    if (job) workshop.open(job)
    else playFilm()
  } else paint(true)
})
const support = createSupport(() => {
  if (tracks.dialog.open) return tracks.pauseForHelp()
  if (workshop.dialog.open) return 'Photon lab'
  if (clock.playing) pause()
  return chapters[chapterAt(clock.t)].title + ' · ' + time(clock.t)
})
const help =
  supportLinks +
  '<h3>Keyboard shortcuts</h3><dl>' +
  [
    ['Space', 'Play / pause'],
    ['←  →', 'Seek 10 seconds'],
    ['[  ]', 'Previous / next chapter'],
    ['R', 'Replay beat'],
    ['E', 'Explore / return'],
    ['G', 'Chapter guide'],
    ['L', 'Photon lab'],
    ['T', 'Learning tracks'],
    ['C', 'Captions'],
    ['M', 'Narration'],
    ['F', 'Fullscreen'],
    ['/', 'Search transcript'],
    ['Esc', 'Close panel'],
  ]
    .map(([a, b]) => '<dt>' + a + '</dt><dd>' + b + '</dd>')
    .join('') +
  '</dl><p>Drag the model in Explore to orbit. Use Tab to move between controls. Focused inputs use their own keys.</p>'
function remember() {
  try {
    localStorage.setItem(resumeKey, String(clock.t))
  } catch {}
}
function setStatus(name: string, active: boolean) {
  $('[data-do="' + name + '"]').setAttribute('aria-pressed', String(active))
}
function refreshPanel(force = false) {
  if (mode === 'story') return
  const id = mode + frame.i.beat.id + source
  if (force || (mode !== 'index' && mode !== 'explore' && mode !== 'help' && id !== lastPanel)) {
    const top = panel.scrollTop,
      el = document.activeElement as HTMLElement
    const key = el?.dataset.do
    const ch = chapterAt(clock.t)
    const end = chapters[ch + 1]?.start ?? 960
    panel.innerHTML =
      mode === 'case'
        ? caseView()
        : mode === 'guide'
          ? studyGuide(ch, guide, clock.t >= end - 0.05)
          : mode === 'math'
            ? derivation(frame)
            : mode === 'code'
              ? codeView(frame, source)
              : mode === 'help'
                ? help
                : mode === 'index'
                  ? indexer(clock.t)
                  : explore(frame)
    if (mode === 'explore') {
      if (guideTask === frame.i.beat.chapter)
        panel
          .querySelector('.return')!
          .insertAdjacentHTML(
            'afterend',
            '<div class="guide-task">' +
              checks[guideTask].task +
              '<br>' +
              btn('guide', 'Back to quick check', 'Back to quick check') +
              '</div>',
          )
      fillStats(panel, frame, pinned)
    }
    panel.scrollTop = top
    if (key && (mode === 'explore' || mode === 'guide'))
      panel.querySelector<HTMLElement>('[data-do="' + key + '"]')?.focus({ preventScroll: true })
    lastPanel = id
  }
  if (mode === 'index') syncIndex(panel, clock.t)
}
function paint(force = false) {
  if (tracks.dialog.open) {
    tracks.paint(force)
    return
  }
  const t = clock.t,
    b = atTime(t),
    ch = chapterAt(t),
    title = chapters[ch].title
  timeline.value = String(t)
  timeline.setAttribute('aria-valuetext', time(t) + ' · ' + title)
  $('.scrub').style.setProperty('--p', t / 9.6 + '%')
  if ($('#elapsed').textContent !== time(t)) $('#elapsed').textContent = time(t)
  if (clock.playing) voice.tick(t, clock.rate)
  const key = [
    b.id,
    clock.playing,
    clock.rate,
    cc,
    voice.selected,
    voice.status(clock.rate),
    !!lab,
    mode,
    compact,
    t === 960,
  ].join('-')
  if (state !== key || force) {
    state = key
    $('h1').textContent = title
    $('.eyebrow').innerHTML =
      'Chapter ' + String(ch + 1).padStart(2, '0') + ' <span>/ 15</span> ' + icon('ChevronRight')
    play.innerHTML = icon(clock.playing ? 'Pause' : t === 960 ? 'RotateCcw' : 'Play')
    play.title = clock.playing ? 'Pause' : t === 960 ? 'Replay film' : 'Play'
    play.setAttribute('aria-label', play.title)
    const status = voice.status(clock.rate)
    const captionsOnly = !voice.enabled || !!status
    $('#caption').textContent = cc || captionsOnly ? b.text : ''
    $('#sound-status').textContent = status
    setStatus('cc', cc || captionsOnly)
    $<HTMLButtonElement>('[data-do=cc]').disabled = captionsOnly
    setStatus('voice', voice.enabled)
    for (const menu of document.querySelectorAll<HTMLSelectElement>('[data-narration]'))
      menu.value = voice.selected
    $('[data-do="voice"]').innerHTML = icon(voice.enabled ? 'Volume2' : 'VolumeX')
    $('#finish').innerHTML =
      t === 960
        ? btn('restart', 'Replay film', icon('RotateCcw') + ' Replay') +
          btn('explore', 'Explore the result', icon('Compass') + ' Explore') +
          btn('workshop', 'Open capstone lab', icon('FlaskConical') + ' Lab')
        : ''
    $('#scene-tools').innerHTML =
      (!lab && mode === 'story' && b === chapters[ch].beats.at(-1)
        ? btn('guide', 'Quick check', icon('GraduationCap') + ' Quick check', 'class="check-link"')
        : '') +
      (lab ? btn('return', 'Return to film', icon('Play') + ' Return to film') : '') +
      (b.scene === 'bench'
        ? btn('compact', 'Compact view', compact ? 'Stacked view' : 'Compact view', 'class="compact"')
        : '') +
      (mode !== 'story' && !aside.hidden && lab && mode !== 'explore'
        ? btn('lab', 'Experiment controls', icon('Settings2'))
        : '')
    $('#app').classList.toggle('exploring', !!lab)
    $('#app').classList.toggle('ended', t === 960)
  }
  // DOM instruments change at a capped cadence. State is always sampled at absolute time.
  const motion =
    (t >= 3.5 && t < 4.5) ||
    (t >= 8 && t < 28) ||
    (t >= 116 && t < 124) ||
    (t >= 184 && t < 195) ||
    (t >= 210 && t < 215) ||
    (t >= 242 && t < 256) ||
    (t >= 270 && t < 300) ||
    (t >= 308 && t < 322) ||
    (t >= 340 && t < 365) ||
    (t >= 378 && t < 390) ||
    (t >= 475 && t < 497) ||
    (t >= 521 && t < 530) ||
    (t >= 551 && t < 556) ||
    (t >= 587 && t < 616) ||
    (t >= 710 && t < 720) ||
    (t >= 730 && t < 732) ||
    (t >= 764 && t < 784) ||
    (t >= 813 && t < 823) ||
    (t >= 874 && t < 885) ||
    (t >= 940 && t < 945)
  const sampleKey = String(motion ? Math.floor(t * 24) : Math.floor(t) * 24)
  if (force || last !== sampleKey) {
    frame = snapshot(lab ?? authored(t))
    const layout = stage.draw(frame, t, reduceMotion.matches, compact)
    $('#stage').className = [
      layout.s,
      layout.small ? 'small' : '',
      layout.trip ? 'trip' : '',
      layout.hasGL ? 'webgl' : 'fallback',
    ].join(' ')
    const html =
      quantumView(frame, layout, t) +
      (layout.arm ? engineering(frame, layout, t, !!lab) : '') +
      (layout.hasGL ? '' : '<small class="fallback-tag">2D view · WebGL2 unavailable</small>')
    if (lastHTML !== html) {
      labels.innerHTML = html
      lastHTML = html
    }
    labels.dataset.beat = b.id
    canvas.setAttribute(
      'aria-label',
      title +
        ' · ' +
        (layout.arm
          ? 'Tip ' + frame.beam.tip.toFixed(4) + ' mm'
          : 'Zero probability ' + Math.round(frame.q.p[0] * 100) + '%'),
    )
    last = sampleKey
    if ((mode === 'code' || mode === 'math') && Math.floor(t * 3) !== Number(panel.dataset.tick)) {
      panel.dataset.tick = String(Math.floor(t * 3))
      if (!panel.contains(document.activeElement)) lastPanel = ''
    }
    refreshPanel()
  }
  if (clock.playing && saveAt !== Math.floor(t)) {
    remember()
    saveAt = Math.floor(t)
  }
}
function loop() {
  raf = 0
  const end = chapters[chapterAt(clock.t) + 1]?.start ?? 960
  voice.advance(clock)
  if (guide.auto && clock.t >= end) {
    clock.playing = false
    clock.seek(end === 960 ? end : end - 0.01)
    voice.cancel()
    remember()
    panelMode('guide')
    panel.querySelector<HTMLElement>('fieldset button')?.focus()
    return
  }
  if (!clock.playing) {
    voice.cancel()
    remember()
  }
  paint()
  if (clock.playing) raf = requestAnimationFrame(loop)
}
function pause() {
  if (raf) cancelAnimationFrame(raf)
  raf = 0
  clock.pause()
  voice.cancel()
  paint(true)
  remember()
}
function playFilm() {
  if (lab) leave()
  if (mode === 'guide' || mode === 'case') panelMode('story')
  $('#resume').hidden = true
  if (clock.playing) return
  const end = chapters[chapterAt(clock.t) + 1]?.start
  if (end && clock.t === end - 0.01) clock.seek(end)
  voice.reset()
  clock.play()
  paint(true)
  raf = requestAnimationFrame(loop)
}
function panelMode(next: string) {
  mode = next
  aside.hidden = next === 'story'
  $('#workspace').classList.toggle('opened', !aside.hidden)
  for (const k of ['story', 'math', 'code', 'index', 'explore', 'guide'])
    setStatus(k, k === next || (k === 'code' && next === 'case'))
  $('aside h2').textContent =
    (
      {
        case: 'Practical examples',
        guide: 'Learning guide',
        index: 'Index',
        help: 'Shortcuts',
        explore: 'Explore',
        code: 'Code',
        math: 'Math',
      } as Record<string, string>
    )[next] || ''
  if (mode === 'code') source = ''
  panel.scrollTop = 0
  paint(true)
  refreshPanel(true)
}
function leave() {
  guideTask = ''
  lab = null
  stage.reset()
  panelMode('story')
}
function enter() {
  if (!lab) {
    pause()
    lab = { ...authored(clock.t), interactive: true }
  }
  panelMode('explore')
}
function jump(t: number, rememberHistory = false, id = '') {
  if (!Number.isFinite(t)) return
  $('#resume').hidden = true
  if (lab) leave()
  if (rememberHistory) {
    previous = clock.t
    history.replaceState(null, '', '#t=' + clock.t.toFixed(2))
    history.pushState(null, '', '#t=' + t + (id ? '&concept=' + encodeURIComponent(id) : ''))
  }
  voice.cancel()
  clock.seek(t)
  if (t >= 960) {
    clock.playing = false
    if (raf) cancelAnimationFrame(raf)
    raf = 0
  }
  paint(true)
  remember()
}
function goHash() {
  const params = new URLSearchParams(location.hash.slice(1))
  if (params.has('track')) {
    if (clock.playing) pause()
    tracks.open(params)
    return
  }
  if (tracks.dialog.open) tracks.close(undefined, undefined, false)
  const id = params.get('concept')
  const match = concepts.find((c) => c.id === id)
  const t = params.has('t') ? Number(params.get('t')) : (match?.spans[0][0] ?? 0)
  jump(Number.isFinite(t) ? t : 0)
  const view = params.get('view')
  if (view === 'lab' || view === 'guide') {
    if (clock.playing) pause()
    if (view === 'lab') workshop.open()
    else panelMode('guide')
  }
  if (match) {
    indexState.a = match.id
    indexState.b = match.id === 'measurement' ? 'phase' : 'measurement'
    $('#notice').textContent = findConcept(match.id).name + ' · ' + time(clock.t)
  }
}
function openIndex(tab: Tab) {
  indexState.tab = tab
  panelMode('index')
  if (tab === 'Search') panel.querySelector('input')?.focus()
}
function resetQuantum(i: Inputs) {
  i.once = 0
  i.batch = false
  i.circuit = []
  if (i.mode === 'reset') i.mode = 'pure'
}
function change(d: string) {
  if (!lab) return
  const i = lab,
    s = i.beat.scene,
    [k, v] = d.split('-')
  switch (k) {
    case 'flip':
      i.bit = flip(i.bit)
      i.reg = (i.reg + 1) % 4
      resetQuantum(i)
      break
    case 'mode':
      i.mode = v
      resetQuantum(i)
      break
    case 'basis':
      i.final = !i.final
      if (s === 'phase') i.step = i.final ? 3 : 2
      if (s === 'matrix') i.step = i.final ? 2 : 1
      resetQuantum(i)
      break
    case 'ignored':
      i.ignored = !i.ignored
      resetQuantum(i)
      break
    case 'gate':
      i.circuit.push(v)
      i.once = 0
      i.batch = false
      break
    case 'zero':
      resetQuantum(i)
      i.mode = 'reset'
      i.final = false
      i.theta = 0
      i.phi = 0
      i.ignored = false
      i.common = 0
      i.step = 0
      break
    case 'sign':
      i.sign *= -1
      i.theta = Math.abs(i.theta) * i.sign
      resetQuantum(i)
      break
    case 'phi':
      if (s === 'phase' && i.step < 2) i.step = 2
      i.phi = v === 'π' ? pi : v === '0' ? 0 : pi / 2
      resetQuantum(i)
      break
    case 'once':
      i.once = 1
      i.batch = false
      break
    case 'again':
      i.once++
      i.batch = false
      break
    case 'repeat':
      if (![1, 16, 256, 4096].includes(i.shots)) i.shots = 256
      i.batch = true
      i.once = 0
      break
    case 'shots':
      i.shots = +v
      i.batch = false
      break
    case 'finite':
      i.finite = +v
      break
    case 'seed':
      i.seed = (i.seed + 1) >>> 0
      break
    case 'reseed':
      i.seed = 42
      break
    case 'step':
      if (armScenes.includes(s)) {
        if (s === 'fit') i.progress = (i.progress % 185) + 1
        else if (s === 'sweep' || s === 'end') i.arm.h = i.arm.h >= 7 ? 4 : Math.round(i.arm.h * 5 + 1) / 5
        else {
          i.probe = (i.probe + 0.125) % 1.125
          i.elements = true
        }
      } else if (s === 'bit' || s === 'bench' || s === 'register') {
        change('flip')
        return
      } else if (s === 'phase' || s === 'matrix') {
        i.step = (i.step + 1) % (s === 'phase' ? 4 : 3)
        i.final = i.step === (s === 'phase' ? 3 : 2)
        resetQuantum(i)
      } else {
        change('basis')
        return
      }
      break
    case 'pin':
      pinned = { ...i.arm }
      i.compare = true
      break
    case 'compare':
      i.compare = !i.compare
      break
    case 'wire':
      i.wire = !i.wire
      break
    case 'elements':
      i.elements = !i.elements
      break
    case 'zoom':
      i.zoom = +v
      break
    case 's':
      i.arm.s = +v
      break
    case 'preset':
      i.arm = { ...base, ...(v === '31 layers' ? { h: 6.2 } : v === 'Half load' ? { s: 0.5 } : {}) }
      break
    case 'export': {
      const data = {
        inputs: i.arm,
        units: {
          length: 'mm',
          force: 'N',
          E: 'MPa',
          stress: 'MPa',
          mass: 'g',
          slope: 'rad',
          density: 'g/mm³',
        },
        density,
        assumptions:
          'Static linear Euler–Bernoulli, homogeneous solid, fixed root, no sensor or clamp mass or stiffness. One shortfall scenario.',
        seed: i.seed,
        results: frame.beam,
        shotsPerBasis: i.finite,
        sampling: frame.beam.fit ? samples(frame.beam.fit, i) : null,
      }
      const url = URL.createObjectURL(
        new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' }),
      )
      const a = document.createElement('a')
      a.href = url
      a.download = 'arm-comparison.json'
      a.click()
      URL.revokeObjectURL(url)
      return
    }
    case 'camera':
      stage.reset()
      break
    case 'reset':
      lab = { ...authored(clock.t), interactive: true }
      stage.reset()
      break
  }
  paint(true)
  refreshPanel(true)
}

function action(d: string) {
  const ch = chapterAt(clock.t)
  const current = chapters[ch],
    check = checks[current.id]
  if (d.startsWith('review-')) {
    jump(chapters[+d.slice(7)].start, true)
    panelMode('guide')
    panel.querySelector<HTMLElement>('fieldset button')?.focus()
    return
  }
  if (d.startsWith('answer-') || d === 'retry' || d === 'guide-clear') {
    if (d === 'guide-clear') guide.answers = {}
    else if (d === 'retry') delete guide.answers[current.id]
    else guide.answers[current.id] = +d.slice(7)
    guide.save()
    refreshPanel(true)
    if (d.startsWith('answer-')) {
      const message = $('#explanation')
      $('#notice').textContent = message.textContent
      message.scrollIntoView({ block: 'nearest' })
    } else panel.querySelector<HTMLElement>('fieldset button')?.focus()
    return
  }
  switch (d) {
    case 'tracks':
      if (clock.playing) pause()
      tracks.open()
      break
    case 'workshop':
    case 'case-lab':
      if (clock.playing) pause()
      workshop.open(
        d === 'workshop'
          ? undefined
          : {
              task: choices.name === 'alignment' || choices.name === 'sourceCheck' ? 'phase' : 'arm',
              phase: choices.degrees,
              position: choices.name === 'audit' ? choices.position : 1,
              layers: choices.name === 'audit' ? 25 : 30,
              shortfall: choices.name === 'printPlan' ? choices.shortfall : base.short,
              seed: choices.seed,
              shots: choices.shots,
              basis: 'both',
              sign: 1,
            },
      )
      break
    case 'case':
      choices.name = suggested(source || frame.i.beat.code)
      if (clock.playing) pause()
      panelMode('case')
      break
    case 'case-seed':
      choices.seed = (choices.seed + 1) >>> 0
      refreshPanel(true)
      panel.querySelector<HTMLElement>('[data-do="case-seed"]')?.focus({ preventScroll: true })
      break
    case 'case-film':
      panelMode('story')
      jump(cases[choices.name].at, true)
      playFilm()
      break
    case 'guide':
      if (mode === 'guide') {
        panelMode(lab ? 'explore' : 'story')
        break
      }
      if (clock.playing) pause()
      panelMode('guide')
      break
    case 'guide-resume':
      playFilm()
      break
    case 'guide-next':
      panelMode('story')
      jump(chapters[ch + 1]?.start ?? 960)
      if (clock.t < 960) playFilm()
      break
    case 'guide-try':
      jump(check.at, true)
      guideTask = current.id
      enter()
      break
    case 'guide-replay':
      panelMode('story')
      jump(atTime(check.at).at, true)
      playFilm()
      break
    case 'play':
      if (clock.playing) pause()
      else playFilm()
      break
    case 'prev':
      jump(chapters[Math.max(0, ch - 1)].start)
      break
    case 'next':
      jump(chapters[ch + 1]?.start ?? 960)
      break
    case 'back':
      jump(clock.t - 10)
      break
    case 'forward':
      jump(clock.t + 10)
      break
    case 'again':
      jump(atTime(clock.t).at)
      playFilm()
      break
    case 'voice':
      voice.enabled = !voice.enabled
      paint(true)
      break
    case 'cc':
      if (!voice.enabled || voice.status(clock.rate)) break
      cc = !cc
      paint(true)
      break
    case 'full':
      if (document.fullscreenElement) void document.exitFullscreen()
      else
        void document.documentElement
          .requestFullscreen()
          .catch(() => ($('#notice').textContent = 'Fullscreen unavailable'))
      break
    case 'help':
      panelMode(mode === 'help' ? 'story' : 'help')
      break
    case 'explore':
    case 'lab':
      enter()
      break
    case 'return':
      leave()
      playFilm()
      break
    case 'compact':
      compact = !compact
      paint(true)
      break
    case 'index':
      if (mode === 'index') panelMode('story')
      else openIndex('Chapters')
      break
    case 'Chapters':
    case 'Search':
    case 'Overlap':
      openIndex(d)
      break
    case 'search':
      openIndex('Search')
      break
    case 'math':
    case 'code':
    case 'story':
      panelMode(mode === d ? 'story' : d)
      break
    case 'close':
      panelMode('story')
      break
    case 'undo': {
      const t = clock.t
      jump(previous)
      previous = t
      panelMode('story')
      break
    }
    case 'restart':
      jump(0)
      panelMode('story')
      playFilm()
      break
    case 'resume':
      jump(saved)
      playFilm()
      break
    default:
      change(d)
  }
}
function selectLayer(n: number) {
  if (!lab) return
  const anchor = document.activeElement?.closest('#ranking') ? '#ranking' : '#labels'
  lab.arm.h = n * 0.2
  paint(true)
  refreshPanel(true)
  document.querySelector<SVGElement>(anchor + ' [data-layer="' + n + '"]')?.focus({ preventScroll: true })
}
document.addEventListener('click', (event) => {
  const el = (event.target as Element).closest<HTMLElement>('[data-do],[data-time],[data-layer]')
  if (!el) return
  const { layer, time: t, concept, do: d } = el.dataset
  if (layer) selectLayer(+layer)
  else if (t) {
    if (mode === 'index' && indexState.tab !== 'Overlap') panelMode('story')
    jump(+t, true, concept)
  } else if (d) action(d)
})
document.addEventListener('input', (event) => {
  const el = event.target as HTMLInputElement,
    v = el.value
  if (el === timeline || el.id === 'over-time') {
    jump(+v)
    return
  }
  if (el.type === 'search' && !tracks.dialog.open) {
    indexState.query = v
    $('#results-title').textContent = v ? 'Results' : 'Transcript'
    $('#results').innerHTML = results(v)
    syncIndex(panel, clock.t)
    return
  }
  const key = el.dataset.field
  if (!lab || !key) return
  if (!el.validity.valid || (v === '' && key !== 'measured')) {
    el.setAttribute('aria-invalid', 'true')
    $('#field-message').textContent =
      'Enter ' + el.min + ' to ' + el.max + '. The last valid calculation is still shown.'
    return
  }
  if ($('#field-message')) $('#field-message').textContent = ''
  el.removeAttribute('aria-invalid')
  if (key === 'theta' || key === 'phi' || key === 'common') {
    lab[key] = (+v * pi) / 180
    lab.progress = 0
    resetQuantum(lab)
    if (key === 'phi' && lab.beat.scene === 'phase' && lab.step < 2) lab.step = 2
  } else if (key === 'probe') lab.probe = +v
  else Object.assign(lab.arm, { [key]: v === '' ? null : +v })
  if (key === 'phi') {
    for (const b of panel.querySelectorAll<HTMLElement>('[data-do^="phi-"]')) {
      b.setAttribute('aria-pressed', String(b.dataset.do === 'phi-' + (['0', 'π/2', 'π'][+v / 90] ?? '')))
    }
  }
  const output = panel.querySelector('[data-value="' + key + '"]')
  if (output) output.textContent = v + ' ' + output.textContent!.split(' ').at(-1)
  paint(true)
  fillStats(panel, frame, pinned)
})
document.addEventListener('change', (event) => {
  const el = event.target as HTMLInputElement | HTMLSelectElement
  if (el.id === 'case-select' || el.dataset.param) {
    if (el.id === 'case-select') choices.name = el.value as typeof choices.name
    else Object.assign(choices, { [el.dataset.param!]: Number(el.value) })
    refreshPanel(true)
    panel
      .querySelector<HTMLElement>(el.id ? '#case-select' : '[data-param="' + el.dataset.param + '"]')
      ?.focus({ preventScroll: true })
    $('#notice').textContent = $('.case-output').textContent
    return
  }
  if (el.id === 'auto-check') {
    guide.auto = (el as HTMLInputElement).checked
    guide.save()
    return
  }
  if (el.closest('.speed')) {
    clock.setRate(+el.value)
    voice.reset()
    $('.speed span').textContent = el.value + '×'
    paint(true)
  } else if (el.hasAttribute('data-narration')) {
    voice.choose(el.value as typeof voice.selected)
    paint(true)
  } else if (el.id === 'source') {
    source = el.value
    refreshPanel(true)
  } else if (el.id === 'zoom' || el.id.startsWith('concept-')) {
    if (el.id === 'zoom') indexState.zoom = +el.value
    else if (el.id === 'concept-a') indexState.a = el.value
    else indexState.b = el.value
    refreshPanel(true)
    panel.querySelector<HTMLElement>('#' + el.id)?.focus()
  }
})
document.addEventListener('keydown', (e) => {
  if (support.open || workshop.dialog.open || tracks.dialog.open) return
  const el = e.target as HTMLElement
  if (e.key === 'Escape') {
    panelMode('story')
    play.focus()
    return
  }
  if (e.metaKey || e.ctrlKey || e.altKey || el.matches('input,textarea,select,[contenteditable]')) return
  if (el.dataset.layer && ['Enter', ' '].includes(e.key)) {
    e.preventDefault()
    selectLayer(+el.dataset.layer)
    return
  }
  if (e.key === ' ' && el.closest('button') && el.matches(':focus-visible')) return
  const d: Record<string, string> = {
    ' ': 'play',
    ArrowLeft: 'back',
    ArrowRight: 'forward',
    '[': 'prev',
    ']': 'next',
    '/': 'search',
    g: 'guide',
    l: 'workshop',
    t: 'tracks',
    c: 'cc',
    m: 'voice',
    r: 'again',
    e: lab ? 'return' : 'explore',
    f: 'full',
    '?': 'help',
  }
  const op = d[e.key] ?? d[e.key.toLowerCase()]
  if (op) {
    e.preventDefault()
    action(op)
  }
})
let drag: number[] | null = null
canvas.onpointerdown = (e) => {
  if (tracks.dialog.open) return
  if (lab) {
    drag = [e.clientX, e.clientY, stage.yaw, stage.pitch]
    canvas.setPointerCapture(e.pointerId)
  }
}
canvas.onpointermove = (e) => {
  if (drag && lab) {
    stage.yaw = drag[2] + (e.clientX - drag[0]) * 0.009
    stage.pitch = clamp(drag[3] + (e.clientY - drag[1]) * 0.009, -1, 1)
    paint(true)
  }
}
canvas.onlostpointercapture = () => (drag = null)
timeline.onpointermove = (e) => {
  const rect = timeline.getBoundingClientRect(),
    x = clamp((e.clientX - rect.left) / rect.width),
    t = 960 * x
  const out = $('#preview')
  out.hidden = false
  out.style.left = clamp(x * rect.width, 115, rect.width - 115) + 'px'
  out.textContent = time(t) + ' · ' + chapters[chapterAt(t)].title
}
timeline.onpointerleave = timeline.onpointerup = () => ($('#preview').hidden = true)
document.addEventListener('visibilitychange', () => {
  if (tracks.dialog.open) return
  if (document.hidden) {
    resumeAfterHidden = clock.playing
    if (clock.playing) pause()
    else voice.cancel()
  } else if (resumeAfterHidden) {
    resumeAfterHidden = false
    playFilm()
  }
})
document.addEventListener('fullscreenchange', () => {
  $('[data-do="full"]').innerHTML = icon(document.fullscreenElement ? 'Minimize' : 'Maximize')
})
window.addEventListener('popstate', goHash)
window.addEventListener('pagehide', (e) => {
  voice.cancel()
  if (!e.persisted) {
    stage.dispose()
    voice.dispose()
  }
})
new ResizeObserver(() => paint(true)).observe(canvas)
panelMode('story')
if (location.hash) goHash()
else if (saved >= 3 && saved < 959) {
  $('#resume').hidden = false
  $('#resume').innerHTML =
    btn('resume', 'Resume saved position', 'Resume ' + time(saved)) +
    btn('restart', 'Start from beginning', 'Restart')
}
