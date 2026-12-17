import { describe, test, expect } from 'vitest'
import { notificationReducer } from './NotificationContext.jsx'

describe('notificationReducer', () => {
  test('SET sets message', () => {
    expect(notificationReducer('', { type: 'SET', payload: 'hi' })).toBe('hi')
  })
  test('CLEAR clears message', () => {
    expect(notificationReducer('hi', { type: 'CLEAR' })).toBe('')
  })
  test('unknown action returns state', () => {
    expect(notificationReducer('hi', { type: 'UNKNOWN' })).toBe('hi')
  })
})
