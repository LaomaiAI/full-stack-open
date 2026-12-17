import { render, screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, test, expect, vi, beforeEach } from 'vitest'
import axios from 'axios'
import App from './App'

vi.mock('axios')

describe('country hook (7.7)', () => {
  beforeEach(() => vi.clearAllMocks())

  test('shows the found country', async () => {
    axios.get.mockResolvedValue({
      data: {
        name: { common: 'Finland' },
        capital: ['Helsinki'],
        population: 5530719,
        flags: { png: 'https://flagcdn.com/w320/fi.png' },
      },
    })
    render(<App />)
    await userEvent.type(document.querySelector('input'), 'finland')
    await userEvent.click(screen.getByText('find'))
    await waitFor(() =>
      expect(screen.getByText('Finland')).toBeInTheDocument(),
    )
    expect(screen.getByText(/capital Helsinki/)).toBeInTheDocument()
    expect(axios.get).toHaveBeenCalledWith(
      'https://studies.cs.helsinki.fi/restcountries/api/name/finland',
    )
  })

  test('shows not found for an unknown country', async () => {
    axios.get.mockRejectedValue(new Error('404'))
    render(<App />)
    await userEvent.type(document.querySelector('input'), 'narnia')
    await userEvent.click(screen.getByText('find'))
    await waitFor(() =>
      expect(screen.getByText('not found...')).toBeInTheDocument(),
    )
  })
})
