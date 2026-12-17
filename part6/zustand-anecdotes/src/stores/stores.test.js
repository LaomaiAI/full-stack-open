import { describe, test, expect, beforeEach, vi, afterEach } from 'vitest'
import { useAnecdoteStore } from './anecdoteStore'
import { useFilterStore } from './filterStore'
import { useNotificationStore } from './notificationStore'

vi.mock('../services/anecdotes.js', () => ({
  default: {
    getAll: vi.fn(async () => [{ content: 'from server', id: '1', votes: 0 }]),
    createNew: vi.fn(async (content) => ({ content, id: '99', votes: 0 })),
    update: vi.fn(async (id, anecdote) => anecdote),
  },
}))

describe('anecdote store', () => {
  beforeEach(() => useAnecdoteStore.setState({ anecdotes: [] }))

  test('setAnecdotes replaces state', () => {
    useAnecdoteStore.getState().setAnecdotes([{ content: 'a', id: '1', votes: 0 }])
    expect(useAnecdoteStore.getState().anecdotes).toHaveLength(1)
  })
  test('appendAnecdote adds anecdote', () => {
    useAnecdoteStore.getState().appendAnecdote({ content: 'new', id: '2', votes: 0 })
    expect(useAnecdoteStore.getState().anecdotes)
      .toEqual([{ content: 'new', id: '2', votes: 0 }])
  })
  test('voteAnecdote increments votes of the right anecdote only', () => {
    useAnecdoteStore.getState().setAnecdotes([
      { content: 'a', id: '1', votes: 2 },
      { content: 'b', id: '2', votes: 5 },
    ])
    useAnecdoteStore.getState().voteAnecdote('1')
    const anecdotes = useAnecdoteStore.getState().anecdotes
    expect(anecdotes.find((a) => a.id === '1').votes).toBe(3)
    expect(anecdotes.find((a) => a.id === '2').votes).toBe(5)
  })
})

describe('anecdote store async actions', () => {
  beforeEach(() => useAnecdoteStore.setState({ anecdotes: [] }))

  test('initializeAnecdotes loads anecdotes from the server', async () => {
    await useAnecdoteStore.getState().initializeAnecdotes()
    expect(useAnecdoteStore.getState().anecdotes)
      .toEqual([{ content: 'from server', id: '1', votes: 0 }])
  })
  test('createAnecdote appends the anecdote returned by the server', async () => {
    await useAnecdoteStore.getState().createAnecdote('brand new')
    expect(useAnecdoteStore.getState().anecdotes)
      .toEqual([{ content: 'brand new', id: '99', votes: 0 }])
  })
  test('voteForAnecdote updates the server and increments votes', async () => {
    const anecdote = { content: 'a', id: '1', votes: 2 }
    useAnecdoteStore.getState().setAnecdotes([anecdote])
    await useAnecdoteStore.getState().voteForAnecdote(anecdote)
    expect(useAnecdoteStore.getState().anecdotes[0].votes).toBe(3)
  })
})

describe('filter store', () => {
  test('setFilter', () => {
    useFilterStore.getState().setFilter('code')
    expect(useFilterStore.getState().filter).toBe('code')
    useFilterStore.getState().setFilter('')
  })
})

describe('notification store', () => {
  beforeEach(() => vi.useFakeTimers())
  afterEach(() => vi.useRealTimers())

  test('setNotification shows message and clears it after the timeout', () => {
    useNotificationStore.getState().setNotification('hi', 5)
    expect(useNotificationStore.getState().notification).toBe('hi')
    vi.advanceTimersByTime(4999)
    expect(useNotificationStore.getState().notification).toBe('hi')
    vi.advanceTimersByTime(1)
    expect(useNotificationStore.getState().notification).toBe('')
  })
  test('a new notification replaces the previous timeout', () => {
    useNotificationStore.getState().setNotification('first', 5)
    vi.advanceTimersByTime(4000)
    useNotificationStore.getState().setNotification('second', 5)
    vi.advanceTimersByTime(4000)
    expect(useNotificationStore.getState().notification).toBe('second')
    vi.advanceTimersByTime(1000)
    expect(useNotificationStore.getState().notification).toBe('')
  })
})
