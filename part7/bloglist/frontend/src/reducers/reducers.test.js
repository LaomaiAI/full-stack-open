import { describe, expect, test, vi } from 'vitest'
import blogReducer, { appendBlog, removeBlog, updateBlog } from './blogReducer'
import notificationReducer, {
  clearNotification,
  setNotification,
  showNotification,
} from './notificationReducer'
import userReducer, { clearUser, setUser } from './userReducer'

vi.mock('../services/blogs', () => ({
  default: {
    getAll: vi.fn(),
    create: vi.fn(),
    update: vi.fn(),
    remove: vi.fn(),
    addComment: vi.fn(),
    setToken: vi.fn(),
  },
}))

describe('reducers', () => {
  test('notification set and clear (7.10)', () => {
    let state = notificationReducer(
      undefined,
      setNotification({ message: 'hello', type: 'error' }),
    )
    expect(state).toEqual({ message: 'hello', type: 'error' })
    state = notificationReducer(state, clearNotification())
    expect(state.message).toBe('')
  })

  test('showNotification clears itself after the timeout (7.10)', () => {
    vi.useFakeTimers()
    const dispatch = vi.fn()
    showNotification('hi', 'success', 5)(dispatch)
    expect(dispatch).toHaveBeenCalledWith(
      setNotification({ message: 'hi', type: 'success' }),
    )
    vi.advanceTimersByTime(5000)
    expect(dispatch).toHaveBeenCalledWith(clearNotification())
    vi.useRealTimers()
  })

  test('blog append, update (like/comment) and remove (7.11, 7.12)', () => {
    let state = blogReducer(
      [],
      appendBlog({ id: '1', title: 't', likes: 0, comments: [] }),
    )
    state = blogReducer(
      state,
      updateBlog({ id: '1', title: 't', likes: 1, comments: ['c'] }),
    )
    expect(state[0].likes).toBe(1)
    expect(state[0].comments).toEqual(['c'])
    state = blogReducer(state, removeBlog('1'))
    expect(state).toEqual([])
  })

  test('signed-in user set and clear (7.13)', () => {
    let state = userReducer(undefined, setUser({ username: 'mluukkai' }))
    expect(state.username).toBe('mluukkai')
    state = userReducer(state, clearUser())
    expect(state).toBeNull()
  })
})
