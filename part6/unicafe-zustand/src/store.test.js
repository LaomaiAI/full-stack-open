import { describe, test, expect, beforeEach } from 'vitest'
import { useFeedbackStore } from './store'

const state = () => useFeedbackStore.getState()
const counts = () => {
  const { good, ok, bad } = state()
  return { good, ok, bad }
}

describe('feedback store', () => {
  beforeEach(() => state().resetFeedback())

  test('initial state is zero', () => {
    expect(counts()).toEqual({ good: 0, ok: 0, bad: 0 })
  })
  test('good is incremented', () => {
    state().incrementGood()
    expect(counts()).toEqual({ good: 1, ok: 0, bad: 0 })
  })
  test('ok is incremented', () => {
    state().incrementGood()
    state().incrementOk()
    expect(counts()).toEqual({ good: 1, ok: 1, bad: 0 })
  })
  test('bad is incremented', () => {
    state().incrementGood()
    state().incrementOk()
    state().incrementBad()
    expect(counts()).toEqual({ good: 1, ok: 1, bad: 1 })
  })
  test('feedback is reset', () => {
    state().incrementGood()
    state().incrementOk()
    state().incrementBad()
    state().resetFeedback()
    expect(counts()).toEqual({ good: 0, ok: 0, bad: 0 })
  })
})
