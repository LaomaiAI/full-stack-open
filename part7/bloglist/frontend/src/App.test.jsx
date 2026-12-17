import { configureStore } from '@reduxjs/toolkit'
import { render, screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { Provider } from 'react-redux'
import { MemoryRouter } from 'react-router-dom'
import { beforeEach, describe, expect, test, vi } from 'vitest'
import App from './App'
import blogReducer from './reducers/blogReducer'
import notificationReducer from './reducers/notificationReducer'
import userReducer from './reducers/userReducer'
import usersReducer from './reducers/usersReducer'
import blogService from './services/blogs'
import userService from './services/users'

vi.mock('./services/blogs', () => ({
  default: {
    getAll: vi.fn(),
    create: vi.fn(),
    update: vi.fn(),
    remove: vi.fn(),
    addComment: vi.fn(),
    setToken: vi.fn(),
  },
}))
vi.mock('./services/users', () => ({ default: { getAll: vi.fn() } }))
vi.mock('./services/login', () => ({ default: { login: vi.fn() } }))

const blog = {
  id: 'b1',
  title: 'React patterns',
  author: 'Michael Chan',
  url: 'https://reactpatterns.com/',
  likes: 7,
  comments: ['first comment'],
  user: { id: 'u1', username: 'mluukkai', name: 'Matti Luukkainen' },
}
const users = [
  {
    id: 'u1',
    username: 'mluukkai',
    name: 'Matti Luukkainen',
    blogs: [{ id: 'b1', title: 'React patterns' }],
  },
]

const renderApp = (path = '/') => {
  const store = configureStore({
    reducer: {
      notification: notificationReducer,
      blogs: blogReducer,
      user: userReducer,
      users: usersReducer,
    },
  })
  return render(
    <Provider store={store}>
      <MemoryRouter initialEntries={[path]}>
        <App />
      </MemoryRouter>
    </Provider>,
  )
}

describe('bloglist extension (7.10-7.21)', () => {
  beforeEach(() => {
    vi.clearAllMocks()
    window.localStorage.setItem(
      'loggedBlogappUser',
      JSON.stringify({
        token: 'test-token',
        username: 'mluukkai',
        name: 'Matti Luukkainen',
      }),
    )
    blogService.getAll.mockResolvedValue([blog])
    userService.getAll.mockResolvedValue(users)
  })

  test('navigation, blog list and blog view with comments (7.16-7.18)', async () => {
    renderApp('/')
    expect(await screen.findByText(/React patterns/)).toBeInTheDocument()
    expect(screen.getByText(/Matti Luukkainen logged in/)).toBeInTheDocument()
    await userEvent.click(screen.getByText(/React patterns/))
    expect(await screen.findByText(/7 likes/)).toBeInTheDocument()
    expect(screen.getByText('first comment')).toBeInTheDocument()
    expect(screen.getByText(/added by Matti Luukkainen/)).toBeInTheDocument()
  })

  test('adding a comment posts to the comments endpoint (7.19)', async () => {
    blogService.addComment.mockResolvedValue({
      ...blog,
      comments: ['first comment', 'nice post'],
    })
    renderApp('/blogs/b1')
    await screen.findByText(/7 likes/)
    await userEvent.type(
      document.querySelector('input[name="Comment"]'),
      'nice post',
    )
    await userEvent.click(screen.getByText('add comment'))
    await waitFor(() =>
      expect(screen.getByText('nice post')).toBeInTheDocument(),
    )
    expect(blogService.addComment).toHaveBeenCalledWith('b1', 'nice post')
  })

  test('users view and individual user view (7.14, 7.15)', async () => {
    renderApp('/users')
    expect(await screen.findByText('blogs created')).toBeInTheDocument()
    await userEvent.click(screen.getByText('Matti Luukkainen'))
    expect(await screen.findByText('added blogs')).toBeInTheDocument()
    expect(screen.getByText('React patterns')).toBeInTheDocument()
  })

  test('creating a blog goes through Redux and notifies (7.10, 7.11)', async () => {
    const newBlog = {
      id: 'b2',
      title: 'New blog',
      author: 'Tester',
      url: 'https://example.com',
      likes: 0,
      comments: [],
      user: blog.user,
    }
    blogService.create.mockResolvedValue(newBlog)
    renderApp('/')
    await screen.findByText(/React patterns/)
    await userEvent.click(screen.getByText('create new blog'))
    await userEvent.type(
      document.querySelector('input[name="Title"]'),
      'New blog',
    )
    await userEvent.type(
      document.querySelector('input[name="Author"]'),
      'Tester',
    )
    await userEvent.type(
      document.querySelector('input[name="Url"]'),
      'https://example.com',
    )
    await userEvent.click(screen.getByText('create'))
    expect(
      await screen.findByText('a new blog New blog by Tester added'),
    ).toBeInTheDocument()
    expect(blogService.create).toHaveBeenCalledWith({
      title: 'New blog',
      author: 'Tester',
      url: 'https://example.com',
    })
  })
})
