import { describe, test, expect } from 'vitest'
import anecdoteReducer, { appendAnecdote, voteAnecdote, setAnecdotes } from './anecdoteReducer'
import filterReducer, { setFilter } from './filterReducer'
import notificationReducer, { setNotificationMessage, clearNotification } from './notificationReducer'

describe('anecdoteReducer', () => {
  test('setAnecdotes replaces state', () => {
    expect(anecdoteReducer([], setAnecdotes([{ content: 'a', id: '1', votes: 0 }]))).toHaveLength(1)
  })
  test('appendAnecdote adds anecdote', () => {
    const state = anecdoteReducer([], appendAnecdote({ content: 'new', id: '2', votes: 0 }))
    expect(state).toEqual([{ content: 'new', id: '2', votes: 0 }])
  })
  test('voteAnecdote increments votes', () => {
    const state = anecdoteReducer([{ content: 'a', id: '1', votes: 2 }], voteAnecdote('1'))
    expect(state[0].votes).toBe(3)
  })
})
describe('filterReducer', () => {
  test('setFilter', () => { expect(filterReducer('', setFilter('code'))).toBe('code') })
})
describe('notificationReducer', () => {
  test('set and clear', () => {
    expect(notificationReducer('', setNotificationMessage('hi'))).toBe('hi')
    expect(notificationReducer('hi', clearNotification())).toBe('')
  })
})
