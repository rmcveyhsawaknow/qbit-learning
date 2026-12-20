import { expect, test } from 'vitest'
import { checks } from '../src/lesson/guide'
import { atTime, chapters } from '../src/lesson/script'
test('every chapter links its check and practice to the right scene', () => {
  expect(Object.keys(checks)).toEqual(chapters.map((c) => c.id))
  for (const { id } of chapters) {
    const { answers, correct, at } = checks[id]
    expect(atTime(at).chapter).toBe(id)
    expect(answers[correct]).toBeDefined()
    expect(new Set(answers.map((a) => a[0])).size).toBe(3)
    expect(answers.every((a) => a[1].length > 10)).toBe(true)
  }
})
