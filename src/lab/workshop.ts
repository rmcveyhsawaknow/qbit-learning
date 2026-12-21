import { privacyNotice, supportLinks } from '../view/support'
import { voiceMenu } from '../view/voice-menu'
import { complete, stations, installed } from './bench'
import { calibrate, runJob, defaultJob, type Job } from './job'
import { contents, type BenchState } from './view'
import { icon } from '../view/common'
import './workshop.css'

function initial(): BenchState {
  return {
    step: 0,
    kit: stations.map(() => -1),
    station: 0,
    trim: 0,
    job: defaultJob(),
    report: null,
    calibration: null,
    error: '',
  }
}
export class Workshop {
  private state = initial()
  readonly dialog = document.createElement('dialog')
  private body: HTMLElement
  constructor() {
    const d = this.dialog
    d.id = 'workshop'
    d.setAttribute('aria-labelledby', 'lab-title')
    d.innerHTML = `<div class="lab-head"><div><small>Capstone · one-qubit simulation</small><h2 id="lab-title">Photon lab</h2></div>
  <div>${voiceMenu('lab-voice')}<button data-action="reset" aria-label="Reset bench">${icon('RotateCcw')} Reset</button><button data-action="close" aria-label="Close lab">${icon('X')}</button></div></div>
  ${supportLinks}${privacyNotice}<div id="lab-body"></div><div role="status" class="lab-feedback"></div>`
    document.body.append(d)
    this.body = d.querySelector('#lab-body')!
    d.addEventListener('click', (e) => {
      const button = (e.target as HTMLElement).closest<HTMLButtonElement>('[data-action]')
      if (button && !button.disabled) this.action(button.dataset.action!)
    })
    d.addEventListener('change', (e) => {
      const el = e.target as HTMLSelectElement
      if (el.hasAttribute('data-narration')) return
      const key = el.id.slice(4)
      if (key === 'trim') {
        this.state.trim = +el.value
        this.state.calibration = null
      } else
        Object.assign(this.state.job, { [key]: ['task', 'basis'].includes(key) ? el.value : +el.value })
      this.state.report = null
      this.render('#' + el.id)
    })
  }
  open(preset?: Partial<Job>) {
    const s = this.state
    if (preset) {
      Object.assign(s.job, preset)
      s.report = null
      if (s.calibration?.pass) s.step = 2
    }
    this.render()
    this.dialog.showModal()
    this.dialog.scrollTop = 0
    this.dialog.querySelector<HTMLElement>('[data-action=close]')!.focus()
  }
  private render(focus?: string) {
    const before = this.dialog.scrollTop
    this.body.innerHTML = contents(this.state)
    this.dialog.scrollTop = focus ? before : 0
    if (!this.dialog.open) return
    if (focus) this.body.querySelector<HTMLElement>(focus)?.focus({ preventScroll: true })
    else this.body.querySelector<HTMLElement>('.lab-instruction')!.focus({ preventScroll: true })
    this.dialog.querySelector('.lab-feedback')!.textContent =
      this.state.error ||
      this.body.querySelector('.lab-note')?.textContent ||
      this.body.querySelector('h3')?.textContent ||
      ''
  }
  private action(id: string) {
    const s = this.state
    const [op, value] = id.split('-')
    s.error = ''
    let focus: string | undefined
    switch (op) {
      case 'close':
        this.dialog.close()
        return
      case 'reset':
        this.state = initial()
        break
      case 'seat':
        s.station = +value
        focus = '[data-action="' + id + '"]'
        break
      case 'fit': {
        const i = s.station
        if (+value !== stations[i].correct) {
          s.error = stations[i].why
          focus = '[data-action="' + id + '"]'
        } else {
          s.kit[i] = +value
          if (complete(s.kit)) s.station = -1
          else s.station = stations.findIndex((_, k) => !installed(s.kit, k))
          focus = complete(s.kit) ? '[data-action=go-1].advance' : '.part-option'
        }
        break
      }
      case 'go':
        s.step = +value
        if (s.step === 0 && complete(s.kit)) s.station = -1
        break
      case 'calibrate':
        s.calibration = calibrate(s.kit, s.trim)
        focus = '[data-action=calibrate]'
        break
      case 'seed':
        s.job.seed = (s.job.seed + 1) >>> 0
        s.report = null
        focus = '[data-action=seed]'
        break
      case 'run':
        s.report = runJob(s.kit, s.trim, s.job)
        s.step = 3
        break
      case 'download': {
        const link = document.createElement('a')
        link.download = 'photon-lab-' + s.job.seed + '.json'
        link.href = URL.createObjectURL(
          new Blob([JSON.stringify(s.report, null, 2)], { type: 'application/json' }),
        )
        link.click()
        URL.revokeObjectURL(link.href)
        return
      }
    }
    this.render(focus)
    if (s.error || op === 'calibrate') {
      this.body.querySelector('.lab-note')?.scrollIntoView({ block: 'nearest' })
    }
  }
}
