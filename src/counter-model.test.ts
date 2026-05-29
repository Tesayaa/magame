import { describe, expect, it } from 'vitest'

import {
  DEFAULT_COUNTER,
  formatCounterLabel,
  incrementCounter,
} from './counter-model.ts'

describe('counter-model', () => {
  it('starts from the default counter value', () => {
    expect(DEFAULT_COUNTER).toBe(0)
  })

  it('formats the counter label predictably', () => {
    expect(formatCounterLabel(0)).toBe('Count is 0')
    expect(formatCounterLabel(7)).toBe('Count is 7')
  })

  it('increments the counter by one', () => {
    expect(incrementCounter(0)).toBe(1)
    expect(incrementCounter(41)).toBe(42)
  })
})
