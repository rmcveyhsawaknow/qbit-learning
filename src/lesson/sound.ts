import track from '../assets/narration.mp3?url'
import { Narrator, type SpokenCue } from './voice'

type Channel = 'studio' | 'device' | 'silent'
const preference = 'qubit-part.voice.v1'

// The lesson clock owns time. The audio element follows it, including after an
// arbitrary seek. Blob playback supports seeking on simple non-range servers.
export class Soundtrack {
  private device: Narrator
  private audio = document.createElement('audio')
  private channel: Channel = 'studio'
  private previous: Channel = 'studio'
  private unavailable = false
  private blocked = false
  private generation = 0
  private running = false
  private url = ''

  constructor(
    private update: () => void,
    recording = track,
    id = 'narration',
  ) {
    this.device = new Narrator(update)
    try {
      const value = localStorage.getItem(preference)
      if (value === 'device' || value === 'silent') this.channel = value
    } catch {}
    this.audio.preload = 'auto'
    this.audio.id = id
    document.body.append(this.audio)
    this.audio.onerror = () => this.fail()
    void this.load(recording)
  }
  private async load(recording: string) {
    try {
      const response = await fetch(recording)
      if (!response.ok) throw Error('Missing recording')
      this.url = URL.createObjectURL(await response.blob())
      // Start loading the seekable file explicitly. Mobile WebKit can defer
      // metadata until playback even when preload is set to auto.
      this.audio.src = this.url
      this.audio.load()
      this.update()
    } catch {
      this.fail()
    }
  }
  private fail() {
    this.unavailable = true
    this.cancel()
    this.update()
  }
  get selected() {
    return this.channel
  }
  get enabled() {
    return this.channel !== 'silent'
  }
  set enabled(on: boolean) {
    this.choose(on ? this.previous : 'silent')
  }
  choose(value: Channel) {
    this.reset()
    if (this.enabled) this.previous = this.channel
    this.channel = value
    try {
      localStorage.setItem(preference, value)
    } catch {}
  }
  status(rate: number) {
    if (!this.enabled) return ''
    if (this.channel === 'device') return this.device.status(rate)
    if (this.unavailable) return 'Audio unavailable · captions'
    if (this.blocked) return 'Tap Play again for audio'
    if (rate > 2) return '4× · captions only'
    return this.url ? '' : 'Loading narration…'
  }
  cancel() {
    this.generation++
    this.running = false
    this.audio.pause()
    this.device.cancel()
  }
  reset() {
    this.cancel()
    this.blocked = false
    this.device.reset()
  }
  tick(t: number, rate: number, cue?: SpokenCue & { audio: number }) {
    if (this.status(rate) || !this.enabled) return
    if (this.channel === 'device') return this.device.tick(t, rate, cue)
    if (cue) t = cue.audio + (t - cue.at)
    const a = this.audio
    if (!this.running) {
      this.running = true
      const generation = this.generation
      a.playbackRate = rate
      a.preservesPitch = true
      a.currentTime = t
      void a.play().catch(() => {
        if (generation !== this.generation) return
        this.blocked = true
        this.running = false
        this.update()
      })
    } else if (a.readyState >= 2 && !a.seeking && Math.abs(a.currentTime - t) > 0.32) {
      a.currentTime = t
    }
  }
  dispose() {
    this.cancel()
    if (this.url) URL.revokeObjectURL(this.url)
  }
}
