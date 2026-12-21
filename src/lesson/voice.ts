import { beats, atTime } from './script'
import { duration } from './clock'
export type SpokenCue = { at: number; end: number; text: string }
export class Narrator {
  enabled = true
  private synth = window.speechSynthesis
  private voice?: SpeechSynthesisVoice
  private previous = -1
  private failed = false
  private speaking = false
  private generation = 0
  constructor(private update: () => void) {
    if (!this.synth) return
    const load = () => {
      this.voice = this.synth.getVoices().find((v) => v.localService && /^en[-_]/i.test(v.lang))
      this.update()
    }
    this.synth.addEventListener('voiceschanged', load)
    queueMicrotask(load)
  }
  status(rate: number) {
    return !this.enabled
      ? ''
      : !this.voice
        ? 'No local voice · captions'
        : this.failed || rate > 1.5
          ? 'Captions · voice can’t keep pace'
          : ''
  }
  cancel() {
    this.generation++
    if (this.synth) this.synth.cancel()
    this.speaking = false
    this.previous = -1
  }
  reset() {
    this.cancel()
    this.failed = false
  }
  tick(t: number, rate: number, cue?: SpokenCue) {
    const b = cue ?? atTime(t)
    if (this.previous === b.at) return
    if (this.speaking) {
      this.cancel()
      this.failed = true
      this.update()
    }
    this.previous = b.at
    if (this.status(rate) || !this.enabled || !this.voice) return
    const words = b.text.split(' '),
      end = cue?.end ?? beats[beats.indexOf(atTime(t)) + 1]?.at ?? duration
    const first = t - b.at < 0.5 ? 0 : Math.floor(((t - b.at) / (end - b.at)) * words.length)
    if (end - t < 0.45) return
    const u = new SpeechSynthesisUtterance(words.slice(first).join(' '))
    const gen = this.generation
    u.voice = this.voice
    u.lang = this.voice.lang
    u.rate = Math.min(2, Math.max(1, (words.length - first) / (end - t) / 2.28) * rate)
    u.onend = () => {
      if (gen === this.generation) this.speaking = false
    }
    u.onerror = () => {
      if (gen === this.generation) {
        this.speaking = false
        this.failed = true
        this.update()
      }
    }
    this.speaking = true
    this.synth.speak(u)
  }
}
