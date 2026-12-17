import { useState } from 'react'
import { useMutation } from '@apollo/client'
import { LOGIN } from '../queries.js'

// 8.18: login form; token is stored in localStorage by App.
const LoginForm = ({ show, setToken, setError, setPage }) => {
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')

  const [login] = useMutation(LOGIN, {
    onError: (error) => setError(error.graphQLErrors[0]?.message || error.message),
  })

  if (!show) return null

  const submit = async (event) => {
    event.preventDefault()
    const result = await login({ variables: { username, password } })
    if (result.data) {
      const token = result.data.login.value
      setToken(token)
      localStorage.setItem('library-user-token', token)
      setPage('authors')
    }
  }

  return (
    <div>
      <h2>login</h2>
      <form onSubmit={submit}>
        <div>
          username
          <input value={username} onChange={({ target }) => setUsername(target.value)} />
        </div>
        <div>
          password
          <input
            type="password"
            value={password}
            onChange={({ target }) => setPassword(target.value)}
          />
        </div>
        <button type="submit">login</button>
      </form>
    </div>
  )
}

export default LoginForm
