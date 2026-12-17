import { render, screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, test, expect, vi, beforeEach } from 'vitest'
import axios from 'axios'
import App from './App'

vi.mock('axios')

describe('ultimate hooks (7.8)', () => {
  beforeEach(() => {
    vi.clearAllMocks()
    axios.get.mockImplementation((url) =>
      Promise.resolve({
        data: url.endsWith('/notes')
          ? [{ id: '1', content: 'HTML is easy' }]
          : [{ id: '1', name: 'Arto Hellas', number: '040-123456' }],
      }),
    )
  })

  test('useResource fetches both resources on mount', async () => {
    render(<App />)
    await waitFor(() =>
      expect(screen.getByText('HTML is easy')).toBeInTheDocument(),
    )
    expect(screen.getByText(/Arto Hellas/)).toBeInTheDocument()
    expect(axios.get).toHaveBeenCalledWith('http://localhost:3005/notes')
    expect(axios.get).toHaveBeenCalledWith('http://localhost:3005/persons')
  })

  test('service.create posts and appends the new note', async () => {
    axios.post.mockResolvedValue({
      data: { id: '2', content: 'a new note' },
    })
    render(<App />)
    await waitFor(() =>
      expect(screen.getByText('HTML is easy')).toBeInTheDocument(),
    )
    const inputs = document.querySelectorAll('input')
    await userEvent.type(inputs[0], 'a new note')
    await userEvent.click(screen.getAllByText('create')[0])
    await waitFor(() =>
      expect(screen.getByText('a new note')).toBeInTheDocument(),
    )
    expect(axios.post).toHaveBeenCalledWith('http://localhost:3005/notes', {
      content: 'a new note',
    })
  })
})
