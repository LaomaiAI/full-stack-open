import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter } from 'react-router-dom'
import { describe, test, expect } from 'vitest'
import App from './App'

const renderAt = (path) =>
  render(
    <MemoryRouter initialEntries={[path]}>
      <App />
    </MemoryRouter>,
  )

describe('routed anecdotes (7.1-7.6)', () => {
  test('list view links to an individual anecdote view (7.1, 7.2)', async () => {
    renderAt('/')
    const link = screen.getByText('If it hurts, do it more often')
    await userEvent.click(link)
    expect(screen.getByText(/by Jez Humble/)).toBeInTheDocument()
    expect(screen.getByText(/has 0 votes/)).toBeInTheDocument()
  })

  test('about view renders (7.1)', () => {
    renderAt('/about')
    expect(screen.getByText('About anecdote app')).toBeInTheDocument()
  })

  test('creating redirects home and shows a notification (7.3)', async () => {
    renderAt('/create')
    const inputs = document.querySelectorAll('input')
    await userEvent.type(inputs[0], 'A brand new anecdote')
    await userEvent.type(inputs[1], 'Tester')
    await userEvent.type(inputs[2], 'https://example.com')
    await userEvent.click(screen.getByText('create'))
    expect(
      screen.getByText('a new anecdote A brand new anecdote created'),
    ).toBeInTheDocument()
    expect(screen.getByText('A brand new anecdote')).toBeInTheDocument()
  })

  test('reset button clears the form and inputs carry no reset attribute (7.5, 7.6)', async () => {
    renderAt('/create')
    const inputs = document.querySelectorAll('input')
    await userEvent.type(inputs[0], 'something')
    expect(inputs[0]).not.toHaveAttribute('reset')
    await userEvent.click(screen.getByText('reset'))
    expect(inputs[0].value).toBe('')
  })
})
