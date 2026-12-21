import film from '../assets/narration.mp3?url'
import maleFilm from '../assets/narration-male.mp3?url'
import lessons from '../assets/tracks.mp3?url'
import maleLessons from '../assets/tracks-male.mp3?url'
import { Narrator, type SpokenCue } from './voice'
import type { Clock } from './clock'

const recordings = {
  film: { studio: film, male: maleFilm },
  lessons: { studio: lessons, male: maleLessons },
}
type Channel = 'studio' | 'male' | 'device' | 'silent'
const preference = 'qubit-part.voice.v1'
const audible = (s: string | null) => s === 'studio' || s === 'male' || s === 'device'

// Keep the same user-activated media element when changing lessons on iOS.
export class Soundtrack {
  private device: Narrator
  private audio = document.createElement('audio')
  private channel: Channel = 'studio'
  private previous: Exclude<Channel, 'silent'> = 'studio'
  private program: keyof typeof recordings = 'film'
  private failure = ''
  private generation = 0
  private running = false
  private offset = 0
  private position = 0
  private lastProgress = 0
  private source = ''
  private localOnly = false
  private localReady = false
  private download?: AbortController

  constructor(private update: () => void) {
    this.device = new Narrator(update)
    try {
      const value = localStorage.getItem(preference)
      const last = localStorage.getItem(preference + '.last')
      if (value === 'silent' || audible(value)) this.channel = value
      if (audible(last)) this.previous = last
    } catch {}
    this.audio.id = 'narration'
    this.audio.setAttribute('playsinline', '')
    this.audio.preload = 'none'
    this.audio.onerror = () => {
      if (this.running && this.audio.error) this.mediaError()
    }
    document.body.append(this.audio)
  }
  use(program: keyof typeof recordings) {
    this.reset()
    this.program = program
    this.audio.id = program === 'film' ? 'narration' : 'track-audio'
  }
  private mediaError() {
    // Safari may reject a server's full-file response to a range request
    // before it can report metadata. Retry once from a local, seekable copy.
    if (this.download) return
    if (this.localReady || this.source.startsWith('data:')) this.fail('Audio unavailable')
    else void this.makeSeekable(this.position, this.audio.playbackRate)
  }
  private fail(reason: string) {
    this.cancel()
    this.failure = reason + ' · captions'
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
    if (value === this.channel) return
    this.reset()
    this.channel = value
    if (value !== 'silent') this.previous = value
    try {
      localStorage.setItem(preference, value)
      localStorage.setItem(preference + '.last', this.previous)
    } catch {}
  }
  status(rate: number) {
    if (!this.enabled) return ''
    if (this.channel === 'device') return this.device.status(rate)
    if (rate > 2) return '4× · captions only'
    if (this.running && performance.now() - this.lastProgress > 700) return 'Buffering audio…'
    return this.failure
  }
  cancel() {
    this.generation++
    this.running = false
    this.download?.abort()
    this.download = undefined
    this.clearListeners()
    this.audio.pause()
    this.device.cancel()
  }
  reset() {
    this.cancel()
    this.failure = ''
    this.device.reset()
  }

  // For recorded speech, sample the lesson at the sound we can actually hear.
  // WebKit can stall or quantize currentTime. Seeking on each delayed frame
  // would repeatedly discard part of the sentence and restart its decoder.
  advance(clock: Clock) {
    const now = performance.now()
    if (this.running) {
      const a = this.audio
      let t = clock.t
      if (!this.download && !a.onloadedmetadata && a.readyState >= 2 && !a.seeking) {
        // WebKit can report ended while it is still resolving MP3 duration.
        t = Math.max(t, a.currentTime - this.offset)
        if (a.ended && clock.end - t < 0.1) t = clock.end
      }
      if (t > clock.t) this.lastProgress = now
      this.position = t + this.offset
      clock.seek(t, now)
      if (now - this.lastProgress > 8000) this.fail('Audio stalled')
    }
    clock.tick(now)
  }

