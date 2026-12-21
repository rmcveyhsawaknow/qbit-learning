export const duration = 960
export const clamp = (x: number, min = 0, max = 1) => Math.min(max, Math.max(min, x))
export const ramp = (t: number, a: number, b: number) => clamp((t - a) / (b - a))
export function time(t: number) {
  const n = clamp(Math.floor(t), 0, duration)
  return [Math.floor(n / 60), n % 60].map((x) => String(x).padStart(2, '0')).join(':')
}
export class Clock {
  constructor(readonly end = duration) {}
  t = 0
  rate = 1
  playing = false
  private start = 0
  private offset = 0
  seek(t: number, now = performance.now()) {
    this.t = this.offset = clamp(t, 0, this.end)
    this.start = now
  }
  tick(now = performance.now()) {
    if (this.playing) {
      this.t = clamp(this.offset + (now - this.start) * 0.001 * this.rate, 0, this.end)
      if (this.t >= this.end) this.playing = false
    }
    return this.t
  }
  play(now = performance.now()) {
    this.seek(this.t === this.end ? 0 : this.t, now)
    this.playing = true
  }
  pause(now = performance.now()) {
    this.tick(now)
    this.playing = false
  }
  setRate(rate: number, now = performance.now()) {
    this.seek(this.tick(now), now)
    this.rate = rate
  }
}
