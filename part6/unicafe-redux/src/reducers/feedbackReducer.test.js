import { describe, test, expect } from 'vitest'
import reducer, { incrementGood, incrementOk, incrementBad, resetFeedback } from './feedbackReducer'

describe('feedbackReducer', () => {
  test('initial state', () => {
    expect(reducer(undefined, { type: 'unknown' })).toEqual({ good: 0, ok: 0, bad: 0 })
  })
  test('good is incremented', () => {
    expect(reducer({ good: 0, ok: 0, bad: 0 }, incrementGood())).toEqual({ good: 1, ok: 0, bad: 0 })
  })
  test('ok is incremented', () => {
    expect(reducer({ good: 1, ok: 0, bad: 0 }, incrementOk())).toEqual({ good: 1, ok: 1, bad: 0 })
  })
  test('bad is incremented', () => {
    expect(reducer({ good: 1, ok: 1, bad: 0 }, incrementBad())).toEqual({ good: 1, ok: 1, bad: 1 })
  })
  test('feedback is reset', () => {
    expect(reducer({ good: 3, ok: 2, bad: 1 }, resetFeedback())).toEqual({ good: 0, ok: 0, bad: 0 })
  })
})