  tick(t: number, rate: number, cue?: SpokenCue & { audio: number }) {
    if (this.channel === 'silent' || this.status(rate)) return
    if (this.channel === 'device') return this.device.tick(t, rate, cue)
    const offset = cue ? cue.audio - cue.at : 0
    this.position = t + offset
    const a = this.audio
    if (this.running) {
      // Industry lessons splice an intro, a shared example and a conclusion.
      // Adjacent captions in the same recording never trigger a seek.
      if (Math.abs(offset - this.offset) > 0.001) {
        this.offset = offset
        this.lastProgress = performance.now()
        this.align(this.position, rate)
      }
      return
    }

    const src = recordings[this.program][this.channel]
    this.running = true
    this.lastProgress = performance.now()
    this.offset = offset
    if (src !== this.source || a.error || (this.localOnly && !this.localReady)) {
      // All four files share one server. Once a byte-range request fails,
      // avoid another failed stream on each voice or lesson change.
      this.localReady = false
      this.source = src
      if (this.localOnly) {
        void this.makeSeekable(this.position, rate)
        return
      }
      a.src = src
    }
    this.start(this.position, rate)
  }

  private align(position: number, rate: number) {
    const a = this.audio
    if (Math.abs(a.currentTime - position) < 0.025) return
    // Some simple HTTP servers return the whole MP3 to every byte request.
    // Chromium then advertises a single [0, 0] range and silently seeks to 0.
    if (!this.localReady && a.seekable.length === 1 && a.seekable.end(0) === 0) {
      void this.makeSeekable(position, rate)
      return
    }
    try {
      a.currentTime = position
    } catch {
      this.fail('Audio unavailable')
    }
  }

  private clearListeners() {
    this.audio.onloadedmetadata = this.audio.ondurationchange = this.audio.oncanplay = null
  }
  private whenSeekable(action: () => void) {
    const a = this.audio
    // Mobile WebKit can fire loadedmetadata with a duration of zero.
    const ready = () => {
      if (a.readyState < 1 || !(a.duration > 0)) return
      this.clearListeners()
      action()
    }
    a.onloadedmetadata = a.ondurationchange = a.oncanplay = ready
  }
  private start(position: number, rate: number) {
    const a = this.audio
    const generation = this.generation
    try {
      a.defaultPlaybackRate = a.playbackRate = rate
      a.preservesPitch = true
      if (a.readyState >= 1 && a.duration > 0) this.align(position, rate)
      else if (position > 0) this.whenSeekable(() => this.align(position, rate))
      if (this.download || !this.running) return
      // Call play inside the original gesture, even on a cold cache.
      void a.play().catch((error: DOMException) => {
        if (generation !== this.generation || !this.running) return
        if (error.name === 'NotAllowedError') this.fail('Pause and tap Play')
        else this.mediaError()
      })
    } catch {
      this.fail('Audio unavailable')
    }
  }
  private async makeSeekable(position: number, rate: number) {
    this.generation++
    this.audio.pause()
    this.clearListeners()
    this.download = new AbortController()
    const { signal } = this.download
    try {
      const response = await fetch(this.source, { signal, cache: this.localOnly ? 'default' : 'reload' })
      if (!response.ok) throw Error('Missing recording')
      const blob = await response.blob()
      if (signal.aborted) return
      // Use the same data URL format as the self-contained offline edition.
      const file = new FileReader()
      file.onload = () => {
        if (signal.aborted) return
        this.download = undefined
        this.localOnly = this.localReady = true
        const a = this.audio
        a.preload = 'auto'
        a.src = String(file.result)
        a.onloadedmetadata = () => {
          a.onloadedmetadata = null
          this.start(position, rate)
        }
        a.load()
      }
      file.onerror = () => {
        if (!signal.aborted) this.fail('Audio unavailable')
      }
      signal.addEventListener('abort', () => file.abort(), { once: true })
      file.readAsDataURL(blob)
    } catch {
      if (!signal.aborted) this.fail('Audio unavailable')
    }
  }
  dispose() {
    this.cancel()
    this.audio.removeAttribute('src')
    this.audio.remove()
  }
}
