import { expect, test, vi } from 'vitest'
import { Narrator } from '../src/lesson/voice'
test('late local English voice, cancellation, stale errors, pacing and muting', async () => {
  const voices: Partial<SpeechSynthesisVoice>[] = [{ lang: 'en-US', localService: false }]
  const spoken: SpeechSynthesisUtterance[] = []
  const speech = new EventTarget()
  const cancel = vi.fn()
  Object.assign(speech, {
    cancel,
    getVoices: () => voices,
    speak: (u: SpeechSynthesisUtterance) => spoken.push(u),
  })
  vi.stubGlobal('window', { speechSynthesis: speech })
  vi.stubGlobal(
    'SpeechSynthesisUtterance',
    class {
      constructor(public text: string) {}
    },
  )
  try {
    const audio = new Narrator(() => {})
    await Promise.resolve()
    audio.tick(0, 1)
    expect(spoken).toHaveLength(0)
    voices.push({ lang: 'en-GB', localService: true })
    speech.dispatchEvent(new Event('voiceschanged'))
    audio.tick(8, 1)
    expect(spoken).toHaveLength(1)
    expect(spoken[0].voice).toBe(voices[1])
    audio.cancel()
    spoken[0].onerror?.call(spoken[0], {} as SpeechSynthesisErrorEvent)
    audio.tick(320, 1)
    expect(spoken.at(-1)?.text).toContain('two little arrows')
    audio.tick(328, 1)
    expect(spoken).toHaveLength(2)
    expect(audio.status(1)).toContain('pace')
    audio.reset()
    audio.tick(730, 4)
    expect(spoken).toHaveLength(2)
    audio.enabled = false
    audio.tick(754, 1)
    expect(spoken).toHaveLength(2)
    expect(cancel).toHaveBeenCalledTimes(3)
  } finally {
    vi.unstubAllGlobals()
  }
})
