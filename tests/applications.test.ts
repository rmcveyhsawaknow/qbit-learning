import { expect, test } from 'vitest'
import { alignment, sourceCheck, printPlan, audit } from '../src/math/applications'
import { base } from '../src/math/beam'
import { sources } from '../src/view/references'
import { cases } from '../src/view/cases'
test('practical examples show the code that was executed', () => {
  for (const k of Object.keys(cases)) expect(sources[k].body).toContain('function ' + k + '(')
})
test('analyzer bright and dark limits, pair discrimination', () => {
  expect(alignment(0, 64, 78).counts).toEqual([64, 0])
  expect(alignment(180, 64, 78).counts).toEqual([0, 64])
  expect(alignment(90, 64, 78).exact[1]).toBeCloseTo(0.5)
  expect(sourceCheck(true, 256, 32).xx.mismatches).toBeGreaterThan(0)
  expect(sourceCheck(true, 256, 32).zz.mismatches).toBe(0)
  expect(sourceCheck(false, 256, 32).xx.mismatches).toBe(0)
})
test('sampling is separate from the design decision', () => {
  const r = audit({ ...base, s: 0.5 }, 512, 42)!
  expect(r.directTip).toBeCloseTo(0.625, 7)
  expect(r.ideal).toBeCloseTo(0.625, 7)
  expect(r.x[0] + r.x[1]).toBe(512)
  expect(printPlan(0).extraLayers).toBe(0)
  expect(printPlan(0.1).extraLayers).toBe(1)
  expect(printPlan(1.2).extraLayers).toBeNull()
})
